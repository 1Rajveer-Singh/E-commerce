import { expect, afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import * as matchers from '@testing-library/jest-dom/matchers';

// Extend Vitest's expect with jest-dom matchers
expect.extend(matchers);

// Cleanup after each test case (e.g. clearing jsdom)
afterEach(() => {
  cleanup();
});

// Mock IntersectionObserver
global.IntersectionObserver = vi.fn(() => ({
  disconnect: vi.fn(),
  observe: vi.fn(),
  unobserve: vi.fn(),
}));

// Mock ResizeObserver
global.ResizeObserver = vi.fn(() => ({
  disconnect: vi.fn(),
  observe: vi.fn(),
  unobserve: vi.fn(),
}));

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // deprecated
    removeListener: vi.fn(), // deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Mock scrollTo
global.scrollTo = vi.fn();

// Mock fetch
global.fetch = vi.fn();

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};
vi.stubGlobal('localStorage', localStorageMock);

// Mock sessionStorage
const sessionStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};
vi.stubGlobal('sessionStorage', sessionStorageMock);

// Mock URL.createObjectURL
global.URL.createObjectURL = vi.fn(() => 'mocked-url');
global.URL.revokeObjectURL = vi.fn();

// Mock navigator
Object.defineProperty(window, 'navigator', {
  value: {
    ...window.navigator,
    clipboard: {
      writeText: vi.fn(),
    },
    serviceWorker: {
      register: vi.fn(),
      ready: Promise.resolve({
        showNotification: vi.fn(),
      }),
    },
    onLine: true,
  },
  writable: true,
});

// Mock console methods to reduce noise in tests
console.warn = vi.fn();
console.error = vi.fn();

// Global test utilities
global.testUtils = {
  // Create mock user for auth tests
  mockUser: {
    id: '1',
    email: 'test@example.com',
    name: 'Test User',
    role: 'user',
    avatar: 'https://example.com/avatar.jpg',
    isEmailVerified: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z'
  },
  
  // Create mock product for product tests
  mockProduct: {
    id: '1',
    name: 'Test Product',
    description: 'A test product description',
    price: 99.99,
    category: 'electronics',
    brand: 'Test Brand',
    images: ['https://example.com/image1.jpg'],
    inStock: true,
    stockQuantity: 10,
    rating: 4.5,
    reviewCount: 25,
    specifications: {
      color: 'Black',
      weight: '1kg'
    },
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z'
  },
  
  // Create mock order for order tests
  mockOrder: {
    id: 'order-1',
    userId: '1',
    status: 'pending',
    total: 99.99,
    items: [
      {
        productId: '1',
        quantity: 1,
        price: 99.99,
        name: 'Test Product'
      }
    ],
    shippingAddress: {
      street: '123 Test St',
      city: 'Test City',
      state: 'TC',
      zipCode: '12345',
      country: 'Test Country'
    },
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z'
  }
};

// Performance testing utilities
global.performance = {
  ...global.performance,
  mark: vi.fn(),
  measure: vi.fn(),
  getEntriesByName: vi.fn(() => []),
  getEntriesByType: vi.fn(() => []),
  clearMarks: vi.fn(),
  clearMeasures: vi.fn(),
  now: vi.fn(() => Date.now())
};