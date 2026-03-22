import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import type { Product } from '../types';

interface ProductCarouselProps {
  products: Product[];
  onProductClick: (product: Product) => void;
}

const ProductCarousel: React.FC<ProductCarouselProps> = ({ products, onProductClick }) => {
  return (
    <section id="products" className="product-carousel-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 className="section-title">Enchanted Collection</h2>
        </motion.div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1.2}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
            1280: {
              slidesPerView: 4,
              spaceBetween: 30,
            },
          }}
          className="product-swiper"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <motion.div 
                className="product-card"
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="product-image-container">
                  <img src={product.image} alt={product.name} className="product-image" />
                  <div className="product-actions">
                    <button 
                      className="action-btn" 
                      aria-label="View details"
                      onClick={() => onProductClick(product)}
                    >
                      <Eye size={20} />
                    </button>
                  </div>
                  <div className="price-tag">{product.price}</div>
                </div>
                <div className="product-info">
                  <span className="product-cat">{product.category}</span>
                  <h3 className="product-name">{product.name}</h3>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style>{`
        .product-carousel-section {
          background-color: var(--bg-primary);
        }

        .product-swiper {
          padding-bottom: 50px !important;
        }

        .product-card {
          background: var(--bg-secondary);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border-color);
        }

        .product-image-container {
          position: relative;
          height: 350px;
          overflow: hidden;
        }

        .product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .product-card:hover .product-image {
          transform: scale(1.05);
        }

        .product-actions {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%) translateY(100%);
          display: flex;
          gap: 1rem;
          transition: var(--transition-smooth);
          opacity: 0;
        }

        .product-card:hover .product-actions {
          transform: translateX(-50%) translateY(0);
          opacity: 1;
        }

        .action-btn {
          background: var(--bg-primary);
          color: var(--text-primary);
          width: 45px;
          height: 45px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-md);
          border: 1px solid var(--border-color);
        }

        .action-btn:hover {
          background: var(--brand-accent);
          color: white;
          border-color: var(--brand-accent);
        }

        .price-tag {
          position: absolute;
          top: 20px;
          right: 20px;
          background: var(--brand-primary);
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 4px;
          font-weight: 600;
          font-size: 0.9rem;
          box-shadow: var(--shadow-md);
        }

        .product-info {
          padding: 1.5rem;
          text-align: center;
        }

        .product-cat {
          color: var(--brand-accent);
          text-transform: uppercase;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 1.5px;
          margin-bottom: 0.5rem;
          display: block;
        }

        .product-name {
          font-size: 1.2rem;
          color: var(--text-primary);
          font-family: var(--font-heading);
        }

        /* Swiper Navigation Customization */
        .swiper-button-next, .swiper-button-prev {
          color: var(--brand-accent) !important;
          background: var(--bg-primary);
          width: 50px !important;
          height: 50px !important;
          border-radius: 50%;
          box-shadow: var(--shadow-md);
          border: 1px solid var(--border-color);
        }

        .swiper-button-next:after, .swiper-button-prev:after {
          font-size: 1.2rem !important;
          font-weight: bold;
        }

        .swiper-pagination-bullet-active {
          background: var(--brand-accent) !important;
        }
      `}</style>
    </section>
  );
};

export default ProductCarousel;
