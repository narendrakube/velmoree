import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import ChocolateCanvas from './ChocolateCanvas';

function Hero() {
  const { scrollY } = useScroll();
  const canvasOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const contentY = useTransform(scrollY, [0, 500], [0, 150]);
  const contentOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="hero">
      <motion.div className="hero__canvas-container" style={{ opacity: canvasOpacity }}>
        <ChocolateCanvas />
      </motion.div>

      <div className="hero__gradient"></div>

      <motion.div
        className="hero__content"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.p
          className="hero__tagline accent-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Premium Chocolate Since 2019
        </motion.p>
        <motion.h1
          className="hero__title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <span className="hero__title-line">Born from Bean.</span>
          <span className="hero__title-line hero__title-line--accent">Crafted for Excellence.</span>
        </motion.h1>
        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          Premium Chocolate Ingredients & Confections
        </motion.p>

        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          <Link to="/products" className="btn btn-primary">Explore Products</Link>
          <Link to="/about" className="btn btn-secondary">Our Story</Link>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <div className="hero__scroll-line"></div>
        <span className="hero__scroll-text">Scroll</span>
      </motion.div>

      <style>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .hero__canvas-container {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .hero__canvas-container .chocolate-canvas {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .hero__canvas-container .canvas-loader {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: var(--color-background);
          color: var(--color-text);
          gap: 1rem;
        }

        .hero__canvas-container .canvas-loader__text {
          font-family: var(--font-body);
          font-size: 1rem;
          color: var(--color-secondary);
        }

        .hero__canvas-container .canvas-loader__bar {
          width: 200px;
          height: 2px;
          background: rgba(201, 168, 76, 0.2);
          border-radius: 1px;
          overflow: hidden;
        }

        .hero__canvas-container .canvas-loader__progress {
          height: 100%;
          background: var(--color-secondary);
          transition: width 0.3s ease;
        }

        .canvas-error {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-text-light);
        }

        .canvas-error__text {
          font-family: var(--font-body);
          font-size: 1.2rem;
          color: var(--color-text-muted);
        }

        .hero__gradient {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at center top, rgba(46, 21, 3, 0.8) 0%, rgba(26, 10, 0, 1) 70%);
          z-index: 1;
          pointer-events: none;
        }

        .hero__content {
          position: relative;
          z-index: 2;
          text-align: center;
          max-width: 900px;
          padding: 2rem;
        }

        .hero__tagline {
          font-family: var(--font-accent);
          font-size: clamp(1rem, 2vw, 1.25rem);
          color: var(--color-secondary);
          margin-bottom: 1.5rem;
        }

        .hero__title {
          font-family: var(--font-display);
          font-size: clamp(2.5rem, 7vw, 5rem);
          font-weight: 700;
          line-height: 1.1;
          margin-bottom: 1.5rem;
        }

        .hero__title-line {
          display: block;
        }

        .hero__title-line--accent {
          color: var(--color-secondary);
        }

        .hero__subtitle {
          font-family: var(--font-body);
          font-size: clamp(1rem, 2vw, 1.25rem);
          color: var(--color-text-muted);
          margin-bottom: 3rem;
        }

        .hero__cta {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .hero__scroll-indicator {
          position: absolute;
          bottom: 3rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          z-index: 2;
        }

        .hero__scroll-line {
          width: 1px;
          height: 60px;
          background: linear-gradient(to bottom, var(--color-secondary), transparent);
          animation: scrollIndicator 2s ease-in-out infinite;
        }

        .hero__scroll-text {
          font-family: var(--font-body);
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--color-text-muted);
        }

        @keyframes scrollIndicator {
          0%, 100% { transform: scaleY(1); opacity: 1; }
          50% { transform: scaleY(0.6); opacity: 0.5; }
        }

        @media (max-width: 768px) {
          .hero__cta {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </section>
  );
}

export default Hero;
