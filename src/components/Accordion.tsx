import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="accordion-item">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="accordion-header"
        aria-expanded={isOpen}
      >
        <span className="accordion-title">{title}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="accordion-icon"
        >
          <ChevronDown size={20} />
        </motion.div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="accordion-content-wrapper"
          >
            <div className="accordion-content">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .accordion-item {
          border-bottom: 1px solid var(--border-color);
        }

        .accordion-header {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.25rem 0;
          color: var(--text-primary);
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 600;
          text-align: left;
        }

        .accordion-header:hover {
          color: var(--brand-accent);
        }

        .accordion-icon {
          color: var(--brand-accent);
          display: flex;
          align-items: center;
        }

        .accordion-content-wrapper {
          overflow: hidden;
        }

        .accordion-content {
          padding-bottom: 1.5rem;
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.7;
        }

        .accordion-content strong {
          color: var(--text-primary);
        }
      `}</style>
    </div>
  );
};

export default Accordion;
