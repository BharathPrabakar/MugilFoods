import React from 'react';
import './Footer.css';
import logoImg from '../assets/logo.png';
import { toAppPath, handleLinkClick } from '../utils/navigation';
import { COMPANY_EMAIL, COMPANY_PHONE, COMPANY_PHONE_DISPLAY, BRAND_NAME, SITE_NAME } from '../data/routesData';

export default function Footer() {
  const onNavClick = (e, path) => {
    handleLinkClick(e, path);
  };

  return (
    <footer className="footer" aria-label="Site Footer">
      <div className="footer-container">
        <div className="footer-compact-grid">
          {/* Brand Info */}
          <div className="footer-brand-pane">
            <div className="footer-logo-wrapper">
              <img 
                src={logoImg} 
                alt={`${SITE_NAME} - ${BRAND_NAME} Logo`} 
                className="footer-logo-img" 
                width="52" 
                height="52" 
                loading="lazy" 
              />
            </div>
            <p className="footer-tagline">
              {BRAND_NAME} by {SITE_NAME} — Leading wholesale tamarind manufacturer and processor in Dharmapuri, Tamil Nadu.
            </p>
            <span className="footer-origin-badge">Dharmapuri, Tamil Nadu • Custom & Bulk Packaging Available</span>
            <a
              className="footer-instagram-link"
              href="https://www.instagram.com/mugiltamarind/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Mugil Tamarind on Instagram (opens in a new tab)"
            >
              <svg className="footer-instagram-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="footer-instagram-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#feda75" />
                    <stop offset="50%" stopColor="#d62976" />
                    <stop offset="100%" stopColor="#4f5bd5" />
                  </linearGradient>
                </defs>
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="url(#footer-instagram-gradient)" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" stroke="url(#footer-instagram-gradient)" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="1.2" fill="#d62976" />
              </svg>
              <span>Follow us on Instagram</span>
            </a>
          </div>

          {/* Quick Links */}
          <div className="footer-nav-pane">
            <span className="footer-pane-heading">Quick Links</span>
            <div className="footer-nav-links">
              <a href={toAppPath('/')} onClick={(e) => onNavClick(e, '/')}>Home</a>
              <a href={toAppPath('/products/')} onClick={(e) => onNavClick(e, '/products/')}>Products</a>
              <a href={toAppPath('/services/')} onClick={(e) => onNavClick(e, '/services/')}>Services</a>
              <a href={toAppPath('/about/')} onClick={(e) => onNavClick(e, '/about/')}>About Us</a>
              <a href={toAppPath('/resources/')} onClick={(e) => onNavClick(e, '/resources/')}>Resources</a>
              <a href={toAppPath('/contact/')} onClick={(e) => onNavClick(e, '/contact/')}>Contact Us</a>
            </div>
          </div>

          {/* Direct Contact */}
          <div className="footer-contact-pane">
            <span className="footer-pane-heading">Contact Us</span>
            <ul className="footer-contact-items">
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>Dharmapuri, Tamil Nadu, 636701, India</span>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <a href={`tel:${COMPANY_PHONE}`} aria-label={`Call ${SITE_NAME} at ${COMPANY_PHONE_DISPLAY}`}>{COMPANY_PHONE_DISPLAY}</a>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
                <a href={`mailto:${COMPANY_EMAIL}`} aria-label={`Email ${SITE_NAME} at ${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <p className="footer-copyright">
            © {new Date().getFullYear()} {BRAND_NAME} • {SITE_NAME}. All rights reserved. Wholesale Tamarind Supplier in Dharmapuri, Tamil Nadu.
          </p>
          <div className="footer-bottom-links">
            <a href={toAppPath('/privacy-policy/')} onClick={(e) => onNavClick(e, '/privacy-policy/')}>Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
