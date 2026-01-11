// Authentication Service
// Mock implementation - Replace with real API calls

import { mockUsers } from '../data/mockData';

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Login with phone and password
 * @param {string} phone - User phone number
 * @param {string} password - User password
 * @returns {Promise<Object>} User object and token
 */
export const login = async (phone, password) => {
  await delay(800);
  
  // TODO: API integration
  // const response = await axios.post('/api/auth/login', { phone, password });
  // return response.data;
  
  // Mock response
  const user = mockUsers?.find(u => u.phone === phone);
  if (user && password === 'password123') {
    return {
      success: true,
      token: 'mock_jwt_token_' + Date.now(),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        role: user.role || 'common',
        verified: user.verified,
        premium: user.premium
      }
    };
  }
  
  throw new Error('Invalid phone or password');
};

/**
 * Register new user
 * @param {Object} userData - User registration data
 * @returns {Promise<Object>} Created user object and token
 */
export const register = async (userData) => {
  await delay(1000);
  
  // TODO: API integration
  // const response = await axios.post('/api/auth/register', userData);
  // return response.data;
  
  // Mock response
  return {
    success: true,
    token: 'mock_jwt_token_' + Date.now(),
    user: {
      id: 'u_' + Date.now(),
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      address: userData.address,
      city: userData.city,
      state: userData.state,
      pincode: userData.pincode,
      role: userData.role,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.name}`,
      verified: false,
      premium: false
    }
  };
};

/**
 * Logout current user
 * @returns {Promise<void>}
 */
export const logout = async () => {
  await delay(300);
  
  // TODO: API integration
  // await axios.post('/api/auth/logout');
  
  // Clear local storage
  localStorage.removeItem('authToken');
  localStorage.removeItem('userData');
};

/**
 * Get current user profile
 * @returns {Promise<Object>} User object
 */
export const getCurrentUser = async () => {
  await delay(500);
  
  // TODO: API integration
  // const response = await axios.get('/api/auth/me');
  // return response.data;
  
  // Mock response
  const storedUser = localStorage.getItem('userData');
  if (storedUser) {
    return JSON.parse(storedUser);
  }
  
  throw new Error('No user logged in');
};

/**
 * Verify phone OTP
 * @param {string} phone - Phone number
 * @param {string} otp - OTP code
 * @returns {Promise<boolean>}
 */
export const verifyOTP = async (phone, otp) => {
  await delay(600);
  
  // TODO: API integration
  // const response = await axios.post('/api/auth/verify-otp', { phone, otp });
  // return response.data;
  
  // Mock response - any 6 digit OTP is valid
  return otp.length === 6;
};

/**
 * Send password reset OTP
 * @param {string} phone - Phone number
 * @returns {Promise<void>}
 */
export const sendPasswordResetOTP = async (phone) => {
  await delay(500);
  
  // TODO: API integration
  // await axios.post('/api/auth/forgot-password', { phone });
  
  return { success: true, message: 'OTP sent successfully' };
};
