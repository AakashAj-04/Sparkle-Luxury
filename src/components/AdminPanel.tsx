import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Package, CheckCircle, AlertCircle } from 'lucide-react';
import ImageUpload from './ImageUpload';
import type { Product } from '../types';

interface AdminPanelProps {
  products: Product[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onDeleteProduct: (id: number) => void;
}

const CATEGORIES = ['Gowns', 'Cocktail', 'Business', 'Blazers', 'Suits', 'Slip', 'Formal'];
const GENDERS = ['Women', 'Boys', 'Men'];

const AdminPanel: React.FC<AdminPanelProps> = ({ products, onAddProduct, onDeleteProduct }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Gowns',
    gender: 'Women',
    image: ''
  });

  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.image) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    onAddProduct({
      ...formData,
      price: formData.price.startsWith('$') ? formData.price : `$${formData.price}`
    });

    setFormData({
      name: '',
      price: '',
      category: 'Gowns',
      gender: 'Women',
      image: ''
    });

    setStatus('success');
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <div className="admin-panel-container container">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="admin-header"
      >
        <h1 className="section-title">Product Management</h1>
        <p className="section-subtitle">Add new exquisite pieces to the Couture Elegance collection.</p>
      </motion.div>

      <div className="admin-grid">
        {/* Add Product Form */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="admin-card glass"
        >
          <div className="card-header">
            <Plus size={20} className="icon-accent" />
            <h2>Add New Product</h2>
          </div>

          <form onSubmit={handleSubmit} className="admin-form">
            <div className="form-row">
              <div className="form-group">
                <label>Product Name</label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g., Midnight Silk Gown"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Price</label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g., 850"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category</label>
                <select 
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Gender</label>
                <select 
                  value={formData.gender}
                  onChange={(e) => setFormData({...formData, gender: e.target.value})}
                >
                  {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
            </div>

            <ImageUpload 
              currentImage={formData.image}
              onImageSelect={(img) => setFormData({...formData, image: img})}
              onClear={() => setFormData({...formData, image: ''})}
            />

            <button type="submit" className="btn-primary full-width">
              <Plus size={18} style={{ marginRight: '8px' }} />
              Publish Product
            </button>

            <AnimatePresence>
              {status === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="status-msg success"
                >
                  <CheckCircle size={18} />
                  <span>Product published successfully!</span>
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="status-msg error"
                >
                  <AlertCircle size={18} />
                  <span>Please upload a product image.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>

        {/* Product List */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="admin-card glass"
        >
          <div className="card-header">
            <Package size={20} className="icon-accent" />
            <h2>Existing Catalog</h2>
          </div>

          <div className="admin-product-list">
            {products.length === 0 ? (
              <div className="empty-state">
                <Package size={40} opacity={0.3} />
                <p>No custom products added yet.</p>
              </div>
            ) : (
              products.map((product) => (
                <div key={product.id} className="admin-product-item">
                  <div className="item-thumb">
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="item-details">
                    <h3>{product.name}</h3>
                    <span>{product.category} • {product.price}</span>
                  </div>
                  <button 
                    className="delete-btn" 
                    onClick={() => onDeleteProduct(product.id)}
                    aria-label="Delete product"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>

      <style>{`
        .admin-panel-container {
          padding-top: 140px;
          padding-bottom: 80px;
        }

        .admin-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-subtitle {
          color: var(--text-secondary);
          font-size: 1.1rem;
          margin-top: 1rem;
        }

        .admin-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 3rem;
          align-items: flex-start;
        }

        .admin-card {
          padding: 2.5rem;
          border-radius: 16px;
          border: 1px solid var(--border-color);
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2.5rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 1.5rem;
        }

        .card-header h2 {
          font-family: var(--font-heading);
          font-size: 1.5rem;
        }

        .icon-accent {
          color: var(--brand-accent);
        }

        .admin-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group label {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .form-group input, .form-group select {
          padding: 0.8rem 1rem;
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-primary);
          border-radius: 8px;
          font-family: inherit;
        }

        .form-group input:focus, .form-group select:focus {
          outline: none;
          border-color: var(--brand-accent);
        }

        .status-msg {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem;
          border-radius: 8px;
          font-size: 0.9rem;
        }

        .status-msg.success {
          background: rgba(34, 197, 94, 0.1);
          color: #22c55e;
        }

        .status-msg.error {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
        }

        .admin-product-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-height: 600px;
          overflow-y: auto;
          padding-right: 10px;
        }

        .admin-product-item {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1rem;
          background: var(--bg-secondary);
          border-radius: 12px;
          border: 1px solid var(--border-color);
          transition: var(--transition-smooth);
        }

        .admin-product-item:hover {
          border-color: var(--brand-accent);
        }

        .item-thumb {
          width: 60px;
          height: 60px;
          border-radius: 8px;
          overflow: hidden;
          flex-shrink: 0;
        }

        .item-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .item-details {
          flex-grow: 1;
        }

        .item-details h3 {
          font-size: 0.95rem;
          margin-bottom: 0.25rem;
        }

        .item-details span {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .delete-btn {
          color: var(--text-secondary);
          padding: 0.5rem;
          border-radius: 8px;
          transition: var(--transition-smooth);
        }

        .delete-btn:hover {
          color: #ef4444;
          background: rgba(239, 68, 68, 0.1);
        }

        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
          color: var(--text-secondary);
        }

        @media (max-width: 1024px) {
          .admin-grid { grid-template-columns: 1fr; gap: 2rem; }
          .admin-panel-container { padding-top: 100px; }
        }

        @media (max-width: 600px) {
          .admin-card { padding: 1.5rem; }
          .form-row { grid-template-columns: 1fr; gap: 1rem; }
          .card-header h2 { font-size: 1.2rem; }
        }
      `}</style>
    </div>
  );
};

export default AdminPanel;
