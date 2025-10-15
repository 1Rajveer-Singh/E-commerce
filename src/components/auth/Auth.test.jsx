import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderWithProviders, mockFetch, fillForm, userInteractions } from '../test/utils';
import { screen, waitFor } from '@testing-library/react';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';

// Mock react-router-dom
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useLocation: () => ({ pathname: '/login', search: '', state: null }),
  };
});

// Mock react-hot-toast
vi.mock('react-hot-toast', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
    loading: vi.fn(),
  },
}));

describe('Authentication Components', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockNavigate.mockClear();
  });

  describe('LoginPage', () => {
    it('renders login form correctly', () => {
      renderWithProviders(<LoginPage />);
      
      expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
      expect(screen.getByText(/don't have an account/i)).toBeInTheDocument();
    });

    it('shows validation errors for empty fields', async () => {
      const { user } = renderWithProviders(<LoginPage />);
      
      const submitButton = screen.getByRole('button', { name: /sign in/i });
      await user.click(submitButton);
      
      expect(screen.getByText(/email is required/i)).toBeInTheDocument();
      expect(screen.getByText(/password is required/i)).toBeInTheDocument();
    });

    it('shows validation error for invalid email', async () => {
      const { user } = renderWithProviders(<LoginPage />);
      
      await fillForm({ email: 'invalid-email', password: 'password123' }, user);
      await userInteractions.clickButton('sign in', user);
      
      expect(screen.getByText(/invalid email format/i)).toBeInTheDocument();
    });

    it('submits login form with valid credentials', async () => {
      mockFetch([
        {
          url: '/api/auth/login',
          response: {
            user: global.testUtils.mockUser,
            token: 'mock-token',
            refreshToken: 'mock-refresh-token'
          }
        }
      ]);

      const { user } = renderWithProviders(<LoginPage />);
      
      await fillForm({ 
        email: 'test@example.com', 
        password: 'password123' 
      }, user);
      
      await userInteractions.clickButton('sign in', user);
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/');
      });
    });

    it('handles login error gracefully', async () => {
      mockFetch([
        {
          url: '/api/auth/login',
          response: { message: 'Invalid credentials' },
          status: 401
        }
      ]);

      const { user } = renderWithProviders(<LoginPage />);
      
      await fillForm({ 
        email: 'test@example.com', 
        password: 'wrongpassword' 
      }, user);
      
      await userInteractions.clickButton('sign in', user);
      
      await waitFor(() => {
        expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument();
      });
    });

    it('shows loading state during submission', async () => {
      // Mock delayed response
      mockFetch([
        {
          url: '/api/auth/login',
          response: new Promise(resolve => 
            setTimeout(() => resolve({
              user: global.testUtils.mockUser,
              token: 'mock-token'
            }), 1000)
          )
        }
      ]);

      const { user } = renderWithProviders(<LoginPage />);
      
      await fillForm({ 
        email: 'test@example.com', 
        password: 'password123' 
      }, user);
      
      await userInteractions.clickButton('sign in', user);
      
      expect(screen.getByText(/signing in/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /signing in/i })).toBeDisabled();
    });

    it('navigates to register page when clicking sign up link', async () => {
      const { user } = renderWithProviders(<LoginPage />);
      
      const signUpLink = screen.getByText(/sign up/i);
      await user.click(signUpLink);
      
      expect(mockNavigate).toHaveBeenCalledWith('/register');
    });

    it('navigates to forgot password page', async () => {
      const { user } = renderWithProviders(<LoginPage />);
      
      const forgotPasswordLink = screen.getByText(/forgot password/i);
      await user.click(forgotPasswordLink);
      
      expect(mockNavigate).toHaveBeenCalledWith('/forgot-password');
    });
  });

  describe('RegisterPage', () => {
    it('renders registration form correctly', () => {
      renderWithProviders(<RegisterPage />);
      
      expect(screen.getByRole('heading', { name: /create account/i })).toBeInTheDocument();
      expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/^password/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /create account/i })).toBeInTheDocument();
    });

    it('validates password confirmation', async () => {
      const { user } = renderWithProviders(<RegisterPage />);
      
      await fillForm({ 
        'full name': 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        'confirm password': 'password456'
      }, user);
      
      await userInteractions.clickButton('create account', user);
      
      expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();
    });

    it('validates password strength', async () => {
      const { user } = renderWithProviders(<RegisterPage />);
      
      await fillForm({ 
        password: '123',
      }, user);
      
      const passwordInput = screen.getByLabelText(/^password/i);
      await user.clear(passwordInput);
      await user.type(passwordInput, '123');
      
      expect(screen.getByText(/password must be at least 8 characters/i)).toBeInTheDocument();
    });

    it('submits registration form successfully', async () => {
      mockFetch([
        {
          url: '/api/auth/register',
          response: {
            user: global.testUtils.mockUser,
            message: 'Registration successful. Please verify your email.'
          }
        }
      ]);

      const { user } = renderWithProviders(<RegisterPage />);
      
      await fillForm({ 
        'full name': 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        'confirm password': 'password123'
      }, user);
      
      await userInteractions.clickButton('create account', user);
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/email-verification');
      });
    });

    it('handles registration error', async () => {
      mockFetch([
        {
          url: '/api/auth/register',
          response: { message: 'Email already exists' },
          status: 400
        }
      ]);

      const { user } = renderWithProviders(<RegisterPage />);
      
      await fillForm({ 
        'full name': 'John Doe',
        email: 'existing@example.com',
        password: 'password123',
        'confirm password': 'password123'
      }, user);
      
      await userInteractions.clickButton('create account', user);
      
      await waitFor(() => {
        expect(screen.getByText(/email already exists/i)).toBeInTheDocument();
      });
    });

    it('accepts terms and conditions', async () => {
      const { user } = renderWithProviders(<RegisterPage />);
      
      const termsCheckbox = screen.getByRole('checkbox', { name: /terms and conditions/i });
      expect(termsCheckbox).not.toBeChecked();
      
      await user.click(termsCheckbox);
      expect(termsCheckbox).toBeChecked();
    });

    it('requires terms acceptance before submission', async () => {
      const { user } = renderWithProviders(<RegisterPage />);
      
      await fillForm({ 
        'full name': 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        'confirm password': 'password123'
      }, user);
      
      // Don't check terms checkbox
      await userInteractions.clickButton('create account', user);
      
      expect(screen.getByText(/please accept terms and conditions/i)).toBeInTheDocument();
    });
  });

  describe('Authentication Integration', () => {
    it('redirects authenticated user from login page', () => {
      const authenticatedState = {
        auth: {
          user: global.testUtils.mockUser,
          isAuthenticated: true,
          loading: false
        }
      };
      
      renderWithProviders(<LoginPage />, { preloadedState: authenticatedState });
      
      expect(mockNavigate).toHaveBeenCalledWith('/');
    });

    it('handles token expiration', async () => {
      mockFetch([
        {
          url: '/api/auth/login',
          response: { message: 'Token expired' },
          status: 401
        }
      ]);

      const { user } = renderWithProviders(<LoginPage />);
      
      await fillForm({ 
        email: 'test@example.com', 
        password: 'password123' 
      }, user);
      
      await userInteractions.clickButton('sign in', user);
      
      await waitFor(() => {
        expect(screen.getByText(/session expired/i)).toBeInTheDocument();
      });
    });
  });
});