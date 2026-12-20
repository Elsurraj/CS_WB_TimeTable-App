// src/components/AuthRequiredAlert.js
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthRequiredAlert = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/register'); // <--- CHANGE THIS TO /register
    }, 3000); // 3000 milliseconds = 3 seconds

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <section className="auth-section">
      <div className="auth-status-card" role="alert">
        <span className="auth-status-card__icon"><i className="ri-lock-2-line"></i></span>
        <h1>Sign in required</h1>
        <p>You need to sign in before accessing this page.</p>
        <small>Redirecting to the sign-in page...</small>
      </div>
    </section>
  );
};

export default AuthRequiredAlert;