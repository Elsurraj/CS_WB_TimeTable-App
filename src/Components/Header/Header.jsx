import React, { useRef, useState } from 'react';
import { Container } from 'reactstrap';
import Logo from '../../assest/images/logo.jpg';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext';

import '../../styles/header.css';

const navLinks = [
  {
    display: 'Home',
    url: '/'
  },
  {
    display: 'TimeTable',
    url: '/timetable'
  },
  {
    display: 'About',
    url: '/about'
  }
];

const Header = () => {
  const MenuRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const menuToggle = () => setMenuOpen((open) => !open);
  const closeMenu = () => setMenuOpen(false);
  const handleLogout = () => {
    logout();
    closeMenu();
    navigate('/');
  };

  return (
    <header className="header">
      <Container fluid="lg">
        <div className="navigation d-flex align-items-center justify-content-between">
          <Link className="logo" to="/" aria-label="ATBU Timetable home" onClick={closeMenu}>
            <img src={Logo} alt="ATBU" />
            <span>
              <strong>ATBU</strong>
              <small>Timetable Portal</small>
            </span>
          </Link>

          <div className="nav d-flex align-items-center">
            <div className={`nav__menu ${menuOpen ? 'active__menu' : ''}`} ref={MenuRef}>
              <button className="nav__close" type="button" aria-label="Close menu" onClick={closeMenu}>
                <i className="ri-close-line"></i>
              </button>
              <ul className="nav__list">
                {navLinks.map((item, index) => (
                  <li key={index} className="nav__item">
                    <NavLink to={item.url} onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>
                      {item.display}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className="nav__mobile-actions">
                {isAuthenticated ? (
                  <button type="button" onClick={handleLogout}><i className="ri-logout-box-r-line"></i> Logout</button>
                ) : (
                  <Link to="/register" onClick={closeMenu}><i className="ri-user-line"></i> Sign in</Link>
                )}
              </div>
            </div>
          </div>

          <div className="nav__right">
            {isAuthenticated ? (
              <button className="header__logout" type="button" onClick={handleLogout}>
                <i className="ri-logout-box-r-line"></i>
                Logout
              </button>
            ) : (
              <Link className="header__login" to="/register">
                <i className="ri-user-line"></i>
                Sign in
              </Link>
            )}
          </div>

          <button className="mobile__menu" type="button" aria-label="Open menu" aria-expanded={menuOpen} onClick={menuToggle}>
            <i className="ri-menu-line"></i>
          </button>

        </div>
      </Container>
    </header>
  );
};

export default Header;
