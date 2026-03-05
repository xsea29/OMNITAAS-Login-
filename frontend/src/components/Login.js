import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, rememberUsername, getRememberedUsername, clearRememberedUsername } from '../services/authService';
import '../styles/Login.css';

/**
 * Login Component
 * Handles user authentication
 */
const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Load remembered username on component mount
  useEffect(() => {
    const rememberedUser = getRememberedUsername();
    if (rememberedUser) {
      setUsername(rememberedUser);
      setRememberMe(true);
    }
  }, []);

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Basic validation
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password');
      setLoading(false);
      return;
    }

    try {
      const response = await login(username, password);
      
      if (response.success) {
        // Handle remember me functionality
        if (rememberMe) {
          rememberUsername(username);
        } else {
          clearRememberedUsername();
        }

        // Navigate to welcome page with username
        navigate('/welcome', { 
          state: { username: response.user.username } 
        });
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle username change
   */
  const handleUsernameChange = (e) => {
    setUsername(e.target.value);
    setError('');
  };

  /**
   * Handle password change
   */
  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setError('');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Login</h1>
        <p className="login-subtitle">Please enter your credentials</p>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={handleUsernameChange}
              placeholder="Enter username"
              className={error ? 'input-error' : ''}
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={handlePasswordChange}
              placeholder="Enter password"
              className={error ? 'input-error' : ''}
              autoComplete="current-password"
            />
          </div>

          <div className="form-group-checkbox">
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <label htmlFor="remember">Remember my username</label>
          </div>

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            className="login-button"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="login-hint">
          <p>Hint: Use username "admin" and password "admin"</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
