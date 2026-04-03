import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Products' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  const socialLinks = [
    { label: 'Instagram', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Twitter', href: '#' },
  ];

  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <Link to="/" className="footer__logo">Velmoree</Link>
              <p className="footer__tagline">
                Premium chocolate ingredients and confections, crafted for those who demand excellence.
              </p>
            </div>

            <div className="footer__nav">
              <h4 className="footer__heading">Navigation</h4>
              <ul className="footer__links">
                {navLinks.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className="footer__link">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__social">
              <h4 className="footer__heading">Connect</h4>
              <div className="footer__social-links">
                {socialLinks.map(({ label, href }) => (
                  <a key={label} href={href} className="footer__social-link" target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <div className="footer__contact">
              <h4 className="footer__heading">Contact</h4>
              <p className="footer__contact-text">hello@velmoree.com</p>
              <p className="footer__contact-text">+1 (415) 555-0132</p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p className="footer__copyright">
            © {currentYear} Velmoree. All rights reserved.
          </p>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--color-primary);
          border-top: 1px solid rgba(200, 151, 58, 0.1);
        }

        .footer__main {
          padding: 5rem 0 3rem;
        }

        .footer__grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 3rem;
        }

        .footer__logo {
          font-family: var(--font-display);
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--color-secondary);
          display: block;
          margin-bottom: 1rem;
        }

        .footer__tagline {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          line-height: 1.7;
          max-width: 300px;
        }

        .footer__heading {
          font-family: var(--font-body);
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--color-secondary);
          margin-bottom: 1.25rem;
        }

        .footer__links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer__link {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          transition: color 0.3s ease;
        }

        .footer__link:hover {
          color: var(--color-text-light);
        }

        .footer__social-links {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer__social-link {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          transition: color 0.3s ease;
        }

        .footer__social-link:hover {
          color: var(--color-secondary);
        }

        .footer__contact-text {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          margin-bottom: 0.5rem;
        }

        .footer__bottom {
          padding: 1.5rem 0;
          border-top: 1px solid rgba(200, 151, 58, 0.1);
        }

        .footer__copyright {
          font-size: 0.8rem;
          color: var(--color-text-muted);
          text-align: center;
        }

        @media (max-width: 900px) {
          .footer__grid {
            grid-template-columns: 1fr 1fr;
          }

          .footer__brand {
            grid-column: span 2;
          }
        }

        @media (max-width: 600px) {
          .footer__grid {
            grid-template-columns: 1fr;
          }

          .footer__brand {
            grid-column: span 1;
          }
        }
      `}</style>
    </footer>
  );
}

export default Footer;
