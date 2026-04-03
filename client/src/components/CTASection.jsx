import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ScrollReveal, fadeInUp } from '../hooks/useFramerScroll';

function CTASection() {
  return (
    <section className="cta-section section">
      <div className="cta-section__background"></div>
      <div className="container">
        <ScrollReveal className="cta-section__content">
          <motion.span
            className="accent-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Let's Create Together
          </motion.span>
          <h2>Ready to Work With Us?</h2>
          <p className="cta-section__subtitle">
            Whether you're a chef, baker, or chocolatier, we're here to partner with your vision.
            Get in touch to discuss wholesale options, custom formulations, or just to say hello.
          </p>
          <motion.div
            className="cta-section__actions"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link to="/contact" className="btn btn-primary">Get in Touch</Link>
            <Link to="/products" className="btn btn-secondary">View Products</Link>
          </motion.div>
        </ScrollReveal>
      </div>

      <style>{`
        .cta-section {
          position: relative;
          overflow: hidden;
        }

        .cta-section__background {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            var(--color-surface) 0%,
            var(--color-primary) 50%,
            var(--color-surface) 100%
          );
        }

        .cta-section__background::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse at center,
            rgba(200, 151, 58, 0.1) 0%,
            transparent 70%
          );
        }

        .cta-section__content {
          position: relative;
          z-index: 1;
          text-align: center;
          max-width: 700px;
          margin: 0 auto;
        }

        .cta-section__content .accent-text {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-secondary);
        }

        .cta-section__content h2 {
          margin: 0.5rem 0 1.5rem;
          color: var(--color-text-light);
        }

        .cta-section__subtitle {
          color: var(--color-text-muted);
          margin-bottom: 2.5rem;
          line-height: 1.8;
        }

        .cta-section__actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .cta-section__actions {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </section>
  );
}

export default CTASection;
