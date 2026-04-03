import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';
import { ScrollReveal, fadeInUp, StaggerContainer } from '../hooks/useFramerScroll';

function ProductShowcase() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('/api/products');
        const featured = response.data.filter(p => p.featured);
        setProducts(featured);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section className="product-showcase section">
        <div className="container">
          <div className="loading">
            <div className="loading-spinner"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="product-showcase section">
      <div className="container">
        <ScrollReveal className="product-showcase__header">
          <span className="accent-text">Our Collection</span>
          <h2>Signature Products</h2>
          <p className="product-showcase__subtitle">
            From pure cocoa ingredients to decadent confections, each product embodies our commitment to exceptional chocolate.
          </p>
        </ScrollReveal>

        <StaggerContainer className="product-showcase__grid">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </StaggerContainer>
      </div>

      <style>{`
        .product-showcase {
          background: var(--color-primary);
        }

        .product-showcase__header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .product-showcase__header .accent-text {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-secondary);
        }

        .product-showcase__header h2 {
          margin: 0.5rem 0 1rem;
          color: var(--color-text-light);
        }

        .product-showcase__subtitle {
          max-width: 600px;
          margin: 0 auto;
          color: var(--color-text-muted);
        }

        .product-showcase__grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        @media (max-width: 768px) {
          .product-showcase__grid {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            gap: 1.5rem;
            padding-bottom: 1rem;
            -webkit-overflow-scrolling: touch;
          }

          .product-showcase__grid > * {
            min-width: 85vw;
            scroll-snap-align: start;
          }
        }
      `}</style>
    </section>
  );
}

export default ProductShowcase;
