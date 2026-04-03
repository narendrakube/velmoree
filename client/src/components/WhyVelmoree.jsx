import React from 'react';
import { ScrollReveal, fadeInUp, StaggerContainer } from '../hooks/useFramerScroll';

const features = [
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="24" cy="24" r="20"/>
        <path d="M24 14v10l6 6"/>
        <circle cx="24" cy="24" r="4"/>
      </svg>
    ),
    title: '100% Pure Ingredients',
    description: 'No fillers, no additives. Just pure cocoa essence in its most authentic form.'
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M24 4L4 14v16c0 10 8.5 18.5 20 22 11.5-3.5 20-12 20-22V14L24 4z"/>
        <path d="M14 24l6 6 14-14"/>
      </svg>
    ),
    title: 'Ethically Sourced Cacao',
    description: 'We partner directly with farmers who share our commitment to sustainable practices.'
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M24 4v8M24 36v8M4 24h8M36 24h8"/>
        <path d="M12 12l5 5M31 31l5 5M12 36l5-5M31 17l5-5"/>
        <circle cx="24" cy="24" r="10"/>
      </svg>
    ),
    title: 'Chef & Industry Grade',
    description: 'Trusted by professional chocolatiers and culinary experts worldwide.'
  }
];

function WhyVelmoree() {
  return (
    <section className="why-velmoree section">
      <div className="container">
        <ScrollReveal className="why-velmoree__header">
          <span className="accent-text">Why Choose Us</span>
          <h2>The Velmoree Difference</h2>
        </ScrollReveal>

        <StaggerContainer className="why-velmoree__grid">
          {features.map((feature, index) => (
            <div key={index} className="why-velmoree__card">
              <div className="why-velmoree__icon">
                {feature.icon}
              </div>
              <h3 className="why-velmoree__title">{feature.title}</h3>
              <p className="why-velmoree__description">{feature.description}</p>
            </div>
          ))}
        </StaggerContainer>
      </div>

      <style>{`
        .why-velmoree {
          background: var(--color-surface);
        }

        .why-velmoree__header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .why-velmoree__header .accent-text {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-secondary);
        }

        .why-velmoree__header h2 {
          margin: 0.5rem 0;
          color: var(--color-text-light);
        }

        .why-velmoree__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 3rem;
        }

        .why-velmoree__card {
          text-align: center;
          padding: 2.5rem 1.5rem;
          background: var(--color-primary);
          border-radius: var(--border-radius-md);
          border: 1px solid rgba(200, 151, 58, 0.1);
          transition: all 0.4s ease;
        }

        .why-velmoree__card:hover {
          border-color: var(--color-secondary);
          transform: translateY(-4px);
        }

        .why-velmoree__icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 80px;
          height: 80px;
          margin-bottom: 1.5rem;
          color: var(--color-secondary);
          border: 1px solid rgba(200, 151, 58, 0.3);
          border-radius: 50%;
          transition: all 0.3s ease;
        }

        .why-velmoree__card:hover .why-velmoree__icon {
          background: rgba(200, 151, 58, 0.1);
          border-color: var(--color-secondary);
        }

        .why-velmoree__title {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--color-text-light);
          margin-bottom: 1rem;
        }

        .why-velmoree__description {
          font-size: 0.95rem;
          color: var(--color-text-muted);
          line-height: 1.7;
        }

        @media (max-width: 900px) {
          .why-velmoree__grid {
            grid-template-columns: 1fr;
            gap: 2rem;
            max-width: 500px;
            margin: 0 auto;
          }
        }
      `}</style>
    </section>
  );
}

export default WhyVelmoree;
