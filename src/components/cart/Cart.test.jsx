import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderWithProviders, userInteractions, mockLocalStorage } from '../test/utils';
import { screen, waitFor } from '@testing-library/react';
import CartPage from '../pages/CartPage';
import { createMockStore } from '../test/utils';

// Mock react-hot-toast
vi.mock('react-hot-toast', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
    loading: vi.fn(),
  },
}));

describe('Shopping Cart', () => {
  let mockStorage;

  beforeEach(() => {
    vi.clearAllMocks();
    mockStorage = mockLocalStorage();
    Object.defineProperty(window, 'localStorage', {
      value: mockStorage,
      writable: true
    });
  });

  const mockCartItem = {
    id: '1',
    productId: '1',
    name: 'Test Product',
    price: 99.99,
    quantity: 2,
    image: 'https://example.com/image.jpg',
    category: 'electronics'
  };

  const mockCartState = {
    cart: {
      items: [mockCartItem],
      total: 199.98,
      subtotal: 199.98,
      tax: 0,
      shipping: 0,
      discount: 0,
      itemCount: 2
    }
  };

  describe('CartPage Component', () => {
    it('renders empty cart state correctly', () => {
      const emptyCartState = {
        cart: {
          items: [],
          total: 0,
          subtotal: 0,
          tax: 0,
          shipping: 0,
          discount: 0,
          itemCount: 0
        }
      };

      renderWithProviders(<CartPage />, { preloadedState: emptyCartState });
      
      expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
      expect(screen.getByText(/continue shopping/i)).toBeInTheDocument();
      expect(screen.queryByText(/proceed to checkout/i)).not.toBeInTheDocument();
    });

    it('renders cart items correctly', () => {
      renderWithProviders(<CartPage />, { preloadedState: mockCartState });
      
      expect(screen.getByText('Test Product')).toBeInTheDocument();
      expect(screen.getByText('$99.99')).toBeInTheDocument();
      expect(screen.getByDisplayValue('2')).toBeInTheDocument();
      expect(screen.getByText(/subtotal.*\$199\.98/i)).toBeInTheDocument();
    });

    it('updates item quantity', async () => {
      const { user, store } = renderWithProviders(<CartPage />, { 
        preloadedState: mockCartState 
      });
      
      const quantityInput = screen.getByDisplayValue('2');
      await user.clear(quantityInput);
      await user.type(quantityInput, '3');
      
      // Trigger blur to update quantity
      await user.tab();
      
      await waitFor(() => {
        const state = store.getState();
        expect(state.cart.items[0].quantity).toBe(3);
      });
    });

    it('removes item from cart', async () => {
      const { user, store } = renderWithProviders(<CartPage />, { 
        preloadedState: mockCartState 
      });
      
      const removeButton = screen.getByRole('button', { name: /remove item/i });
      await user.click(removeButton);
      
      // Confirm removal in modal
      const confirmButton = screen.getByRole('button', { name: /yes, remove/i });
      await user.click(confirmButton);
      
      await waitFor(() => {
        const state = store.getState();
        expect(state.cart.items).toHaveLength(0);
      });
    });

    it('calculates total correctly', () => {
      const multiItemCartState = {
        cart: {
          items: [
            { ...mockCartItem, id: '1', quantity: 2, price: 99.99 },
            { ...mockCartItem, id: '2', quantity: 1, price: 149.99 }
          ],
          subtotal: 349.97,
          tax: 28.00,
          shipping: 9.99,
          total: 387.96,
          itemCount: 3
        }
      };

      renderWithProviders(<CartPage />, { preloadedState: multiItemCartState });
      
      expect(screen.getByText(/subtotal.*\$349\.97/i)).toBeInTheDocument();
      expect(screen.getByText(/tax.*\$28\.00/i)).toBeInTheDocument();
      expect(screen.getByText(/shipping.*\$9\.99/i)).toBeInTheDocument();
      expect(screen.getByText(/total.*\$387\.96/i)).toBeInTheDocument();
    });

    it('applies discount code', async () => {
      const { user } = renderWithProviders(<CartPage />, { 
        preloadedState: mockCartState 
      });
      
      const discountInput = screen.getByPlaceholderText(/enter discount code/i);
      await user.type(discountInput, 'SAVE10');
      
      const applyButton = screen.getByRole('button', { name: /apply/i });
      await user.click(applyButton);
      
      await waitFor(() => {
        expect(screen.getByText(/discount applied/i)).toBeInTheDocument();
      });
    });

    it('handles invalid discount code', async () => {
      const { user } = renderWithProviders(<CartPage />, { 
        preloadedState: mockCartState 
      });
      
      const discountInput = screen.getByPlaceholderText(/enter discount code/i);
      await user.type(discountInput, 'INVALID');
      
      const applyButton = screen.getByRole('button', { name: /apply/i });
      await user.click(applyButton);
      
      await waitFor(() => {
        expect(screen.getByText(/invalid discount code/i)).toBeInTheDocument();
      });
    });

    it('persists cart in localStorage', async () => {
      const { store } = renderWithProviders(<CartPage />, { 
        preloadedState: mockCartState 
      });
      
      // Trigger cart update
      store.dispatch({ type: 'cart/updateQuantity', payload: { id: '1', quantity: 3 } });
      
      await waitFor(() => {
        expect(mockStorage.setItem).toHaveBeenCalledWith(
          'cart',
          expect.stringContaining('"quantity":3')
        );
      });
    });

    it('proceeds to checkout with valid cart', async () => {
      const mockNavigate = vi.fn();
      vi.mock('react-router-dom', async () => {
        const actual = await vi.importActual('react-router-dom');
        return {
          ...actual,
          useNavigate: () => mockNavigate,
        };
      });

      const { user } = renderWithProviders(<CartPage />, { 
        preloadedState: mockCartState 
      });
      
      const checkoutButton = screen.getByRole('button', { name: /proceed to checkout/i });
      await user.click(checkoutButton);
      
      expect(mockNavigate).toHaveBeenCalledWith('/checkout');
    });
  });

  describe('Cart Actions', () => {
    it('adds product to cart', async () => {
      const store = createMockStore();
      
      store.dispatch({
        type: 'cart/addItem',
        payload: {
          productId: '1',
          name: 'New Product',
          price: 79.99,
          quantity: 1,
          image: 'https://example.com/new-image.jpg'
        }
      });
      
      const state = store.getState();
      expect(state.cart.items).toHaveLength(1);
      expect(state.cart.items[0].name).toBe('New Product');
    });

    it('prevents adding out-of-stock product', () => {
      const store = createMockStore();
      
      store.dispatch({
        type: 'cart/addItem',
        payload: {
          productId: '1',
          name: 'Out of Stock Product',
          price: 79.99,
          quantity: 1,
          inStock: false
        }
      });
      
      const state = store.getState();
      expect(state.cart.items).toHaveLength(0);
    });

    it('limits quantity to available stock', () => {
      const store = createMockStore();
      
      store.dispatch({
        type: 'cart/addItem',
        payload: {
          productId: '1',
          name: 'Limited Stock Product',
          price: 79.99,
          quantity: 10,
          maxQuantity: 5
        }
      });
      
      const state = store.getState();
      expect(state.cart.items[0].quantity).toBe(5);
    });

    it('merges identical products', () => {
      const store = createMockStore({
        cart: {
          items: [{
            id: '1',
            productId: '1',
            name: 'Existing Product',
            price: 79.99,
            quantity: 1
          }],
          total: 79.99
        }
      });
      
      store.dispatch({
        type: 'cart/addItem',
        payload: {
          productId: '1',
          name: 'Existing Product',
          price: 79.99,
          quantity: 2
        }
      });
      
      const state = store.getState();
      expect(state.cart.items).toHaveLength(1);
      expect(state.cart.items[0].quantity).toBe(3);
    });

    it('clears entire cart', () => {
      const store = createMockStore({ preloadedState: mockCartState });
      
      store.dispatch({ type: 'cart/clearCart' });
      
      const state = store.getState();
      expect(state.cart.items).toHaveLength(0);
      expect(state.cart.total).toBe(0);
    });
  });

  describe('Cart Validation', () => {
    it('validates minimum order amount', () => {
      const smallCartState = {
        cart: {
          items: [{ ...mockCartItem, quantity: 1, price: 5.00 }],
          total: 5.00,
          minOrderAmount: 25.00
        }
      };

      renderWithProviders(<CartPage />, { preloadedState: smallCartState });
      
      expect(screen.getByText(/minimum order amount is \$25/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /proceed to checkout/i })).toBeDisabled();
    });

    it('validates cart item availability', async () => {
      const unavailableItemState = {
        cart: {
          items: [{
            ...mockCartItem,
            available: false,
            unavailableReason: 'Out of stock'
          }],
          total: 199.98
        }
      };

      renderWithProviders(<CartPage />, { preloadedState: unavailableItemState });
      
      expect(screen.getByText(/out of stock/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /proceed to checkout/i })).toBeDisabled();
    });
  });
});