import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MapPin, Phone, Mail, CheckCircle } from 'lucide-react';
import Accordion from './Accordion';

const ContactSection: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormState('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="grid grid-2 contact-grid">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-info"
          >
            <h4 className="contact-tagline">Connect With Us</h4>
            <h2 className="contact-title">Global Concierge</h2>
            <p className="contact-description">
              Our specialist advisors are available to assist you with bespoke requests, sizing guidance, and private viewings at your convenience.
            </p>
            
            <div className="contact-methods">
              <div className="method">
                <MapPin size={24} className="method-icon" />
                <div>
                  <h4>Flagship Boutique</h4>
                  <p>123 Royal Crescent, Mayfair, London</p>
                </div>
              </div>
              <div className="method">
                <Phone size={24} className="method-icon" />
                <div>
                  <h4>Phone Inquiry</h4>
                  <p>+44 20 7946 0000</p>
                </div>
              </div>
              <div className="method">
                <Mail size={24} className="method-icon" />
                <div>
                  <h4>Email Support</h4>
                  <p>concierge@sparkle-royal.com</p>
                </div>
              </div>
            </div>

            <div className="faq-container">
              <h3 className="faq-heading">Frequently Asked Questions</h3>
              <Accordion title="Do you offer international shipping?">
                <p>Yes, we provide complimentary white-glove shipping to over 50 countries via insured express courier. Every piece arrives in our signature royal packaging.</p>
              </Accordion>
              <Accordion title="How can I book a private viewing?">
                <p>Private viewings can be scheduled at any of our flagship boutiques or via a virtual appointment with a master jeweler.</p>
              </Accordion>
              <Accordion title="Are your materials ethically sourced?">
                <p>Every Sparkle diamond is conflict-free and follows the highest standards of the Kimberley Process and responsible sourcing guidelines.</p>
              </Accordion>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-form-card glass"
          >
            <h3 className="form-title">Send an Inquiry</h3>
            <form onSubmit={handleSubmit} className="inquiry-form">
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  required 
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  required 
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea 
                  rows={5} 
                  required 
                  placeholder="How can we assist you today?"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className={`btn-primary full-width ${formState !== 'idle' ? 'loading' : ''}`}
                disabled={formState !== 'idle'}
              >
                {formState === 'submitting' ? 'Processing...' : (
                  <span className="btn-content">
                    Submit Request <Send size={18} />
                  </span>
                )}
              </button>

              <AnimatePresence>
                {formState === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="success-message"
                  >
                    <CheckCircle size={20} />
                    <span>Your inquiry has been sent successfully. Our concierge will contact you shortly.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>

      <style>{`
        .contact-section {
          background-color: var(--bg-primary);
        }

        .contact-grid {
          align-items: flex-start;
          gap: 6rem;
        }

        .contact-tagline {
          color: var(--brand-accent);
          text-transform: uppercase;
          letter-spacing: 3px;
          font-weight: 500;
          font-size: 0.9rem;
          margin-bottom: 1rem;
        }

        .contact-title {
          font-size: 3rem;
          margin-bottom: 1.5rem;
          font-family: var(--font-heading);
        }

        .contact-description {
          font-size: 1.1rem;
          color: var(--text-secondary);
          margin-bottom: 3rem;
        }

        .contact-methods {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .method {
          display: flex;
          gap: 1.5rem;
          align-items: center;
        }

        .method-icon {
          color: var(--brand-accent);
        }

        .method h4 {
          font-family: var(--font-body);
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 0.25rem;
        }

        .method p {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .faq-heading {
          font-family: var(--font-heading);
          margin-bottom: 1.5rem;
          font-size: 1.5rem;
        }

        .contact-form-card {
          padding: 3.5rem;
          border-radius: 12px;
          border: 1px solid var(--border-color);
          box-shadow: var(--shadow-lg);
        }

        .form-title {
          font-size: 1.8rem;
          margin-bottom: 2.5rem;
          text-align: center;
          font-family: var(--font-heading);
        }

        .inquiry-form {
          display: flex;
          flex-direction: column;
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

        .form-group input, .form-group textarea {
          padding: 1rem;
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-primary);
          border-radius: 4px;
          font-family: inherit;
          transition: var(--transition-smooth);
        }

        .form-group input:focus, .form-group textarea:focus {
          outline: none;
          border-color: var(--brand-accent);
          background: var(--bg-primary);
        }

        .btn-content {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
        }

        .btn-primary.loading {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .success-message {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem;
          background: rgba(34, 197, 94, 0.1);
          color: #22c55e;
          border-radius: 4px;
          font-size: 0.9rem;
          margin-top: 1rem;
        }

        @media (max-width: 992px) {
          .contact-grid { gap: 4rem; }
          .contact-form-card { padding: 2rem; }
        }
      `}</style>
    </section>
  );
};

export default ContactSection;
