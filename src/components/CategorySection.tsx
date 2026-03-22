import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface CategorySectionProps {
  imageOne: string;
  imageTwo: string;
}

const CategorySection: React.FC<CategorySectionProps> = ({ imageOne, imageTwo }) => {
  const categories = [
    { name: 'Evening Gowns', img: imageOne, desc: 'For gala nights and grand arrivals.', link: '#gowns' },
    { name: 'Cocktail Edit', img: imageTwo, desc: 'Modern miniatures for every soirée.', link: '#cocktail' },
    { name: 'Business Chic', img: imageTwo, desc: 'Empowered silhouettes for the workplace.', link: '#business' }
  ];

  return (
    <section id="collection" className="category-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Our Collections</h2>
        </motion.div>
        
        <div className="grid grid-3 category-grid">
          {categories.map((cat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="category-card"
            >
              <div className="category-image-wrapper">
                <img src={cat.img} alt={cat.name} className="category-image" />
                <div className="category-overlay">
                  <div className="category-info">
                    <h3 className="category-name">{cat.name}</h3>
                    <p className="category-desc">{cat.desc}</p>
                    <a href={cat.link} className="category-link">
                      Discover <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .category-section {
          background-color: var(--bg-accent);
        }

        .category-grid {
          margin-top: 4rem;
        }

        .category-card {
          position: relative;
          height: 500px;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: var(--shadow-md);
          cursor: pointer;
        }

        .category-image-wrapper {
          width: 100%;
          height: 100%;
          position: relative;
        }

        .category-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .category-card:hover .category-image {
          transform: scale(1.1);
        }

        .category-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, transparent 100%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 2.5rem;
          transition: var(--transition-smooth);
        }

        .category-info {
          transform: translateY(20px);
          transition: var(--transition-smooth);
        }

        .category-card:hover .category-info {
          transform: translateY(0);
        }

        .category-name {
          color: white;
          font-size: 1.8rem;
          margin-bottom: 0.5rem;
        }

        .category-desc {
          color: rgba(255,255,255,0.8);
          font-size: 0.95rem;
          margin-bottom: 1.5rem;
          font-weight: 300;
        }

        .category-link {
          color: var(--brand-accent);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          font-size: 0.8rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .category-link:hover {
          color: white;
        }
      `}</style>
    </section>
  );
};

export default CategorySection;
