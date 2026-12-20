// src/pages/Register.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row } from 'reactstrap';
import LoginImg from '../assest/images/hero4.jpeg';

import '../styles/form.css';
import { useAuth } from '../Context/AuthContext'; // IMPORT THE useAuth HOOK

const Register = () => {
  // You might consider moving this dataBase to a more secure place or fetching from an API in a real app
  const dataBase = [
    {
      RegNo: '17/1111u/1',
      password: 'password',
      // You could also add a 'role' here if you want more granular control beyond 'Student'/'Staff'
    },
    {
      RegNo: '17/47110u/1',
      password: 'password',
      // You could also add a 'role' here if you want more granular control beyond 'Student'/'Staff'
    },
    {
      RegNo: '17/0000u/1',
      password: 'password',
      // You could also add a 'role' here if you want more granular control beyond 'Student'/'Staff'
    },    
    {
      RegNo: '17/50065u/1',
      password: 'password',
    },
    {
      RegNo: '17/47113u/1',
      password: 'password',
    },
    {
      RegNo: '17/47114u/1',
      password: 'password',
    },
    {
      RegNo: '17/47042u/1',
      password: 'password',
    },
  ];

  const [regNo, setRegNo] = useState('');
  const [password, setPassword] = useState('');
  const [category, setCategory] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();
  const { login } = useAuth(); // GET THE login FUNCTION FROM AUTH CONTEXT

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const normalizedRegNo = regNo.trim();
    const user = dataBase.find(
      (item) => item.RegNo === normalizedRegNo && item.password === password
    );

    if (user) {
      // Successful login
      login(); // <-- CALL THE LOGIN FUNCTION HERE TO SET AUTHENTICATED STATE

      // Now, navigate based on category as before
      if (category === 'Student') {
        navigate('/timetable');
      } else if (category === 'Staff') {
        navigate('/adminpanel');
      } else {
        setErrorMessage('Please select a valid category.');
        // If successful login but category is invalid, we should ideally still set isAuthenticated to true
        // then perhaps redirect to a default authenticated page or prompt for category.
        // For now, let's assume category is always selected on successful credential match.
        // If you want more robust handling, consider a "default" page after login if category is not selected.
      }
    } else {
      // Error - Invalid credentials
      setErrorMessage('Invalid Registration Number or Password');
    }
  };

  return (
    <section className="auth-section">
      <Container>
        <Row className="justify-content-center">
          <div className="auth-layout">
            <div className="auth-visual">
              <img src={LoginImg} className="bg-image" alt="ATBU academic campus" />
              <div className="auth-visual-overlay">
                <span>ATBU Timetable Portal</span>
                <h2>Plan your semester with confidence.</h2>
              </div>
            </div>
            <div className="auth-card">
              <div className="auth-card__header">
                <span className="auth-card__icon"><i className="ri-user-line"></i></span>
                <h1>Welcome back</h1>
                <p>Sign in to access timetable services.</p>
              </div>
              <form className="auth-form" onSubmit={handleSubmit}>
                <label htmlFor="regNo">Registration number</label>
                <input id="regNo" type="text" placeholder="Enter your registration number" value={regNo} onChange={(e) => setRegNo(e.target.value)} required />
                <label htmlFor="password">Password</label>
                <input id="password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <label htmlFor="category">Category</label>
                <select id="category"
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          required
                        >
                          <option value="">Select category</option>
                          <option value="Student">Student</option>
                          <option value="Staff">Staff</option>
                        </select>
                {errorMessage && <p className="auth-error" role="alert">{errorMessage}</p>}
                <button type="submit" className="auth-submit">Sign in <i className="ri-arrow-right-line"></i></button>
              </form>
            </div>
          </div>
        </Row>
      </Container>
    </section>
  );
};

export default Register;