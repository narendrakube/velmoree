import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const testimonials = [
  {
    quote: "Velmoree's chocolate mass has transformed our praline recipes. The depth of flavor is unmatched by any supplier we've worked with.",
    author: "Marcus Chen",
    role: "Executive Chocolatier",
    company: "Noir Patisserie, San Francisco"
  },
  {
    quote: "Finally, a supplier who understands that professional kitchens need ingredient-grade chocolate, not confectionery-grade. Velmoree delivers consistency every single time.",
    author: "Isabella Romano",
    role: "Head Chef",
    company: "Café Cacao, New York"
  },
  {
    quote: "The 90% dark chocolate is exceptional. Clean, intense, with remarkable complexity. Our customers can't get enough of it.",
    author: "Thomas Bergström",
    role: "Owner",
    company: "Bergström Choklad, Stockholm"
  }
];

function Testimonials() {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.2 });

  return (
    <section className="testimonials section" ref={ref}>
      <div className="container">
        <div className={`testimonials__header reveal ${isVisible ? 'visible' : ''}`}>
          <span className="accent-text">What Our Partners Say</span>
          <h2>Trusted by Professionals</h2>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((testimonial, index) => (
            <blockquote
              key={index}
              className={`testimonials__card reveal ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="testimonials__quote-mark">"</div>
              <p className="testimonials__quote">{testimonial.quote}</p>
              <footer className="testimonials__author">
                <span className="testimonials__name">{testimonial.author}</span>
                <span className="testimonials__role">{testimonial.role}</span>
                <span className="testimonials__company">{testimonial.company}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>

      <style>{`
        .testimonials {
          background: var(--color-primary);
        }

        .testimonials__header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .testimonials__header .accent-text {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-secondary);
        }

        .testimonials__header h2 {
          margin: 0.5rem 0;
          color: var(--color-text-light);
        }

        .testimonials__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .testimonials__card {
          background: var(--color-surface);
          border-radius: var(--border-radius-md);
          padding: 2rem;
          border: 1px solid rgba(200, 151, 58, 0.1);
          transition: all 0.4s ease;
          position: relative;
        }

        .testimonials__card:hover {
          border-color: rgba(200, 151, 58, 0.3);
          transform: translateY(-4px);
        }

        .testimonials__quote-mark {
          font-family: var(--font-display);
          font-size: 4rem;
          line-height: 1;
          color: var(--color-secondary);
          opacity: 0.3;
          position: absolute;
          top: 1rem;
          left: 1.5rem;
        }

        .testimonials__quote {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-text-light);
          line-height: 1.7;
          margin-bottom: 1.5rem;
          position: relative;
          z-index: 1;
        }

        .testimonials__author {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          border-top: 1px solid rgba(200, 151, 58, 0.2);
          padding-top: 1rem;
        }

        .testimonials__name {
          font-family: var(--font-display);
          font-weight: 600;
          color: var(--color-secondary);
        }

        .testimonials__role {
          font-size: 0.85rem;
          color: var(--color-text-muted);
        }

        .testimonials__company {
          font-size: 0.8rem;
          color: var(--color-text-muted);
          opacity: 0.7;
        }

        @media (max-width: 1000px) {
          .testimonials__grid {
            grid-template-columns: 1fr;
            max-width: 600px;
            margin: 0 auto;
          }
        }
      `}</style>
    </section>
  );
}

export default Testimonials;
