import express from 'express';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import User from '../models/User.js';
import { auth } from '../middleware/auth.js';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// @desc    Get user's cart
// @route   GET /api/cart
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId)
      .populate({
        path: 'cart.product',
        select: 'name slug images pricing inventory isActive',
        match: { isActive: true }
      });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Filter out inactive products and calculate totals
    const validCartItems = user.cart.filter(item => item.product && item.product.isActive);
    
    let subtotal = 0;
    let totalItems = 0;

    const cartWithTotals = validCartItems.map(item => {
      const itemTotal = item.quantity * item.product.pricing.salePrice;
      subtotal += itemTotal;
      totalItems += item.quantity;

      return {
        _id: item._id,
        product: item.product,
        quantity: item.quantity,
        selectedVariant: item.selectedVariant,
        itemTotal,
        addedAt: item.addedAt
      };
    });

    // Update user's cart if any products were removed
    if (validCartItems.length !== user.cart.length) {
      user.cart = validCartItems;
      await user.save();
    }

    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;

    res.json({
      success: true,
      data: {
        cart: cartWithTotals,
        summary: {
          totalItems,
          subtotal: Number(subtotal.toFixed(2)),
          tax: Number(tax.toFixed(2)),
          total: Number(total.toFixed(2))
        }
      }
    });

  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching cart'
    });
  }
});

// @desc    Add item to cart
// @route   POST /api/cart/add
// @access  Private
router.post('/add', [
  body('productId').isMongoId().withMessage('Valid product ID is required'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
], auth, async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { productId, quantity, selectedVariant } = req.body;

    // Check if product exists and is active
    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Product not found or unavailable'
      });
    }

    // Check stock availability
    if (product.inventory.quantity < quantity) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient stock available',
        availableStock: product.inventory.quantity
      });
    }

    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if item already exists in cart
    const existingCartItem = user.cart.find(item => 
      item.product.toString() === productId &&
      JSON.stringify(item.selectedVariant) === JSON.stringify(selectedVariant)
    );

    if (existingCartItem) {
      // Update quantity
      const newQuantity = existingCartItem.quantity + quantity;
      
      // Check if new quantity exceeds stock
      if (newQuantity > product.inventory.quantity) {
        return res.status(400).json({
          success: false,
          message: 'Cannot add more items. Insufficient stock available',
          availableStock: product.inventory.quantity,
          currentInCart: existingCartItem.quantity
        });
      }

      existingCartItem.quantity = newQuantity;
    } else {
      // Add new item to cart
      user.cart.push({
        product: productId,
        quantity,
        selectedVariant: selectedVariant || {},
        addedAt: new Date()
      });
    }

    await user.save();

    // Populate the updated cart
    await user.populate({
      path: 'cart.product',
      select: 'name slug images pricing inventory'
    });

    res.json({
      success: true,
      message: 'Item added to cart successfully',
      data: { cart: user.cart }
    });

  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while adding item to cart'
    });
  }
});

// @desc    Update cart item quantity
// @route   PUT /api/cart/update
// @access  Private
router.put('/update', [
  body('cartItemId').isMongoId().withMessage('Valid cart item ID is required'),
  body('quantity').isInt({ min: 0 }).withMessage('Quantity must be non-negative'),
], auth, async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { cartItemId, quantity } = req.body;

    const user = await User.findById(req.user.userId).populate('cart.product');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const cartItem = user.cart.id(cartItemId);
    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: 'Cart item not found'
      });
    }

    // If quantity is 0, remove the item
    if (quantity === 0) {
      cartItem.deleteOne();
    } else {
      // Check stock availability
      const product = await Product.findById(cartItem.product);
      if (!product || !product.isActive) {
        return res.status(404).json({
          success: false,
          message: 'Product not found or unavailable'
        });
      }

      if (quantity > product.inventory.quantity) {
        return res.status(400).json({
          success: false,
          message: 'Insufficient stock available',
          availableStock: product.inventory.quantity
        });
      }

      cartItem.quantity = quantity;
    }

    await user.save();

    res.json({
      success: true,
      message: quantity === 0 ? 'Item removed from cart' : 'Cart updated successfully',
      data: { cart: user.cart }
    });

  } catch (error) {
    console.error('Update cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating cart'
    });
  }
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/remove/:cartItemId
// @access  Private
router.delete('/remove/:cartItemId', auth, async (req, res) => {
  try {
    const { cartItemId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(cartItemId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid cart item ID'
      });
    }

    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const cartItem = user.cart.id(cartItemId);
    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: 'Cart item not found'
      });
    }

    cartItem.deleteOne();
    await user.save();

    res.json({
      success: true,
      message: 'Item removed from cart successfully'
    });

  } catch (error) {
    console.error('Remove from cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while removing item from cart'
    });
  }
});

// @desc    Clear entire cart
// @route   DELETE /api/cart/clear
// @access  Private
router.delete('/clear', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    user.cart = [];
    await user.save();

    res.json({
      success: true,
      message: 'Cart cleared successfully'
    });

  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while clearing cart'
    });
  }
});

// @desc    Apply coupon code
// @route   POST /api/cart/apply-coupon
// @access  Private
router.post('/apply-coupon', [
  body('couponCode').notEmpty().withMessage('Coupon code is required'),
], auth, async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { couponCode } = req.body;

    // For now, we'll implement a simple coupon system
    // In a real application, you'd have a Coupon model
    const validCoupons = {
      'SAVE10': { discount: 10, type: 'percentage', minAmount: 50 },
      'SAVE20': { discount: 20, type: 'percentage', minAmount: 100 },
      'WELCOME': { discount: 15, type: 'fixed', minAmount: 0 }
    };

    const coupon = validCoupons[couponCode.toUpperCase()];
    
    if (!coupon) {
      return res.status(400).json({
        success: false,
        message: 'Invalid coupon code'
      });
    }

    // Get user's cart to calculate subtotal
    const user = await User.findById(req.user.userId)
      .populate('cart.product', 'pricing');

    let subtotal = 0;
    user.cart.forEach(item => {
      if (item.product && item.product.isActive) {
        subtotal += item.quantity * item.product.pricing.salePrice;
      }
    });

    if (subtotal < coupon.minAmount) {
      return res.status(400).json({
        success: false,
        message: `Minimum order amount of $${coupon.minAmount} required for this coupon`
      });
    }

    let discountAmount = 0;
    if (coupon.type === 'percentage') {
      discountAmount = (subtotal * coupon.discount) / 100;
    } else {
      discountAmount = coupon.discount;
    }

    res.json({
      success: true,
      message: 'Coupon applied successfully',
      data: {
        coupon: {
          code: couponCode.toUpperCase(),
          discount: coupon.discount,
          type: coupon.type,
          discountAmount: Number(discountAmount.toFixed(2))
        }
      }
    });

  } catch (error) {
    console.error('Apply coupon error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while applying coupon'
    });
  }
});

// @desc    Get cart item count
// @route   GET /api/cart/count
// @access  Private
router.get('/count', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const totalItems = user.cart.reduce((total, item) => total + item.quantity, 0);

    res.json({
      success: true,
      data: { count: totalItems }
    });

  } catch (error) {
    console.error('Get cart count error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching cart count'
    });
  }
});

export default router;