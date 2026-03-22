import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageSquare, ShieldCheck, Truck } from 'lucide-react';

import type { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <AnimatePresence>
      <div className="modal-overlay" onClick={onClose}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="modal-content glass"
          onClick={e => e.stopPropagation()}
        >
          <button className="modal-close" onClick={onClose}>
            <X size={24} />
          </button>

          <div className="modal-body">
            <div className="modal-image-col">
              <img src={product.image} alt={product.name} className="modal-main-image" />
            </div>
            
            <div className="modal-info-col">
              <div className="modal-header">
                <span className="modal-category">{product.category} | {product.gender}</span>
                <h2 className="modal-title">{product.name}</h2>
                <div className="modal-price">{product.price}</div>
              </div>

              <div className="modal-description">
                <p>
                  Experience the epitome of elegance with the {product.name}. 
                  Handcrafted from the finest fabrics, this piece combines classic silhouettes 
                  with modern sophistication. Perfect for making a lasting impression.
                </p>
              </div>

              <div className="modal-features">
                <div className="feature-item">
                  <ShieldCheck size={18} className="feature-icon" />
                  <span>Premium Quality Guaranteed</span>
                </div>
                <div className="feature-item">
                  <Truck size={18} className="feature-icon" />
                  <span>Express Global Shipping</span>
                </div>
              </div>

              <div className="modal-actions">
                <button className="btn btn-primary btn-full" onClick={() => {
                  window.location.href = "#contact";
                  onClose();
                }}>
                  <MessageSquare size={18} style={{ marginRight: '10px' }} />
                  Inquire Now
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 20px;
          backdrop-filter: blur(8px);
        }

        .modal-content {
          width: 100%;
          max-width: 1000px;
          background: var(--bg-primary);
          border-radius: 20px;
          overflow: hidden;
          position: relative;
          box-shadow: var(--shadow-xl);
          border: 1px solid var(--glass-border);
        }

        .modal-close {
          position: absolute;
          top: 20px;
          right: 20px;
          color: var(--text-primary);
          z-index: 10;
          background: var(--glass-bg);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-smooth);
        }

        .modal-close:hover {
          background: var(--brand-accent);
          color: white;
          transform: rotate(90deg);
        }

        .modal-body {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          height: 100%;
          min-height: 600px;
        }

        .modal-image-col {
          background: #f8f8f8;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-main-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .modal-info-col {
          padding: 60px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          color: var(--text-primary);
        }

        .modal-category {
          text-transform: uppercase;
          font-size: 0.75rem;
          letter-spacing: 2px;
          color: var(--brand-accent);
          font-weight: 600;
          display: block;
          margin-bottom: 1rem;
        }

        .modal-title {
          font-size: 2.5rem;
          font-family: var(--font-heading);
          margin-bottom: 1.5rem;
          line-height: 1.2;
        }

        .modal-price {
          font-size: 1.8rem;
          font-weight: 300;
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }

        .modal-description {
          font-size: 1rem;
          line-height: 1.8;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
        }

        .modal-features {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 3rem;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.9rem;
          color: var(--text-primary);
        }

        .feature-icon {
          color: var(--brand-accent);
        }

        .btn-full {
          width: 100%;
          justify-content: center;
          padding: 1.2rem;
          font-size: 1.1rem;
        }

        @media (max-width: 850px) {
          .modal-body {
            grid-template-columns: 1fr;
          }
          .modal-info-col {
            padding: 40px 30px;
          }
          .modal-content {
            height: 90vh;
            overflow-y: auto;
          }
          .modal-title {
            font-size: 2rem;
          }
        }
      `}</style>
    </AnimatePresence>
  );
};

export default ProductModal;
