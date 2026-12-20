// src/components/SessionTimeoutModal.js
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext'; // Import useAuth to access the logout function

const SessionTimeoutModal = ({ onStay }) => {
  const navigate = useNavigate();
  const { logout } = useAuth(); // Get the logout function from the AuthContext

  useEffect(() => {
    const timer = setTimeout(() => {
      logout(); // Call the logout function to clear authentication state
      navigate('/register'); // Redirect to the login page
    }, 5 * 60 * 1000); // 5 minutes in milliseconds (5 * 60 seconds * 1000 milliseconds)

    return () => clearTimeout(timer); // Clear the timer if the component unmounts
  }, [navigate, logout]);

  const handleStay = () => {
    if (onStay) onStay();
  };

  return (
    <div className="session-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="session-modal-title">
      <div className="session-modal">
        <span className="session-modal__icon"><i className="ri-time-line"></i></span>
        <h3 id="session-modal-title">Your session is about to expire</h3>
        <p>For security reasons, inactive sessions end automatically.</p>
        <button type="button" onClick={handleStay}>Continue session</button>
      </div>
    </div>
  );
};
  
export default SessionTimeoutModal;