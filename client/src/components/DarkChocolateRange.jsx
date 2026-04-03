import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

function DarkChocolateRange() {
  const [darkChocolates, setDarkChocolates] = useState([]);
  const [selectedIntensity, setSelectedIntensity] = useState(null);
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.2 });

  useEffect(() => {
    const fetchDarkChocolates = async () => {
      try {
        const response = await axios.get('/api/products');
        const dark = response.data.filter(p => p.category === 'dark-chocolate');
        setDarkChocolates(dark);
        if (dark.length > 0) {
          setSelectedIntensity(dark[0]);
        }
      } catch (error) {
        console.error('Failed to fetch dark chocolates:', error);
      }
    };

    fetchDarkChocolates();
  }, []);

  const intensityBars = [70, 80, 85, 90];

  return (
    <section className="dark-range section" ref={ref}>
      <div className="container">
        <div className={`dark-range__header reveal ${isVisible ? 'visible' : ''}`}>
          <span className="accent-text">The Spectrum of Intensity</span>
          <h2>Dark Chocolate Range</h2>
          <p className="dark-range__subtitle">
            From subtly bold to purely intense, our dark chocolate collection spans the full spectrum of cocoa expression.
          </p>
        </div>

        <div className={`dark-range__spectrum reveal ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '150ms' }}>
          {intensityBars.map((intensity, index) => {
            const chocolate = darkChocolates.find(c => c.intensity === intensity);
            const isSelected = selectedIntensity?.intensity === intensity;
            const opacity = isSelected ? 1 : 0.5;

            return (
              <button
                key={intensity}
                className={`dark-range__bar ${isSelected ? 'dark-range__bar--selected' : ''}`}
                onClick={() => chocolate && setSelectedIntensity(chocolate)}
                style={{
                  '--bar-intensity': intensity,
                  '--bar-color': `rgba(200, 151, 58, ${0.3 + (intensity - 70) * 0.025})`
                }}
              >
                <span className="dark-range__percentage">{intensity}%</span>
              </button>
            );
          })}
        </div>

        {selectedIntensity && (
          <div className={`dark-range__detail reveal ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '300ms' }}>
            <div className="dark-range__detail-content">
              <span className="dark-range__detail-intensity">{selectedIntensity.intensity}%</span>
              <h3 className="dark-range__detail-title">{selectedIntensity.name}</h3>
              <p className="dark-range__detail-description">{selectedIntensity.longDescription}</p>
            </div>
            <div className="dark-range__detail-visual">
              <div
                className="dark-range__color-block"
                style={{
                  '--intensity': selectedIntensity.intensity
                }}
              ></div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .dark-range {
          background: linear-gradient(180deg, var(--color-primary) 0%, var(--color-surface) 100%);
        }

        .dark-range__header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .dark-range__header .accent-text {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-secondary);
        }

        .dark-range__header h2 {
          margin: 0.5rem 0 1rem;
          color: var(--color-text-light);
        }

        .dark-range__subtitle {
          max-width: 600px;
          margin: 0 auto;
          color: var(--color-text-muted);
        }

        .dark-range__spectrum {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
        }

        .dark-range__bar {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          padding: 1rem 2rem;
          background: var(--color-surface);
          border: 2px solid transparent;
          border-radius: var(--border-radius-md);
          cursor: pointer;
          transition: all 0.3s ease;
          min-width: 120px;
        }

        .dark-range__bar:hover {
          border-color: var(--color-secondary);
          transform: translateY(-4px);
        }

        .dark-range__bar--selected {
          border-color: var(--color-secondary);
          background: rgba(200, 151, 58, 0.1);
        }

        .dark-range__percentage {
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 700;
          color: var(--color-secondary);
        }

        .dark-range__detail {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          background: var(--color-surface);
          border-radius: var(--border-radius-lg);
          padding: 3rem;
          border: 1px solid rgba(200, 151, 58, 0.2);
        }

        .dark-range__detail-intensity {
          font-family: var(--font-display);
          font-size: 4rem;
          font-weight: 700;
          color: var(--color-secondary);
          line-height: 1;
        }

        .dark-range__detail-title {
          font-family: var(--font-display);
          font-size: 1.75rem;
          color: var(--color-text-light);
          margin: 0.5rem 0 1rem;
        }

        .dark-range__detail-description {
          color: var(--color-text-muted);
          line-height: 1.8;
        }

        .dark-range__detail-visual {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .dark-range__color-block {
          width: 200px;
          height: 200px;
          background: linear-gradient(
            135deg,
            hsl(25, ${20 + (90 - 70) * 0.5}%, ${15 + (90 - 70) * 0.3}%) 0%,
            hsl(20, 60%, ${10 + (90 - 70) * 0.3}%) 100%
          );
          border-radius: var(--border-radius-lg);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
        }

        @media (max-width: 900px) {
          .dark-range__detail {
            grid-template-columns: 1fr;
            gap: 2rem;
            padding: 2rem;
          }

          .dark-range__detail-visual {
            order: -1;
          }

          .dark-range__color-block {
            width: 150px;
            height: 150px;
          }
        }
      `}</style>
    </section>
  );
}

export default DarkChocolateRange;
