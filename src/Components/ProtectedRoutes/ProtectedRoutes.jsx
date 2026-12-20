// src/components/ProtectedRoute.js
import React from 'react';
//import { Navigate } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext'; // Adjust path if needed
import AuthRequiredAlert from '../AuthRequiredAlert/AuthRequiredAlert'; // <--- IMPORT THE NEW ALERT COMPONENT

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    // If not authenticated, render the alert
    return <AuthRequiredAlert />;
  }

  // If authenticated, render the children (the protected page)
  return children;
};

export default ProtectedRoute;