import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ScrollReveal, fadeInUp } from '../hooks/useFramerScroll';

function ProductCard({ product, index = 0 }) {
  const getCategoryIcon = (category) => {
    const icons = {
      'ingredients': '◆',
      'dark-chocolate': '■',
      'beverages': '●',
    };
    return icons[category] || '◆';
  };

  return (
    <ScrollReveal variants={fadeInUp} delay={index * 0.1}>
      <article className="product-card">
        <motion.div
          className="product-card__image-container"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        >
          <div className="product-card__image-placeholder">
            <span className="product-card__icon">{getCategoryIcon(product.category)}</span>
          </div>
          {product.intensity && (
            <span className="product-card__intensity">{product.intensity}%</span>
          )}
        </motion.div>

        <div className="product-card__content">
          <span className="product-card__category">{product.category.replace('-', ' ')}</span>
          <h3 className="product-card__title">{product.name}</h3>
          <p className="product-card__description">{product.description}</p>
          <Link to={`/products`} className="product-card__cta">
            Learn More
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>

        <style>{`
          .product-card {
            background: var(--color-surface);
            border-radius: var(--border-radius-md);
            overflow: hidden;
            border: 1px solid rgba(200, 151, 58, 0.1);
            min-width: 300px;
            flex-shrink: 0;
          }

          .product-card:hover {
            border-color: var(--color-secondary);
            box-shadow: var(--shadow-glow);
          }

          .product-card__image-container {
            position: relative;
            aspect-ratio: 4/3;
            overflow: hidden;
          }

          .product-card__image-placeholder {
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-surface) 100%);
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .product-card__icon {
            font-size: 4rem;
            color: var(--color-secondary);
            opacity: 0.6;
          }

          .product-card__intensity {
            position: absolute;
            top: 1rem;
            right: 1rem;
            background: var(--color-secondary);
            color: var(--color-primary);
            font-family: var(--font-display);
            font-size: 0.9rem;
            font-weight: 700;
            padding: 0.25rem 0.75rem;
            border-radius: var(--border-radius-sm);
          }

          .product-card__content {
            padding: 1.5rem;
          }

          .product-card__category {
            font-family: var(--font-body);
            font-size: 0.75rem;
            letter-spacing: 0.15em;
            text-transform: uppercase;
            color: var(--color-secondary);
          }

          .product-card__title {
            font-family: var(--font-display);
            font-size: 1.5rem;
            font-weight: 600;
            margin: 0.5rem 0;
            color: var(--color-text-light);
          }

          .product-card__description {
            font-size: 0.9rem;
            color: var(--color-text-muted);
            line-height: 1.6;
            margin-bottom: 1.25rem;
          }

          .product-card__cta {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            font-family: var(--font-body);
            font-size: 0.85rem;
            font-weight: 500;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            color: var(--color-secondary);
            transition: gap 0.3s ease;
          }

          .product-card__cta:hover {
            gap: 0.75rem;
          }

          .product-card__cta svg {
            transition: transform 0.3s ease;
          }

          .product-card__cta:hover svg {
            transform: translateX(4px);
          }
        `}</style>
      </article>
    </ScrollReveal>
  );
}

export default ProductCard;
