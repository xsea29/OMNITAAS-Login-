import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../styles/Login.css';

/**
 * Welcome Component
 * Displays welcome message after successful login
 */
const Welcome = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const username = location.state?.username;

  // Redirect to login if no username in state
  React.useEffect(() => {
    if (!username) {
      navigate('/');
    }
  }, [username, navigate]);

  /**
   * Handle logout
   */
  const handleLogout = () => {
    navigate('/');
  };

  if (!username) {
    return null;
  }

  return (
    <div className="login-container">
      <div className="welcome-card">
        <div className="welcome-icon">✓</div>
        <h1 className="welcome-title">Welcome, {username}!</h1>
        <p className="welcome-message">
          You have successfully logged in to the application.
        </p>
        <button 
          onClick={handleLogout}
          className="logout-button"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Welcome;
