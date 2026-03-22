import React from 'react';
import { motion } from 'framer-motion';
import Accordion from './Accordion';

interface ProductDetailProps {
  watchImg: string;
  onDetailClick?: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ watchImg, onDetailClick }) => {
  return (
    <section id="about" className="product-detail bg-secondary">
      <div className="container product-detail-container">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="product-display"
        >
          <div className="product-image-frame">
            <img src={watchImg} alt="Couture Craftsmanship" className="featured-product-image" />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="product-specs-info"
        >
          <h4 className="product-tagline">Our Heritage</h4>
          <h2 className="product-title">The Art of Couture</h2>
          <p className="product-description">
            For over three decades, Couture Elegance has been the sanctuary of bespoke dressmaking. 
            Every stitch tells a story of passion, precision, and the pursuit of perfection.
          </p>
          
          <div className="product-accordion-list">
            <Accordion title="Premium Fabrics">
              <p>We source the finest silks from Como, lace from Chantilly, and hand-woven wools from the Scottish Highlands to ensure unmatched quality.</p>
            </Accordion>
            <Accordion title="Master Tailoring">
              <p>Each gown is hand-crafted by master tailors with decades of experience, ensuring a fit that is as unique as the individual wearing it.</p>
            </Accordion>
            <Accordion title="Sustainability">
              <p>Our commitment to slow fashion means ethical sourcing and zero-waste patterns are at the heart of our atelier's operations.</p>
            </Accordion>
          </div>
          
          <div className="button-group" style={{ display: 'flex', gap: '1rem' }}>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
              onClick={onDetailClick}
            >
              Detail Now
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline"
            >
              Our Story
            </motion.button>
          </div>
        </motion.div>
      </div>

      <style>{`
        .product-detail {
          background-color: var(--bg-secondary);
        }

        .product-detail-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 5rem;
          align-items: center;
        }

        .product-image-frame {
          padding: 2rem;
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          box-shadow: var(--shadow-lg);
          border-radius: 4px;
        }

        .featured-product-image {
          width: 100%;
          display: block;
          transition: transform 0.8s ease;
        }

        .product-display:hover .featured-product-image {
          transform: scale(1.05);
        }

        .product-tagline {
          color: var(--brand-accent);
          text-transform: uppercase;
          letter-spacing: 3px;
          font-weight: 500;
          font-size: 0.9rem;
          margin-bottom: 1rem;
        }

        .product-title {
          font-size: 3.5rem;
          margin-bottom: 1.5rem;
          color: var(--text-primary);
          line-height: 1.2;
        }

        .product-description {
          font-size: 1.1rem;
          color: var(--text-secondary);
          margin-bottom: 2rem;
          max-width: 600px;
        }

        .product-price {
          font-size: 2.2rem;
          font-weight: 700;
          margin-bottom: 3rem;
          color: var(--brand-primary);
          font-family: var(--font-heading);
        }

        .product-accordion-list {
          margin-bottom: 3rem;
        }

        .specs-list {
          list-style: none;
        }

        .specs-list li {
          margin-bottom: 0.75rem;
          display: flex;
          justify-content: space-between;
          border-bottom: 1px dotted var(--border-color);
          padding-bottom: 0.5rem;
        }

        .full-width {
          width: 100%;
        }

        @media (max-width: 768px) {
          .product-detail-container { gap: 3rem; }
          .product-title { font-size: 2.5rem; }
        }
      `}</style>
    </section>
  );
};

export default ProductDetail;
