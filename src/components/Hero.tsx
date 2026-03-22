import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC<{ bgImage: string }> = ({ bgImage }) => {
  return (
    <section className="hero">
      <div className="hero-bg" style={{ backgroundImage: `url(${bgImage})` }}></div>
      <div className="container hero-container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hero-content"
        >
          <motion.h4 
            initial={{ opacity: 0, letterSpacing: "10px" }}
            animate={{ opacity: 1, letterSpacing: "4px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hero-subtitle"
          >
            High Fashion Excellence
          </motion.h4>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hero-title"
          >
            The Pinnacle of <br /> <span className="brand-text">Couture Elegance</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hero-desc"
          >
            Discover our curated collection of luxury gowns and exquisite dresses designed for life's most memorable moments.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: "#fff", color: "#000" }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary" 
              onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })}
            >
              View Collection
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        .hero {
          height: 100vh;
          position: relative;
          display: flex;
          align-items: center;
          overflow: hidden;
          background: #000;
        }

        .hero-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          opacity: 0.6;
          transform: scale(1.1);
          animation: zoom-out 20s infinite alternate;
        }

        @keyframes zoom-out {
          from { transform: scale(1.1); }
          to { transform: scale(1); }
        }

        .hero-container {
          position: relative;
          z-index: 1;
          text-align: center;
          color: white;
        }

        .hero-content {
          max-width: 900px;
          margin: 0 auto;
        }

        .hero-subtitle {
          color: var(--brand-accent);
          text-transform: uppercase;
          font-weight: 500;
          margin-bottom: 1.5rem;
          font-size: 1.1rem;
        }

        .hero-title {
          font-size: clamp(2.5rem, 8vw, 5rem);
          margin-bottom: 2rem;
          line-height: 1.1;
        }

        .brand-text {
          color: var(--brand-accent);
        }

        .hero-desc {
          font-size: 1.25rem;
          font-weight: 300;
          max-width: 650px;
          margin: 0 auto 3rem;
          opacity: 0.9;
        }

        .btn-primary {
          background: var(--brand-accent);
          color: #000;
          font-weight: 600;
          padding: 1rem 2.5rem;
          border-radius: 4px;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 0.9rem;
          transition: var(--transition-smooth);
        }

        @media (max-width: 768px) {
          .hero-container {
            padding-top: 60px;
          }
          .hero-desc {
            font-size: 1rem;
            margin-bottom: 2rem;
          }
          .hero-subtitle {
            font-size: 0.9rem;
            letter-spacing: 2px;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
