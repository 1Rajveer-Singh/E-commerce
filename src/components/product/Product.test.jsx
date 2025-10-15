import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderWithProviders, mockFetch, userInteractions, mockIntersectionObserver } from '../test/utils';
import { screen, waitFor } from '@testing-library/react';
import ProductDetailPage from '../pages/ProductDetailPage';
import ProductListPage from '../pages/ProductListPage';

// Mock react-router-dom
const mockNavigate = vi.fn();
const mockParams = { id: '1' };
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useParams: () => mockParams,
    useLocation: () => ({ pathname: '/products', search: '', state: null }),
  };
});

describe('Product Components', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockNavigate.mockClear();
    mockIntersectionObserver();
  });

  const mockProduct = {
    ...global.testUtils.mockProduct,
    variants: [
      { id: 'v1', name: 'Black', type: 'color', value: '#000000', price: 99.99 },
      { id: 'v2', name: 'White', type: 'color', value: '#FFFFFF', price: 109.99 }
    ],
    specifications: {
      brand: 'Test Brand',
      model: 'TB-001',
      weight: '1.2kg',
      dimensions: '20x15x5cm',
      warranty: '2 years'
    },
    reviews: [
      {
        id: 'r1',
        userId: 'u1',
        userName: 'John Doe',
        rating: 5,
        comment: 'Excellent product!',
        createdAt: '2025-01-01T00:00:00.000Z'
      }
    ]
  };

  describe('ProductDetailPage', () => {
    beforeEach(() => {
      mockFetch([
        {
          url: '/api/products/1',
          response: mockProduct
        }
      ]);
    });

    it('renders product details correctly', async () => {
      renderWithProviders(<ProductDetailPage />);
      
      await waitFor(() => {
        expect(screen.getByRole('heading', { name: 'Test Product' })).toBeInTheDocument();
      });
      
      expect(screen.getByText('$99.99')).toBeInTheDocument();
      expect(screen.getByText('A test product description')).toBeInTheDocument();
      expect(screen.getByText('Test Brand')).toBeInTheDocument();
      expect(screen.getByText('In Stock')).toBeInTheDocument();
    });

    it('displays product images with gallery', async () => {
      renderWithProviders(<ProductDetailPage />);
      
      await waitFor(() => {
        const mainImage = screen.getByRole('img', { name: /test product/i });
        expect(mainImage).toBeInTheDocument();
        expect(mainImage).toHaveAttribute('src', mockProduct.images[0]);
      });
    });

    it('allows variant selection', async () => {
      const { user } = renderWithProviders(<ProductDetailPage />);
      
      await waitFor(() => {
        expect(screen.getByText('Test Product')).toBeInTheDocument();
      });
      
      // Select white variant
      const whiteVariant = screen.getByRole('button', { name: /white/i });
      await user.click(whiteVariant);
      
      await waitFor(() => {
        expect(screen.getByText('$109.99')).toBeInTheDocument();
      });
    });

    it('handles quantity selection', async () => {
      const { user } = renderWithProviders(<ProductDetailPage />);
      
      await waitFor(() => {
        expect(screen.getByText('Test Product')).toBeInTheDocument();
      });
      
      const quantitySelect = screen.getByRole('combobox', { name: /quantity/i });
      await user.selectOptions(quantitySelect, '3');
      
      expect(quantitySelect).toHaveValue('3');
    });

    it('adds product to cart', async () => {
      const { user, store } = renderWithProviders(<ProductDetailPage />);
      
      await waitFor(() => {
        expect(screen.getByText('Test Product')).toBeInTheDocument();
      });
      
      const addToCartButton = screen.getByRole('button', { name: /add to cart/i });
      await user.click(addToCartButton);
      
      await waitFor(() => {
        const cartState = store.getState().cart;
        expect(cartState.items).toHaveLength(1);
        expect(cartState.items[0].name).toBe('Test Product');
      });
    });

    it('adds product to wishlist', async () => {
      const { user, store } = renderWithProviders(<ProductDetailPage />);
      
      await waitFor(() => {
        expect(screen.getByText('Test Product')).toBeInTheDocument();
      });
      
      const wishlistButton = screen.getByRole('button', { name: /add to wishlist/i });
      await user.click(wishlistButton);
      
      await waitFor(() => {
        const wishlistState = store.getState().wishlist;
        expect(wishlistState.items).toHaveLength(1);
      });
    });

    it('displays product reviews', async () => {
      renderWithProviders(<ProductDetailPage />);
      
      await waitFor(() => {
        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('Excellent product!')).toBeInTheDocument();
        expect(screen.getByText('5')).toBeInTheDocument(); // Rating
      });
    });

    it('allows writing a review', async () => {
      const { user } = renderWithProviders(<ProductDetailPage />);
      
      await waitFor(() => {
        expect(screen.getByText('Test Product')).toBeInTheDocument();
      });
      
      const writeReviewButton = screen.getByRole('button', { name: /write review/i });
      await user.click(writeReviewButton);
      
      // Fill review form
      const reviewText = screen.getByRole('textbox', { name: /review/i });
      await user.type(reviewText, 'Great product, highly recommended!');
      
      // Select rating
      const fiveStars = screen.getByRole('button', { name: /5 stars/i });
      await user.click(fiveStars);
      
      const submitButton = screen.getByRole('button', { name: /submit review/i });
      await user.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByText(/review submitted/i)).toBeInTheDocument();
      });
    });

    it('handles out of stock product', async () => {
      const outOfStockProduct = { 
        ...mockProduct, 
        inStock: false,
        stockQuantity: 0 
      };
      
      mockFetch([
        {
          url: '/api/products/1',
          response: outOfStockProduct
        }
      ]);

      renderWithProviders(<ProductDetailPage />);
      
      await waitFor(() => {
        expect(screen.getByText('Out of Stock')).toBeInTheDocument();
      });
      
      expect(screen.getByRole('button', { name: /notify when available/i })).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: /add to cart/i })).not.toBeInTheDocument();
    });

    it('displays related products', async () => {
      mockFetch([
        {
          url: '/api/products/1',
          response: mockProduct
        },
        {
          url: '/api/products/related/1',
          response: {
            products: [
              { ...mockProduct, id: '2', name: 'Related Product 1' },
              { ...mockProduct, id: '3', name: 'Related Product 2' }
            ]
          }
        }
      ]);

      renderWithProviders(<ProductDetailPage />);
      
      await waitFor(() => {
        expect(screen.getByText('Related Products')).toBeInTheDocument();
        expect(screen.getByText('Related Product 1')).toBeInTheDocument();
        expect(screen.getByText('Related Product 2')).toBeInTheDocument();
      });
    });
  });

  describe('ProductListPage', () => {
    const mockProductList = {
      products: [
        mockProduct,
        { ...mockProduct, id: '2', name: 'Product 2', price: 149.99 },
        { ...mockProduct, id: '3', name: 'Product 3', price: 199.99 }
      ],
      pagination: {
        page: 1,
        limit: 12,
        total: 3,
        pages: 1
      }
    };

    beforeEach(() => {
      mockFetch([
        {
          url: '/api/products',
          response: mockProductList
        }
      ]);
    });

    it('renders product list correctly', async () => {
      renderWithProviders(<ProductListPage />);
      
      await waitFor(() => {
        expect(screen.getByText('Test Product')).toBeInTheDocument();
        expect(screen.getByText('Product 2')).toBeInTheDocument();
        expect(screen.getByText('Product 3')).toBeInTheDocument();
      });
    });

    it('filters products by category', async () => {
      const { user } = renderWithProviders(<ProductListPage />);
      
      await waitFor(() => {
        expect(screen.getByText('Test Product')).toBeInTheDocument();
      });
      
      const categoryFilter = screen.getByRole('button', { name: /smartphones/i });
      await user.click(categoryFilter);
      
      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledWith(
          expect.stringContaining('category=smartphones')
        );
      });
    });

    it('sorts products by price', async () => {
      const { user } = renderWithProviders(<ProductListPage />);
      
      await waitFor(() => {
        expect(screen.getByText('Test Product')).toBeInTheDocument();
      });
      
      const sortSelect = screen.getByRole('combobox', { name: /sort by/i });
      await user.selectOptions(sortSelect, 'price-asc');
      
      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledWith(
          expect.stringContaining('sort=price-asc')
        );
      });
    });

    it('filters products by price range', async () => {
      const { user } = renderWithProviders(<ProductListPage />);
      
      await waitFor(() => {
        expect(screen.getByText('Test Product')).toBeInTheDocument();
      });
      
      const minPriceInput = screen.getByRole('spinbutton', { name: /min price/i });
      const maxPriceInput = screen.getByRole('spinbutton', { name: /max price/i });
      
      await user.type(minPriceInput, '50');
      await user.type(maxPriceInput, '200');
      
      const applyFiltersButton = screen.getByRole('button', { name: /apply filters/i });
      await user.click(applyFiltersButton);
      
      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledWith(
          expect.stringContaining('minPrice=50&maxPrice=200')
        );
      });
    });

    it('searches products', async () => {
      const { user } = renderWithProviders(<ProductListPage />);
      
      const searchInput = screen.getByRole('textbox', { name: /search products/i });
      await user.type(searchInput, 'laptop');
      await user.keyboard('{Enter}');
      
      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledWith(
          expect.stringContaining('search=laptop')
        );
      });
    });

    it('handles pagination', async () => {
      const paginatedResponse = {
        ...mockProductList,
        pagination: { ...mockProductList.pagination, pages: 3 }
      };
      
      mockFetch([
        {
          url: '/api/products',
          response: paginatedResponse
        }
      ]);

      const { user } = renderWithProviders(<ProductListPage />);
      
      await waitFor(() => {
        expect(screen.getByText('Page 1 of 3')).toBeInTheDocument();
      });
      
      const nextPageButton = screen.getByRole('button', { name: /next page/i });
      await user.click(nextPageButton);
      
      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledWith(
          expect.stringContaining('page=2')
        );
      });
    });

    it('switches between grid and list view', async () => {
      const { user } = renderWithProviders(<ProductListPage />);
      
      await waitFor(() => {
        expect(screen.getByText('Test Product')).toBeInTheDocument();
      });
      
      const listViewButton = screen.getByRole('button', { name: /list view/i });
      await user.click(listViewButton);
      
      expect(screen.getByTestId('product-list-view')).toBeInTheDocument();
      
      const gridViewButton = screen.getByRole('button', { name: /grid view/i });
      await user.click(gridViewButton);
      
      expect(screen.getByTestId('product-grid-view')).toBeInTheDocument();
    });

    it('handles empty search results', async () => {
      mockFetch([
        {
          url: '/api/products',
          response: { products: [], pagination: { total: 0 } }
        }
      ]);

      renderWithProviders(<ProductListPage />);
      
      await waitFor(() => {
        expect(screen.getByText(/no products found/i)).toBeInTheDocument();
        expect(screen.getByText(/try adjusting your filters/i)).toBeInTheDocument();
      });
    });
  });

  describe('Product Performance', () => {
    it('lazy loads product images', async () => {
      renderWithProviders(<ProductDetailPage />);
      
      await waitFor(() => {
        const images = screen.getAllByRole('img');
        images.forEach(img => {
          expect(img).toHaveAttribute('loading', 'lazy');
        });
      });
    });

    it('preloads critical product data', async () => {
      renderWithProviders(<ProductDetailPage />);
      
      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledWith(
          expect.stringContaining('/api/products/1')
        );
      });
      
      // Should also preload related products
      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledWith(
          expect.stringContaining('/api/products/related/1')
        );
      });
    });
  });
});