import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HelmetProvider } from 'react-helmet-async';
import { configureStore } from '@reduxjs/toolkit';
import { vi } from 'vitest';

// Import your actual store slices
import authSlice from '../store/slices/authSlice';
import cartSlice from '../store/slices/cartSlice';
import productSlice from '../store/slices/productSlice';

/**
 * Custom render function with all providers
 */
export function renderWithProviders(
  ui,
  {
    preloadedState = {},
    store = configureStore({
      reducer: {
        auth: authSlice,
        cart: cartSlice,
        products: productSlice,
      },
      preloadedState,
    }),
    queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
        mutations: { retry: false },
      },
    }),
    ...renderOptions
  } = {}
) {
  function Wrapper({ children }) {
    return (
      <HelmetProvider>
        <Provider store={store}>
          <QueryClientProvider client={queryClient}>
            <BrowserRouter>
              {children}
            </BrowserRouter>
          </QueryClientProvider>
        </Provider>
      </HelmetProvider>
    );
  }

  return {
    store,
    queryClient,
    user: userEvent.setup(),
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
  };
}

/**
 * Custom render for components that don't need all providers
 */
export function renderWithRouter(ui, { route = '/' } = {}) {
  window.history.pushState({}, 'Test page', route);
  
  function Wrapper({ children }) {
    return <BrowserRouter>{children}</BrowserRouter>;
  }

  return {
    user: userEvent.setup(),
    ...render(ui, { wrapper: Wrapper }),
  };
}

/**
 * Mock API responses for testing
 */
export const mockApiResponses = {
  // Auth API responses
  auth: {
    login: {
      success: {
        user: global.testUtils.mockUser,
        token: 'mock-jwt-token',
        refreshToken: 'mock-refresh-token'
      },
      error: {
        message: 'Invalid credentials',
        status: 401
      }
    },
    register: {
      success: {
        user: global.testUtils.mockUser,
        message: 'Registration successful'
      },
      error: {
        message: 'Email already exists',
        status: 400
      }
    }
  },
  
  // Product API responses
  products: {
    list: {
      success: {
        products: [global.testUtils.mockProduct],
        pagination: {
          page: 1,
          limit: 10,
          total: 1,
          pages: 1
        }
      },
      error: {
        message: 'Failed to fetch products',
        status: 500
      }
    },
    single: {
      success: global.testUtils.mockProduct,
      error: {
        message: 'Product not found',
        status: 404
      }
    }
  },
  
  // Order API responses
  orders: {
    list: {
      success: {
        orders: [global.testUtils.mockOrder],
        pagination: {
          page: 1,
          limit: 10,
          total: 1,
          pages: 1
        }
      }
    },
    create: {
      success: global.testUtils.mockOrder,
      error: {
        message: 'Payment failed',
        status: 400
      }
    }
  }
};

/**
 * Wait for element with better error messages
 */
export async function waitForElementToBeVisible(selector, options = {}) {
  const element = await waitFor(() => {
    const el = typeof selector === 'string' ? screen.getByTestId(selector) : selector;
    expect(el).toBeVisible();
    return el;
  }, options);
  
  return element;
}

/**
 * Wait for element to be removed with timeout
 */
export async function waitForElementToBeRemoved(selector, options = {}) {
  const element = typeof selector === 'string' ? screen.queryByTestId(selector) : selector;
  
  if (element) {
    await waitFor(() => {
      expect(element).not.toBeInTheDocument();
    }, options);
  }
}

/**
 * Fill out a form with given data
 */
export async function fillForm(formData, user = userEvent.setup()) {
  for (const [field, value] of Object.entries(formData)) {
    const input = screen.getByLabelText(new RegExp(field, 'i')) || 
                  screen.getByPlaceholderText(new RegExp(field, 'i')) ||
                  screen.getByRole('textbox', { name: new RegExp(field, 'i') });
    
    await user.clear(input);
    await user.type(input, value);
  }
}

/**
 * Mock fetch responses
 */
export function mockFetch(responses) {
  const mockFetch = vi.fn();
  
  responses.forEach(({ url, response, status = 200 }) => {
    mockFetch.mockImplementationOnce((fetchUrl) => {
      if (typeof url === 'string' ? fetchUrl.includes(url) : url.test(fetchUrl)) {
        return Promise.resolve({
          ok: status >= 200 && status < 300,
          status,
          json: () => Promise.resolve(response),
          text: () => Promise.resolve(JSON.stringify(response))
        });
      }
      
      return Promise.reject(new Error(`Unhandled fetch: ${fetchUrl}`));
    });
  });
  
  global.fetch = mockFetch;
  return mockFetch;
}

/**
 * Create a mock store with initial state
 */
export function createMockStore(initialState = {}) {
  return configureStore({
    reducer: {
      auth: authSlice,
      cart: cartSlice,
      products: productSlice,
    },
    preloadedState: {
      auth: { user: null, isAuthenticated: false, loading: false },
      cart: { items: [], total: 0 },
      products: { items: [], loading: false },
      ...initialState,
    },
  });
}

/**
 * Test accessibility with axe
 */
export async function testAccessibility(container) {
  const { axe, toHaveNoViolations } = await import('jest-axe');
  expect.extend(toHaveNoViolations);
  
  const results = await axe(container);
  expect(results).toHaveNoViolations();
}

/**
 * Mock intersection observer for testing lazy loading
 */
export function mockIntersectionObserver() {
  const mockIntersectionObserver = vi.fn();
  mockIntersectionObserver.mockReturnValue({
    observe: () => null,
    unobserve: () => null,
    disconnect: () => null,
  });
  
  window.IntersectionObserver = mockIntersectionObserver;
  window.IntersectionObserverEntry = vi.fn();
  
  return mockIntersectionObserver;
}

/**
 * Simulate user interactions
 */
export const userInteractions = {
  async clickButton(name, user = userEvent.setup()) {
    const button = screen.getByRole('button', { name: new RegExp(name, 'i') });
    await user.click(button);
    return button;
  },
  
  async clickLink(name, user = userEvent.setup()) {
    const link = screen.getByRole('link', { name: new RegExp(name, 'i') });
    await user.click(link);
    return link;
  },
  
  async selectOption(selectLabel, optionText, user = userEvent.setup()) {
    const select = screen.getByLabelText(new RegExp(selectLabel, 'i'));
    await user.selectOptions(select, optionText);
    return select;
  },
  
  async uploadFile(inputLabel, file, user = userEvent.setup()) {
    const input = screen.getByLabelText(new RegExp(inputLabel, 'i'));
    await user.upload(input, file);
    return input;
  }
};

/**
 * Performance testing utilities
 */
export const performanceUtils = {
  measureRenderTime: (componentName) => {
    const start = performance.now();
    return {
      end: () => {
        const end = performance.now();
        const duration = end - start;
        console.log(`${componentName} render time: ${duration.toFixed(2)}ms`);
        return duration;
      }
    };
  },
  
  expectFastRender: (duration, threshold = 16) => {
    expect(duration).toBeLessThan(threshold);
  }
};

/**
 * Mock local storage for testing
 */
export function mockLocalStorage() {
  const store = {};
  
  return {
    getItem: vi.fn((key) => store[key] || null),
    setItem: vi.fn((key, value) => {
      store[key] = value.toString();
    }),
    removeItem: vi.fn((key) => {
      delete store[key];
    }),
    clear: vi.fn(() => {
      Object.keys(store).forEach(key => delete store[key]);
    }),
    key: vi.fn((index) => Object.keys(store)[index] || null),
    get length() { return Object.keys(store).length; }
  };
}

/**
 * Create test files for upload testing
 */
export function createTestFile(name = 'test.png', size = 1024, type = 'image/png') {
  const file = new File(['test content'], name, { type });
  Object.defineProperty(file, 'size', { value: size });
  return file;
}

/**
 * Wait for API calls to complete
 */
export async function waitForApiCall(mockFn, timeout = 5000) {
  await waitFor(() => {
    expect(mockFn).toHaveBeenCalled();
  }, { timeout });
}

// Export commonly used testing library functions
export * from '@testing-library/react';
export { userEvent };
export { vi };