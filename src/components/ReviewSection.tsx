import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    name: "Alexandra Wright",
    role: "Fashion Editor",
    text: "The emerald gown I purchased is simply breathtaking. The craftsmanship and attention to detail surpassed my expectations. A true masterpiece.",
    rating: 5
  },
  {
    id: 2,
    name: "James Sterling",
    role: "Groomed Guest",
    text: "Exquisite quality and impeccable service. The blazer dress for my wife was perfect. Sparkle has redefined luxury for us.",
    rating: 5
  },
  {
    id: 3,
    name: "Elena Ross",
    role: "Verified Buyer",
    text: "Finding a dress that feels both modern and timeless is rare. This cocktail dress is precisely that. It's my go-to for every gala.",
    rating: 5
  }
];

const ReviewSection: React.FC = () => {
  return (
    <section className="reviews-section bg-accent">
      <div className="container">
        <div className="section-header center">
          <h2 className="section-title">Client Experiences</h2>
          <div className="title-underline"></div>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((review, index) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="review-card glass"
            >
              <div className="quote-icon">
                <Quote size={30} fill="var(--brand-accent)" stroke="none" opacity={0.2} />
              </div>
              
              <div className="stars">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="var(--brand-accent)" stroke="var(--brand-accent)" />
                ))}
              </div>

              <p className="review-text">"{review.text}"</p>

              <div className="review-author">
                <div className="author-info">
                  <h4 className="author-name">{review.name}</h4>
                  <span className="author-role">{review.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .reviews-section {
          padding: 100px 0;
          background-color: var(--bg-secondary);
          position: relative;
          overflow: hidden;
        }

        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 4rem;
        }

        .review-card {
          padding: 3rem;
          background: var(--glass-bg);
          border-radius: 20px;
          border: 1px solid var(--glass-border);
          position: relative;
          transition: var(--transition-smooth);
        }

        .review-card:hover {
          transform: translateY(-10px);
          box-shadow: var(--shadow-lg);
        }

        .quote-icon {
          margin-bottom: 1.5rem;
        }

        .stars {
          display: flex;
          gap: 4px;
          margin-bottom: 1.5rem;
        }

        .review-text {
          font-size: 1.1rem;
          line-height: 1.8;
          font-style: italic;
          color: var(--text-primary);
          margin-bottom: 2rem;
          opacity: 0.9;
        }

        .author-name {
          font-family: var(--font-heading);
          font-size: 1.2rem;
          color: var(--text-primary);
        }

        .author-role {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--brand-accent);
          font-weight: 600;
        }

        @media (max-width: 992px) {
          .reviews-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 600px) {
          .reviews-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default ReviewSection;
