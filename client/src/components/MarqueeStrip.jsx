import React from 'react';

function MarqueeStrip() {
  const text = "PURE COCOA · SMALL BATCH · ARTISAN GRADE · VELMOREE · SINGLE ORIGIN · CRAFTED WITH CARE · ";

  return (
    <section className="marquee-strip">
      <div className="marquee-strip__track">
        <div className="marquee-strip__content">
          {[...Array(2)].map((_, i) => (
            <span key={i} className="marquee-strip__text">
              {text}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        .marquee-strip {
          background: var(--color-primary);
          border-top: 1px solid rgba(200, 151, 58, 0.2);
          border-bottom: 1px solid rgba(200, 151, 58, 0.2);
          padding: 1.25rem 0;
          overflow: hidden;
        }

        .marquee-strip__track {
          display: flex;
          width: 100%;
        }

        .marquee-strip__content {
          display: flex;
          white-space: nowrap;
          animation: marquee 30s linear infinite;
        }

        .marquee-strip__text {
          font-family: var(--font-display);
          font-size: 0.9rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--color-secondary);
          padding-right: 0;
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}

export default MarqueeStrip;
