import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  onNavigate: (view: 'home' | 'collection' | 'admin') => void;
  currentView: 'home' | 'collection' | 'admin';
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentView }) => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (view: 'home' | 'collection' | 'admin') => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`glass header ${isScrolled || currentView !== 'home' ? 'scrolled' : ''}`}>
      <div className="container header-content">
        <div className="logo" onClick={() => handleNavClick('home')} style={{ cursor: 'pointer' }}>
          SPARKLE <span>| DRESS</span>
        </div>

        <nav className="nav-desktop">
          <ul className="nav-links">
            <li><button onClick={() => handleNavClick('home')} className={currentView === 'home' ? 'active' : ''}>Home</button></li>
            <li><button onClick={() => handleNavClick('collection')} className={currentView === 'collection' ? 'active' : ''}>Collection</button></li>
            <li><button onClick={() => handleNavClick('admin')} className={currentView === 'admin' ? 'active' : ''}>Admin</button></li>
            <li><a href="#about">Our Story</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        <div className="header-actions">
          <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          
          <div className="user-icon">
            <User size={20} />
          </div>

          <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mobile-menu glass"
          >
            <ul className="mobile-nav-links">
              <li><button onClick={() => handleNavClick('home')}>Home</button></li>
              <li><button onClick={() => handleNavClick('collection')}>Collection</button></li>
              <li><button onClick={() => handleNavClick('admin')}>Admin</button></li>
              <li><a href="#about" onClick={() => setIsMobileMenuOpen(false)}>Our Story</a></li>
              <li><a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .header {
          position: fixed;
          top: 0;
          width: 100%;
          z-index: 1000;
          transition: var(--transition-smooth);
          height: 80px;
          display: flex;
          align-items: center;
        }

        .header.scrolled {
          height: 70px;
          box-shadow: var(--shadow-md);
          background: var(--glass-bg);
          backdrop-filter: var(--glass-blur);
        }

        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }

        .logo {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--brand-accent);
          letter-spacing: 2px;
          font-family: var(--font-heading);
        }

        .logo span {
          font-weight: 300;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .nav-links {
          display: flex;
          gap: 2.5rem;
        }

        .nav-links button, .nav-links a {
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          font-weight: 500;
          color: var(--text-primary);
          position: relative;
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
        }

        .nav-links button::after, .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 1.5px;
          background: var(--brand-accent);
          transition: var(--transition-smooth);
        }

        .nav-links button.active::after, .nav-links a:hover::after {
          width: 100%;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .theme-toggle, .user-icon {
          color: var(--text-primary);
          display: flex;
          align-items: center;
          position: relative;
          cursor: pointer;
        }

        .mobile-menu-btn {
          display: none;
          color: var(--text-primary);
        }

        .mobile-menu {
          position: absolute;
          top: 80px;
          left: 0;
          right: 0;
          padding: 2rem;
          text-align: center;
        }

        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .mobile-nav-links button, .mobile-nav-links a {
          font-size: 1.2rem;
          font-weight: 600;
          text-transform: uppercase;
          background: none;
          border: none;
          color: var(--text-primary);
        }

        @media (max-width: 992px) {
          .nav-desktop { display: none; }
          .mobile-menu-btn { display: block; }
        }
      `}</style>
    </header>
  );
};

export default Header;
