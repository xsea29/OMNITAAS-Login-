import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

/**
 * Auth Service
 * Handles all authentication related API calls
 */

/**
 * Login user with credentials
 * @param {string} username - User's username
 * @param {string} password - User's password
 * @returns {Promise} - API response
 */
export const login = async (username, password) => {
  try {
    const response = await axios.post(`${API_URL}/login`, {
      username,
      password
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      // Server responded with error status
      throw error.response.data;
    } else if (error.request) {
      // Request made but no response
      throw { 
        success: false, 
        message: 'Unable to connect to server. Please try again.' 
      };
    } else {
      // Something else happened
      throw { 
        success: false, 
        message: 'An unexpected error occurred' 
      };
    }
  }
};

/**
 * Save username to localStorage
 * @param {string} username - Username to remember
 */
export const rememberUsername = (username) => {
  localStorage.setItem('rememberedUsername', username);
};

/**
 * Get remembered username from localStorage
 * @returns {string|null} - Remembered username or null
 */
export const getRememberedUsername = () => {
  return localStorage.getItem('rememberedUsername');
};

/**
 * Clear remembered username from localStorage
 */
export const clearRememberedUsername = () => {
  localStorage.removeItem('rememberedUsername');
};
