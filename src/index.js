// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client'; // Updated for React 18+
import './index.css';
import App from './App';

import { HashRouter as Router } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css'; // ✅ FIXED: using .min.css to avoid build error
import 'remixicon/fonts/remixicon.css';

import { AuthProvider } from './Context/AuthContext'; // ✅ Fixed path (was '../src' — should be './')

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
      <AuthProvider>
        <App />
      </AuthProvider>
    </Router>
  </React.StrictMode>
);