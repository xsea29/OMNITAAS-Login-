const express = require('express');
const router = express.Router();

/**
 * POST /login
 * Validates user credentials
 * @returns {Object} - Success message and user data or error message
 */
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Validate request body
  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username and password are required'
    });
  }

  // Validate credentials
  if (username === 'admin' && password === 'admin') {
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      user: {
        username: username
      }
    });
  } else {
    return res.status(401).json({
      success: false,
      message: 'Invalid username or password'
    });
  }
});

module.exports = router;
