import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';

import type { Product } from '../types';

interface ExploreCollectionProps {
  products: Product[];
  onProductClick: (product: Product) => void;
}

const ExploreCollection: React.FC<ExploreCollectionProps> = ({ products, onProductClick }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeGender, setActiveGender] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<string>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', ...new Set(products.map(p => p.category))];
  const genders = ['All', ...new Set(products.map(p => p.gender))];

  const filteredProducts = useMemo(() => {
    const result = products.filter(p => {
      const matchCat = activeCategory === 'All' || p.category === activeCategory;
      const matchGender = activeGender === 'All' || p.gender === activeGender;
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchGender && matchSearch;
    });

    const sortedResult = [...result];

    if (sortOrder === 'price-low') {
      sortedResult.sort((a, b) => parseFloat(a.price.replace('$', '').replace(',', '')) - parseFloat(b.price.replace('$', '').replace(',', '')));
    } else if (sortOrder === 'price-high') {
      sortedResult.sort((a, b) => parseFloat(b.price.replace('$', '').replace(',', '')) - parseFloat(a.price.replace('$', '').replace(',', '')));
    } else if (sortOrder === 'name') {
      sortedResult.sort((a, b) => a.name.localeCompare(b.name));
    }

    return sortedResult;
  }, [products, activeCategory, activeGender, sortOrder, searchQuery]);

  return (
    <div className="explore-container">
      <div className="filter-bar glass">
        <div className="search-wrap">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search dresses..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filters">
          <div className="filter-group">
            <span>Category</span>
            <select value={activeCategory} onChange={(e) => setActiveCategory(e.target.value)}>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="filter-group">
            <span>Gender</span>
            <select value={activeGender} onChange={(e) => setActiveGender(e.target.value)}>
              {genders.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>

          <div className="filter-group">
            <span>Sort By</span>
            <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A-Z</option>
            </select>
          </div>
        </div>
      </div>

      <div className="results-count">
        Showing {filteredProducts.length} results
      </div>

      <div className="collection-grid">
        <AnimatePresence>
          {filteredProducts.map((product) => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="rich-product-card"
              onClick={() => onProductClick(product)}
            >
              <div className="rich-img-wrap">
                <img src={product.image} alt={product.name} />
                <div className="rich-overlay">
                  <button className="view-btn">View Details</button>
                </div>
                <div className="rich-price">{product.price}</div>
              </div>
              <div className="rich-content">
                <span className="rich-cat">{product.category}</span>
                <h3 className="rich-title">{product.name}</h3>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <style>{`
        .explore-container {
          padding-bottom: 120px;
        }

        .filter-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 2.5rem;
          border-radius: 20px;
          margin-bottom: 4rem;
          gap: 2.5rem;
          flex-wrap: wrap;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          box-shadow: var(--shadow-sm);
        }

        .search-wrap {
          display: flex;
          align-items: center;
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          padding: 0.8rem 1.5rem;
          border-radius: 50px;
          flex: 1;
          min-width: 300px;
          transition: var(--transition-smooth);
        }

        .search-wrap:focus-within {
          border-color: var(--brand-accent);
          box-shadow: 0 0 0 4px rgba(193, 154, 107, 0.1);
        }

        .search-icon { 
          color: var(--brand-accent); 
          margin-right: 12px; 
        }

        .search-wrap input {
          background: transparent;
          border: none;
          color: var(--text-primary);
          width: 100%;
          outline: none;
          font-size: 1rem;
        }

        .filters {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .filter-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .filter-group span {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: var(--text-muted);
          font-weight: 700;
        }

        .filter-group select {
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          color: var(--text-primary);
          font-weight: 500;
          cursor: pointer;
          outline: none;
          padding: 0.8rem 2.5rem 0.8rem 1rem;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23C19A6B' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 1rem center;
          transition: var(--transition-smooth);
        }

        .filter-group select:focus {
          border-color: var(--brand-accent);
        }

        .results-count {
          margin-bottom: 2rem;
          font-size: 1rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .collection-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 3rem;
        }

        .rich-product-card {
          cursor: pointer;
          background: var(--bg-secondary);
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid var(--border-color);
          transition: var(--transition-smooth);
          display: flex;
          flex-direction: column;
        }

        .rich-product-card:hover {
          transform: translateY(-12px);
          box-shadow: var(--shadow-lg);
          border-color: var(--brand-accent);
        }

        .rich-img-wrap {
          position: relative;
          aspect-ratio: 4/5;
          overflow: hidden;
        }

        .rich-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 1.2s cubic-bezier(0.165, 0.84, 0.44, 1);
        }

        .rich-product-card:hover .rich-img-wrap img {
          transform: scale(1.1);
        }

        .rich-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: var(--transition-smooth);
          backdrop-filter: blur(4px);
        }

        .rich-product-card:hover .rich-overlay {
          opacity: 1;
        }

        .view-btn {
          background: white;
          color: black;
          padding: 1rem 2rem;
          border-radius: 50px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-size: 0.8rem;
          transform: translateY(20px);
          transition: var(--transition-smooth);
        }

        .rich-product-card:hover .view-btn {
          transform: translateY(0);
        }

        .rich-price {
          position: absolute;
          top: 20px;
          right: 20px;
          background: var(--brand-accent);
          color: white;
          padding: 8px 18px;
          border-radius: 10px;
          font-weight: 700;
          box-shadow: 0 4px 15px rgba(0,0,0,0.3);
          z-index: 2;
        }

        .rich-content {
          padding: 2.5rem 2rem;
          text-align: center;
          background: var(--bg-secondary);
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .rich-cat {
          font-size: 0.8rem;
          text-transform: uppercase;
          color: var(--brand-accent);
          letter-spacing: 3px;
          font-weight: 700;
          margin-bottom: 0.8rem;
          display: block;
        }

        .rich-title {
          font-family: var(--font-heading);
          font-size: 1.6rem;
          color: var(--text-primary);
          line-height: 1.3;
        }

        @media (max-width: 992px) {
          .filter-bar {
            flex-direction: column;
            gap: 1.5rem;
          }
          .filters {
            width: 100%;
            overflow-x: auto;
            padding-bottom: 5px;
            justify-content: flex-start;
          }
           .collection-grid {
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 1.5rem;
          }
        }

        @media (max-width: 600px) {
          .collection-grid {
            grid-template-columns: 1fr;
          }
          .filter-bar { padding: 1.5rem; }
          .rich-content { padding: 1.5rem; }
          .rich-title { font-size: 1.3rem; }
        }
      `}</style>
    </div>
  );
};

export default ExploreCollection;
