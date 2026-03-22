import React from 'react';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <h2 className="footer-logo">COUTURE <span>ELEGANCE</span></h2>
          <p className="footer-tagline">
            Defining luxury since 1992. Our heritage is built on the pursuit of perfection and the celebration of individual style.
          </p>
          <div className="social-links">
            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Collections</h4>
          <ul>
            <li><a href="#gowns">Evening Gowns</a></li>
            <li><a href="#cocktail">Cocktail Edit</a></li>
            <li><a href="#business">Business Chic</a></li>
            <li><a href="#boys">Boys' Formal</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Services</h4>
          <ul>
            <li><a href="#bespoke">Bespoke Tailoring</a></li>
            <li><a href="#alterations">Expert Alterations</a></li>
            <li><a href="#styling">Private Styling</a></li>
            <li><a href="#concierge">Personal Concierge</a></li>
          </ul>
        </div>

        <div className="footer-newsletter">
          <h4>Newsletter</h4>
          <p>Subscribe to receive updates on new collections and exclusive events.</p>
          <form className="newsletter-form">
            <input type="email" placeholder="email@luxury.com" required />
            <button type="submit"><Mail size={18} /></button>
          </form>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container bottom-content">
          <p>&copy; 2026 COUTURE ELEGANCE LUXURY. ALL RIGHTS RESERVED.</p>
          <div className="legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          background-color: var(--brand-primary);
          color: white;
          padding: 80px 0 0;
        }

        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 2fr;
          gap: 4rem;
          padding-bottom: 60px;
        }

        .footer-logo {
          color: var(--brand-accent);
          letter-spacing: 2px;
          margin-bottom: 1.5rem;
          font-family: var(--font-heading);
        }

        .footer-logo span {
          color: white;
          font-weight: 300;
          font-size: 0.8rem;
        }

        .footer-tagline {
          font-size: 0.95rem;
          opacity: 0.7;
          line-height: 1.8;
          margin-bottom: 2rem;
          max-width: 300px;
        }

        .social-links {
          display: flex;
          gap: 1.5rem;
        }

        .social-links a {
          color: white;
          opacity: 0.7;
          transition: var(--transition-smooth);
        }

        .social-links a:hover {
          color: var(--brand-accent);
          opacity: 1;
          transform: translateY(-3px);
        }

        .footer-links h4, .footer-newsletter h4 {
          text-transform: uppercase;
          font-size: 0.85rem;
          letter-spacing: 2px;
          margin-bottom: 2rem;
          color: var(--brand-accent);
        }

        .footer-links ul {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .footer-links a {
          font-size: 0.9rem;
          opacity: 0.7;
        }

        .footer-links a:hover {
          opacity: 1;
          color: var(--brand-accent);
          padding-left: 5px;
        }

        .footer-newsletter p {
          font-size: 0.9rem;
          opacity: 0.7;
          margin-bottom: 1.5rem;
        }

        .newsletter-form {
          display: flex;
          border-bottom: 1px solid rgba(255,255,255,0.2);
          padding-bottom: 0.5rem;
        }

        .newsletter-form input {
          background: transparent;
          border: none;
          color: white;
          padding: 0.5rem 0;
          width: 100%;
          font-family: inherit;
        }

        .newsletter-form input:focus {
          outline: none;
        }

        .newsletter-form button {
          color: var(--brand-accent);
        }

        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.05);
          padding: 30px 0;
          font-size: 0.8rem;
          opacity: 0.6;
        }

        .bottom-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .legal-links {
          display: flex;
          gap: 2rem;
        }

        @media (max-width: 992px) {
          .footer-content {
            grid-template-columns: 1fr 1fr;
            gap: 3rem;
          }
        }

        @media (max-width: 600px) {
          .footer-content {
            grid-template-columns: 1fr;
          }
          .bottom-content {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
