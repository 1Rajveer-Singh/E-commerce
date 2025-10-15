import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { setupServer } from 'msw/node';
import { rest } from 'msw';
import { store } from '../../src/store/store';
import App from '../../src/App';

// Mock API server
const server = setupServer(
  // Products API
  rest.get('/api/products', (req, res, ctx) => {
    const search = req.url.searchParams.get('search');
    const category = req.url.searchParams.get('category');
    const page = parseInt(req.url.searchParams.get('page')) || 1;
    const limit = parseInt(req.url.searchParams.get('limit')) || 12;
    
    let products = [
      { id: 1, name: 'Laptop Pro', price: 1299, category: 'electronics', image: '/images/laptop.jpg', inStock: true },
      { id: 2, name: 'Wireless Headphones', price: 199, category: 'electronics', image: '/images/headphones.jpg', inStock: true },
      { id: 3, name: 'Running Shoes', price: 89, category: 'clothing', image: '/images/shoes.jpg', inStock: false },
      { id: 4, name: 'Coffee Maker', price: 129, category: 'home', image: '/images/coffee.jpg', inStock: true }
    ];
    
    // Apply filters
    if (search) {
      products = products.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    if (category && category !== 'all') {
      products = products.filter(p => p.category === category);
    }
    
    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = products.slice(startIndex, endIndex);
    
    return res(
      ctx.json({
        products: paginatedProducts,
        totalProducts: products.length,
        totalPages: Math.ceil(products.length / limit),
        currentPage: page
      })
    );
  }),

  rest.get('/api/products/:id', (req, res, ctx) => {
    const { id } = req.params;
    const product = {
      id: parseInt(id),
      name: 'Laptop Pro',
      price: 1299,
      category: 'electronics',
      description: 'High-performance laptop for professionals',
      images: ['/images/laptop-1.jpg', '/images/laptop-2.jpg'],
      specifications: {
        processor: 'Intel i7',
        memory: '16GB RAM',
        storage: '512GB SSD'
      },
      reviews: [
        { id: 1, user: 'John', rating: 5, comment: 'Excellent laptop!' },
        { id: 2, user: 'Sarah', rating: 4, comment: 'Great performance' }
      ],
      inStock: true,
      stockQuantity: 10
    };
    
    return res(ctx.json(product));
  }),

  // Cart API
  rest.get('/api/cart', (req, res, ctx) => {
    return res(
      ctx.json({
        items: [
          { id: 1, productId: 1, name: 'Laptop Pro', price: 1299, quantity: 1, image: '/images/laptop.jpg' }
        ],
        total: 1299,
        itemCount: 1
      })
    );
  }),

  rest.post('/api/cart/add', (req, res, ctx) => {
    return res(
      ctx.json({
        success: true,
        message: 'Product added to cart',
        cartCount: 2
      })
    );
  }),

  rest.put('/api/cart/update', (req, res, ctx) => {
    return res(
      ctx.json({
        success: true,
        message: 'Cart updated',
        total: 2598
      })
    );
  }),

  rest.delete('/api/cart/remove/:id', (req, res, ctx) => {
    return res(
      ctx.json({
        success: true,
        message: 'Item removed from cart'
      })
    );
  }),

  // Auth API
  rest.post('/api/auth/login', (req, res, ctx) => {
    const { email, password } = req.body;
    
    if (email === 'test@example.com' && password === 'password123') {
      return res(
        ctx.json({
          success: true,
          user: { id: 1, email, name: 'Test User' },
          token: 'mock-jwt-token'
        })
      );
    }
    
    return res(
      ctx.status(401),
      ctx.json({
        success: false,
        message: 'Invalid credentials'
      })
    );
  }),

  rest.post('/api/auth/register', (req, res, ctx) => {
    return res(
      ctx.json({
        success: true,
        user: { id: 2, email: req.body.email, name: req.body.name },
        token: 'mock-jwt-token'
      })
    );
  }),

  // Orders API
  rest.post('/api/orders', (req, res, ctx) => {
    return res(
      ctx.json({
        success: true,
        order: {
          id: 'ORD-001',
          total: 1299,
          status: 'confirmed',
          estimatedDelivery: '2024-01-15'
        }
      })
    );
  }),

  rest.get('/api/orders', (req, res, ctx) => {
    return res(
      ctx.json({
        orders: [
          {
            id: 'ORD-001',
            date: '2024-01-08',
            total: 1299,
            status: 'processing',
            items: [
              { id: 1, name: 'Laptop Pro', price: 1299, quantity: 1 }
            ]
          }
        ]
      })
    );
  }),

  // Payment API
  rest.post('/api/payment/process', (req, res, ctx) => {
    const { amount } = req.body;
    
    // Simulate payment processing delay
    return res(
      ctx.delay(1000),
      ctx.json({
        success: true,
        transactionId: 'TXN-12345',
        amount,
        status: 'completed'
      })
    );
  })
);

// Start server before all tests
beforeAll(() => server.listen());

// Reset handlers after each test
afterEach(() => server.resetHandlers());

// Clean up after all tests
afterAll(() => server.close());

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        cacheTime: 0,
        staleTime: 0,
      },
      mutations: {
        retry: false,
      },
    },
  });

const renderWithProviders = (component, { queryClient = createTestQueryClient() } = {}) => {
  return render(
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          {component}
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  );
};

describe('API Integration Tests', () => {
  describe('Product API Integration', () => {
    it('loads and displays products from API', async () => {
      renderWithProviders(<App />);
      
      // Wait for products to load
      await waitFor(() => {
        expect(screen.getByText('Laptop Pro')).toBeInTheDocument();
        expect(screen.getByText('Wireless Headphones')).toBeInTheDocument();
      });
      
      // Check product prices are displayed
      expect(screen.getByText('$1,299')).toBeInTheDocument();
      expect(screen.getByText('$199')).toBeInTheDocument();
    });

    it('handles product search API calls', async () => {
      const user = userEvent.setup();
      renderWithProviders(<App />);
      
      // Wait for initial load
      await waitFor(() => {
        expect(screen.getByText('Laptop Pro')).toBeInTheDocument();
      });
      
      // Perform search
      const searchInput = screen.getByPlaceholderText(/search products/i);
      await user.type(searchInput, 'laptop');
      await user.click(screen.getByRole('button', { name: /search/i }));
      
      // Check search results
      await waitFor(() => {
        expect(screen.getByText('Laptop Pro')).toBeInTheDocument();
        expect(screen.queryByText('Wireless Headphones')).not.toBeInTheDocument();
      });
    });

    it('handles category filtering API calls', async () => {
      const user = userEvent.setup();
      renderWithProviders(<App />);
      
      // Wait for initial load
      await waitFor(() => {
        expect(screen.getByText('Laptop Pro')).toBeInTheDocument();
      });
      
      // Filter by category
      const categorySelect = screen.getByLabelText(/category/i);
      await user.selectOptions(categorySelect, 'electronics');
      
      // Check filtered results
      await waitFor(() => {
        expect(screen.getByText('Laptop Pro')).toBeInTheDocument();
        expect(screen.getByText('Wireless Headphones')).toBeInTheDocument();
        expect(screen.queryByText('Running Shoes')).not.toBeInTheDocument();
      });
    });

    it('handles API errors gracefully', async () => {
      // Mock API error
      server.use(
        rest.get('/api/products', (req, res, ctx) => {
          return res(ctx.status(500), ctx.json({ error: 'Server error' }));
        })
      );
      
      renderWithProviders(<App />);
      
      // Check error message is displayed
      await waitFor(() => {
        expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
      });
    });
  });

  describe('Cart API Integration', () => {
    it('adds products to cart via API', async () => {
      const user = userEvent.setup();
      renderWithProviders(<App />);
      
      // Navigate to product page
      await waitFor(() => {
        expect(screen.getByText('Laptop Pro')).toBeInTheDocument();
      });
      
      await user.click(screen.getByText('Laptop Pro'));
      
      // Add to cart
      await waitFor(() => {
        expect(screen.getByRole('button', { name: /add to cart/i })).toBeInTheDocument();
      });
      
      await user.click(screen.getByRole('button', { name: /add to cart/i }));
      
      // Check success message
      await waitFor(() => {
        expect(screen.getByText(/added to cart/i)).toBeInTheDocument();
      });
    });

    it('updates cart quantities via API', async () => {
      const user = userEvent.setup();
      
      // Mock cart with items
      server.use(
        rest.get('/api/cart', (req, res, ctx) => {
          return res(
            ctx.json({
              items: [
                { id: 1, productId: 1, name: 'Laptop Pro', price: 1299, quantity: 1, image: '/images/laptop.jpg' }
              ],
              total: 1299,
              itemCount: 1
            })
          );
        })
      );
      
      renderWithProviders(<App />);
      
      // Navigate to cart
      await user.click(screen.getByLabelText(/cart/i));
      
      // Update quantity
      await waitFor(() => {
        expect(screen.getByDisplayValue('1')).toBeInTheDocument();
      });
      
      const quantityInput = screen.getByDisplayValue('1');
      await user.clear(quantityInput);
      await user.type(quantityInput, '2');
      await user.click(screen.getByRole('button', { name: /update/i }));
      
      // Check update confirmation
      await waitFor(() => {
        expect(screen.getByText(/cart updated/i)).toBeInTheDocument();
      });
    });

    it('removes items from cart via API', async () => {
      const user = userEvent.setup();
      
      renderWithProviders(<App />);
      
      // Navigate to cart with items
      await user.click(screen.getByLabelText(/cart/i));
      
      // Remove item
      await waitFor(() => {
        expect(screen.getByRole('button', { name: /remove/i })).toBeInTheDocument();
      });
      
      await user.click(screen.getByRole('button', { name: /remove/i }));
      
      // Check removal confirmation
      await waitFor(() => {
        expect(screen.getByText(/item removed/i)).toBeInTheDocument();
      });
    });
  });

  describe('Authentication API Integration', () => {
    it('handles user login via API', async () => {
      const user = userEvent.setup();
      renderWithProviders(<App />);
      
      // Open login modal
      await user.click(screen.getByRole('button', { name: /sign in/i }));
      
      // Fill login form
      await waitFor(() => {
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      });
      
      await user.type(screen.getByLabelText(/email/i), 'test@example.com');
      await user.type(screen.getByLabelText(/password/i), 'password123');
      await user.click(screen.getByRole('button', { name: /login/i }));
      
      // Check successful login
      await waitFor(() => {
        expect(screen.getByText('Welcome, Test User')).toBeInTheDocument();
      });
    });

    it('handles login errors via API', async () => {
      const user = userEvent.setup();
      renderWithProviders(<App />);
      
      // Open login modal
      await user.click(screen.getByRole('button', { name: /sign in/i }));
      
      // Fill form with invalid credentials
      await waitFor(() => {
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      });
      
      await user.type(screen.getByLabelText(/email/i), 'wrong@example.com');
      await user.type(screen.getByLabelText(/password/i), 'wrongpassword');
      await user.click(screen.getByRole('button', { name: /login/i }));
      
      // Check error message
      await waitFor(() => {
        expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument();
      });
    });

    it('handles user registration via API', async () => {
      const user = userEvent.setup();
      renderWithProviders(<App />);
      
      // Open registration modal
      await user.click(screen.getByRole('button', { name: /sign up/i }));
      
      // Fill registration form
      await waitFor(() => {
        expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
      });
      
      await user.type(screen.getByLabelText(/name/i), 'New User');
      await user.type(screen.getByLabelText(/email/i), 'new@example.com');
      await user.type(screen.getByLabelText(/password/i), 'password123');
      await user.click(screen.getByRole('button', { name: /register/i }));
      
      // Check successful registration
      await waitFor(() => {
        expect(screen.getByText('Welcome, New User')).toBeInTheDocument();
      });
    });
  });

  describe('Order API Integration', () => {
    it('processes orders via API', async () => {
      const user = userEvent.setup();
      
      // Mock authenticated user and cart with items
      server.use(
        rest.get('/api/cart', (req, res, ctx) => {
          return res(
            ctx.json({
              items: [
                { id: 1, productId: 1, name: 'Laptop Pro', price: 1299, quantity: 1, image: '/images/laptop.jpg' }
              ],
              total: 1299,
              itemCount: 1
            })
          );
        })
      );
      
      renderWithProviders(<App />);
      
      // Navigate to checkout
      await user.click(screen.getByLabelText(/cart/i));
      await user.click(screen.getByRole('button', { name: /checkout/i }));
      
      // Fill checkout form
      await waitFor(() => {
        expect(screen.getByLabelText(/shipping address/i)).toBeInTheDocument();
      });
      
      await user.type(screen.getByLabelText(/shipping address/i), '123 Test St');
      await user.type(screen.getByLabelText(/city/i), 'Test City');
      await user.type(screen.getByLabelText(/card number/i), '4111111111111111');
      await user.click(screen.getByRole('button', { name: /place order/i }));
      
      // Check order confirmation
      await waitFor(() => {
        expect(screen.getByText(/order confirmed/i)).toBeInTheDocument();
        expect(screen.getByText('ORD-001')).toBeInTheDocument();
      });
    });

    it('loads order history via API', async () => {
      const user = userEvent.setup();
      renderWithProviders(<App />);
      
      // Navigate to orders page (assuming user is logged in)
      await user.click(screen.getByRole('link', { name: /my orders/i }));
      
      // Check orders are loaded
      await waitFor(() => {
        expect(screen.getByText('ORD-001')).toBeInTheDocument();
        expect(screen.getByText('$1,299')).toBeInTheDocument();
      });
    });
  });

  describe('Payment API Integration', () => {
    it('processes payments via API', async () => {
      const user = userEvent.setup();
      
      renderWithProviders(<App />);
      
      // Navigate to checkout with items
      await user.click(screen.getByLabelText(/cart/i));
      await user.click(screen.getByRole('button', { name: /checkout/i }));
      
      // Fill payment form
      await waitFor(() => {
        expect(screen.getByLabelText(/card number/i)).toBeInTheDocument();
      });
      
      await user.type(screen.getByLabelText(/card number/i), '4111111111111111');
      await user.type(screen.getByLabelText(/expiry/i), '12/25');
      await user.type(screen.getByLabelText(/cvv/i), '123');
      
      // Process payment
      await user.click(screen.getByRole('button', { name: /pay now/i }));
      
      // Check payment processing
      expect(screen.getByText(/processing payment/i)).toBeInTheDocument();
      
      // Check payment success
      await waitFor(() => {
        expect(screen.getByText(/payment successful/i)).toBeInTheDocument();
        expect(screen.getByText('TXN-12345')).toBeInTheDocument();
      }, { timeout: 5000 });
    });
  });

  describe('API Error Handling', () => {
    it('handles network errors gracefully', async () => {
      // Mock network error
      server.use(
        rest.get('/api/products', (req, res, ctx) => {
          return res.networkError('Failed to connect');
        })
      );
      
      renderWithProviders(<App />);
      
      // Check error handling
      await waitFor(() => {
        expect(screen.getByText(/network error/i)).toBeInTheDocument();
      });
    });

    it('handles timeout errors', async () => {
      // Mock timeout
      server.use(
        rest.get('/api/products', (req, res, ctx) => {
          return res(ctx.delay('infinite'));
        })
      );
      
      renderWithProviders(<App />);
      
      // Check loading state
      expect(screen.getByText(/loading/i)).toBeInTheDocument();
      
      // Should show timeout error after a delay
      await waitFor(
        () => {
          expect(screen.getByText(/request timeout/i)).toBeInTheDocument();
        },
        { timeout: 10000 }
      );
    });

    it('retries failed requests', async () => {
      let callCount = 0;
      
      server.use(
        rest.get('/api/products', (req, res, ctx) => {
          callCount++;
          if (callCount < 3) {
            return res(ctx.status(500));
          }
          return res(
            ctx.json({
              products: [
                { id: 1, name: 'Laptop Pro', price: 1299, category: 'electronics' }
              ],
              totalProducts: 1,
              totalPages: 1,
              currentPage: 1
            })
          );
        })
      );
      
      const queryClient = new QueryClient({
        defaultOptions: {
          queries: {
            retry: 2,
            retryDelay: 100,
          },
        },
      });
      
      renderWithProviders(<App />, { queryClient });
      
      // Should eventually succeed after retries
      await waitFor(() => {
        expect(screen.getByText('Laptop Pro')).toBeInTheDocument();
      });
      
      expect(callCount).toBe(3);
    });
  });
});