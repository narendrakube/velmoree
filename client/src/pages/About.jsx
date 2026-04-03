import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

function About() {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.1 });

  return (
    <div className="about-page">
      <div className="about-page__hero">
        <div className="container">
          <div className={`about-page__header reveal ${isVisible ? 'visible' : ''}`} ref={ref}>
            <span className="accent-text">Our Story</span>
            <h1>About Velmoree</h1>
          </div>
        </div>
      </div>

      <section className="about-page__content section">
        <div className="container">
          <div className="about-page__grid">
            <div className="about-page__text">
              <h2>Crafting Chocolate Excellence</h2>
              <p>
                Founded in 2019, Velmoree emerged from a simple belief: that exceptional chocolate begins with exceptional ingredients. We set out to create a supplier that professional chocolatiers, bakers, and culinary artists could trust — one that would never compromise on purity or quality.
              </p>
              <p>
                Our name, inspired by the French word for "more beautiful," reflects our commitment to elevating the craft of chocolate making. Every product we create is a testament to this dedication — from our single-origin cocoa powders to our precisely tempered dark chocolate bars.
              </p>
              <h3>Our Philosophy</h3>
              <p>
                We believe that great chocolate should speak for itself. No artificial flavors, no fillers, no shortcuts. Just carefully sourced cacao, traditional techniques, and an unwavering focus on purity. This philosophy guides every decision we make, from bean selection to packaging design.
              </p>
            </div>

            <div className="about-page__values">
              <div className="about-page__value-card">
                <span className="about-page__value-number">01</span>
                <h4>Purity Above All</h4>
                <p>100% cocoa, zero compromises. Every product meets our exacting standards for purity and flavor.</p>
              </div>
              <div className="about-page__value-card">
                <span className="about-page__value-number">02</span>
                <h4>Ethical Sourcing</h4>
                <p>We partner directly with cacao farmers who share our commitment to sustainable, ethical practices.</p>
              </div>
              <div className="about-page__value-card">
                <span className="about-page__value-number">03</span>
                <h4>Craftsmanship</h4>
                <p>Small batches, meticulous quality control, and techniques refined over years of chocolate making.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-page__manifesto section">
        <div className="container">
          <div className="about-page__manifesto-content">
            <blockquote className="about-page__quote">
              "We don't just sell chocolate ingredients. We craft the foundation upon which culinary masterpieces are built."
            </blockquote>
          </div>
        </div>
      </section>

      <style>{`
        .about-page__hero {
          padding: 12rem 0 5rem;
          background: linear-gradient(180deg, var(--color-surface) 0%, var(--color-primary) 100%);
        }

        .about-page__header {
          text-align: center;
          max-width: 700px;
          margin: 0 auto;
        }

        .about-page__header .accent-text {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-secondary);
        }

        .about-page__header h1 {
          margin: 0.5rem 0;
          color: var(--color-text-light);
        }

        .about-page__content {
          background: var(--color-primary);
        }

        .about-page__grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: start;
        }

        .about-page__text h2 {
          font-family: var(--font-display);
          font-size: 2rem;
          color: var(--color-text-light);
          margin-bottom: 1.5rem;
        }

        .about-page__text h3 {
          font-family: var(--font-display);
          font-size: 1.5rem;
          color: var(--color-secondary);
          margin: 2rem 0 1rem;
        }

        .about-page__text p {
          color: var(--color-text-muted);
          line-height: 1.8;
          margin-bottom: 1.25rem;
        }

        .about-page__values {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .about-page__value-card {
          background: var(--color-surface);
          padding: 2rem;
          border-radius: var(--border-radius-md);
          border: 1px solid rgba(200, 151, 58, 0.1);
          transition: all 0.3s ease;
        }

        .about-page__value-card:hover {
          border-color: rgba(200, 151, 58, 0.3);
          transform: translateX(8px);
        }

        .about-page__value-number {
          font-family: var(--font-display);
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--color-secondary);
          opacity: 0.3;
          display: block;
          line-height: 1;
          margin-bottom: 0.5rem;
        }

        .about-page__value-card h4 {
          font-family: var(--font-display);
          font-size: 1.25rem;
          color: var(--color-text-light);
          margin-bottom: 0.75rem;
        }

        .about-page__value-card p {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          line-height: 1.6;
        }

        .about-page__manifesto {
          background: var(--color-surface);
        }

        .about-page__manifesto-content {
          max-width: 900px;
          margin: 0 auto;
          text-align: center;
        }

        .about-page__quote {
          font-family: var(--font-accent);
          font-size: clamp(1.5rem, 3vw, 2.25rem);
          font-style: italic;
          color: var(--color-text-light);
          line-height: 1.5;
          position: relative;
          padding: 2rem;
        }

        .about-page__quote::before {
          content: '"';
          font-family: var(--font-display);
          font-size: 6rem;
          color: var(--color-secondary);
          opacity: 0.2;
          position: absolute;
          top: -1rem;
          left: 0;
        }

        @media (max-width: 900px) {
          .about-page__grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
      `}</style>
    </div>
  );
}

export default About;
