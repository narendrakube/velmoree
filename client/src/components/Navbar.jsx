import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, isAdmin, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const baseLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Products' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  const authLinks = user ? [
    ...(isAdmin ? [{ to: '/admin', label: 'Admin' }] : []),
    { to: '/orders', label: 'Orders' },
    { label: 'Logout', onClick: logout, isButton: true },
  ] : [
    { to: '/signin', label: 'Sign In' },
    { to: '/signup', label: 'Sign Up' },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-text">Velmoree</span>
        </Link>

        <ul className="navbar__links">
          {[...baseLinks, ...authLinks].map((link, i) => (
            <li key={link.to || `auth-${i}`}>
              {link.isButton ? (
                <button
                  onClick={link.onClick}
                  className="navbar__link navbar__link--button"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  to={link.to}
                  className={`navbar__link ${location.pathname === link.to ? 'navbar__link--active' : ''}`}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <button
          className="navbar__mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`navbar__hamburger ${isMobileMenuOpen ? 'navbar__hamburger--open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      <div className={`navbar__mobile-menu ${isMobileMenuOpen ? 'navbar__mobile-menu--open' : ''}`}>
        <ul className="navbar__mobile-links">
          {[...baseLinks, ...authLinks].map((link, i) => (
            <li key={link.to || `mobile-auth-${i}`}>
              {link.isButton ? (
                <button
                  onClick={() => { link.onClick(); setIsMobileMenuOpen(false); }}
                  className="navbar__mobile-link navbar__mobile-link--button"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  to={link.to}
                  className={`navbar__mobile-link ${location.pathname === link.to ? 'navbar__mobile-link--active' : ''}`}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 1.5rem 0;
          transition: all 0.3s ease;
        }

        .navbar--scrolled {
          background: rgba(26, 10, 0, 0.95);
          backdrop-filter: blur(10px);
          padding: 1rem 0;
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
        }

        .navbar__container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .navbar__logo {
          font-family: var(--font-display);
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--color-secondary);
          letter-spacing: 0.05em;
        }

        .navbar__links {
          display: flex;
          list-style: none;
          gap: 3rem;
        }

        .navbar__link {
          font-family: var(--font-body);
          font-size: 0.9rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-text-light);
          position: relative;
          padding: 0.5rem 0;
          transition: color 0.3s ease;
        }

        .navbar__link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background: var(--color-secondary);
          transition: width 0.3s ease;
        }

        .navbar__link:hover,
        .navbar__link--active {
          color: var(--color-secondary);
        }

        .navbar__link:hover::after,
        .navbar__link--active::after {
          width: 100%;
        }

        .navbar__link--button {
          background: none;
          border: none;
          cursor: pointer;
          font-family: var(--font-body);
          font-size: 0.9rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-text-light);
          position: relative;
          padding: 0.5rem 0;
          transition: color 0.3s ease;
        }

        .navbar__link--button:hover {
          color: var(--color-secondary);
        }

        .navbar__mobile-link--button {
          background: none;
          border: none;
          cursor: pointer;
          font-family: var(--font-body);
          font-size: 1rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-text-light);
          transition: color 0.3s ease;
        }

        .navbar__mobile-link--button:hover {
          color: var(--color-secondary);
        }

        .navbar__mobile-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
        }

        .navbar__hamburger {
          display: flex;
          flex-direction: column;
          gap: 5px;
          width: 24px;
        }

        .navbar__hamburger span {
          display: block;
          height: 2px;
          background: var(--color-text-light);
          transition: all 0.3s ease;
        }

        .navbar__hamburger--open span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }

        .navbar__hamburger--open span:nth-child(2) {
          opacity: 0;
        }

        .navbar__hamburger--open span:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }

        .navbar__mobile-menu {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: rgba(26, 10, 0, 0.98);
          backdrop-filter: blur(10px);
          padding: 0;
          max-height: 0;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .navbar__mobile-menu--open {
          max-height: 300px;
          padding: 2rem 0;
        }

        .navbar__mobile-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }

        .navbar__mobile-link {
          font-family: var(--font-body);
          font-size: 1rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-text-light);
        }

        .navbar__mobile-link--active {
          color: var(--color-secondary);
        }

        @media (max-width: 768px) {
          .navbar__links {
            display: none;
          }

          .navbar__mobile-toggle {
            display: block;
          }

          .navbar__mobile-menu {
            display: block;
          }
        }
      `}</style>
    </nav>
  );
}

export default Navbar;
