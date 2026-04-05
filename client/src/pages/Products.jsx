import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isVisible, setIsVisible] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    // Make header visible immediately on mount for better UX
    setIsVisible(true);
  }, []);

  // Scroll animation for content section
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(headerRef.current);
        }
      },
      { threshold: 0.1 }
    );

    if (headerRef.current) {
      observer.observe(headerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('/api/products');
        setProducts(response.data);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'dark-chocolate', label: 'Dark Chocolates' },
    { id: 'ingredients', label: 'Ingredients' },
  ];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const getCategoryIcon = (category) => {
    const icons = {
      'ingredients': '◆',
      'dark-chocolate': '■',
    };
    return icons[category] || '◆';
  };

  if (loading) {
    return (
      <div className="products-page">
        <div className="products-page__hero">
          <div className="container">
            <div className="loading">
              <div className="loading-spinner"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="products-page__hero">
        <div className="container">
          <div className={`products-page__header reveal ${isVisible ? 'visible' : ''}`} ref={headerRef}>
            <span className="accent-text">Our Collection</span>
            <h1>Products</h1>
            <p className="products-page__description">
              From pure cocoa ingredients to exquisite dark chocolate bars, each product embodies our commitment to exceptional quality.
            </p>
          </div>
        </div>
      </div>

      <section className="products-page__content section">
        <div className="container">
          <div className="products-page__filters">
            {categories.map(({ id, label }) => (
              <button
                key={id}
                className={`products-page__filter ${selectedCategory === id ? 'products-page__filter--active' : ''}`}
                onClick={() => setSelectedCategory(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="products-page__grid">
            {filteredProducts.map((product, index) => (
              <article
                key={product.id}
                className="product-item reveal visible"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="product-item__image">
                  <div className="product-item__placeholder">
                    <span className="product-item__icon">{getCategoryIcon(product.category)}</span>
                  </div>
                  {product.price && (
                    <span className="product-item__badge">${product.price.toFixed(2)}</span>
                  )}
                </div>

                <div className="product-item__content">
                  <span className="product-item__category">{product.category.replace('-', ' ')}</span>
                  <h3 className="product-item__name">{product.name}</h3>
                  <p className="product-item__description">{product.description}</p>
                  {product.category && (
                    <div className="product-item__category-tag">
                      <span className="product-item__tag">{product.category}</span>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .products-page__hero {
          padding: 12rem 0 5rem;
          background: linear-gradient(180deg, var(--color-surface) 0%, var(--color-primary) 100%);
        }

        .products-page__header {
          text-align: center;
          max-width: 700px;
          margin: 0 auto;
        }

        .products-page__header .accent-text {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-secondary);
        }

        .products-page__header h1 {
          margin: 0.5rem 0 1rem;
          color: var(--color-text-light);
        }

        .products-page__description {
          color: var(--color-text-muted);
          line-height: 1.7;
        }

        .products-page__filters {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 4rem;
          flex-wrap: wrap;
        }

        .products-page__filter {
          padding: 0.75rem 1.5rem;
          font-family: var(--font-body);
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--color-text-muted);
          background: transparent;
          border: 1px solid rgba(200, 151, 58, 0.2);
          border-radius: var(--border-radius-sm);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .products-page__filter:hover {
          border-color: var(--color-secondary);
          color: var(--color-text-light);
        }

        .products-page__filter--active {
          background: var(--color-secondary);
          border-color: var(--color-secondary);
          color: var(--color-primary);
        }

        .products-page__grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2rem;
        }

        .product-item {
          background: var(--color-surface);
          border-radius: var(--border-radius-md);
          overflow: hidden;
          border: 1px solid rgba(200, 151, 58, 0.1);
          transition: all 0.4s ease;
          display: flex;
          flex-direction: column;
        }

        .product-item:hover {
          border-color: var(--color-secondary);
          transform: translateY(-4px);
          box-shadow: var(--shadow-glow);
        }

        .product-item__image {
          position: relative;
          aspect-ratio: 16/10;
        }

        .product-item__placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-surface) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .product-item__icon {
          font-size: 3rem;
          color: var(--color-secondary);
          opacity: 0.5;
        }

        .product-item__badge {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: var(--color-secondary);
          color: var(--color-primary);
          font-family: var(--font-display);
          font-size: 0.85rem;
          font-weight: 700;
          padding: 0.25rem 0.75rem;
          border-radius: var(--border-radius-sm);
        }

        .product-item__content {
          padding: 1.5rem;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .product-item__category {
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--color-secondary);
        }

        .product-item__name {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--color-text-light);
          margin: 0.5rem 0;
        }

        .product-item__description {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          line-height: 1.6;
          flex: 1;
        }

        .product-item__tags {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(200, 151, 58, 0.1);
        }

        .product-item__tag {
          font-size: 0.75rem;
          color: var(--color-text-muted);
          background: rgba(200, 151, 58, 0.1);
          padding: 0.25rem 0.75rem;
          border-radius: var(--border-radius-sm);
        }

        @media (max-width: 768px) {
          .products-page__grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default Products;
