import api, { API_ENDPOINTS } from './index';

export const authAPI = {
  // Login user
  login: (credentials) => {
    return api.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
  },

  // Register new user
  register: (userData) => {
    return api.post(API_ENDPOINTS.AUTH.REGISTER, userData);
  },

  // Logout user
  logout: () => {
    return api.post(API_ENDPOINTS.AUTH.LOGOUT);
  },

  // Get current user profile
  getCurrentUser: () => {
    return api.get(API_ENDPOINTS.USERS.PROFILE);
  },

  // Update user profile
  updateProfile: (userData) => {
    return api.put(API_ENDPOINTS.USERS.UPDATE_PROFILE, userData);
  },

  // Change password
  changePassword: (passwords) => {
    return api.put(API_ENDPOINTS.USERS.CHANGE_PASSWORD, passwords);
  },

  // Forgot password
  forgotPassword: (email) => {
    return api.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
  },

  // Reset password
  resetPassword: (token, newPassword) => {
    return api.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, {
      token,
      newPassword,
    });
  },

  // Verify email
  verifyEmail: (token) => {
    return api.post(API_ENDPOINTS.AUTH.VERIFY_EMAIL, { token });
  },

  // Resend verification email
  resendVerification: (email) => {
    return api.post(API_ENDPOINTS.AUTH.RESEND_VERIFICATION, { email });
  },

  // Google OAuth login
  googleLogin: (googleToken) => {
    return api.post(API_ENDPOINTS.AUTH.GOOGLE, { token: googleToken });
  },

  // Facebook OAuth login
  facebookLogin: (facebookToken) => {
    return api.post(API_ENDPOINTS.AUTH.FACEBOOK, { token: facebookToken });
  },

  // Refresh access token
  refreshToken: () => {
    return api.post(API_ENDPOINTS.AUTH.REFRESH);
  },

  // Get user addresses
  getAddresses: () => {
    return api.get(API_ENDPOINTS.USERS.ADDRESSES);
  },

  // Add new address
  addAddress: (address) => {
    return api.post(API_ENDPOINTS.USERS.ADDRESSES, address);
  },

  // Update address
  updateAddress: (addressId, address) => {
    return api.put(`${API_ENDPOINTS.USERS.ADDRESSES}/${addressId}`, address);
  },

  // Delete address
  deleteAddress: (addressId) => {
    return api.delete(`${API_ENDPOINTS.USERS.ADDRESSES}/${addressId}`);
  },

  // Update user preferences
  updatePreferences: (preferences) => {
    return api.put(API_ENDPOINTS.USERS.PREFERENCES, preferences);
  },

  // Delete user account
  deleteAccount: (password) => {
    return api.delete(API_ENDPOINTS.USERS.DELETE_ACCOUNT, {
      data: { password },
    });
  },
};