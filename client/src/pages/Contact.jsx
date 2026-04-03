import React, { useState } from 'react';
import axios from 'axios';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.1 });

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await axios.post('/api/contact', formData);
      setSubmitStatus({ type: 'success', message: 'Thank you for reaching out. We will be in touch soon.' });
      setFormData({ name: '', email: '', company: '', message: '' });
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: error.response?.data?.error || 'Something went wrong. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-page__hero">
        <div className="container">
          <div className={`contact-page__header reveal ${isVisible ? 'visible' : ''}`} ref={ref}>
            <span className="accent-text">Get in Touch</span>
            <h1>Contact Us</h1>
            <p className="contact-page__description">
              Whether you're interested in our products, partnership opportunities, or just want to say hello, we'd love to hear from you.
            </p>
          </div>
        </div>
      </div>

      <section className="contact-page__content section">
        <div className="container">
          <div className="contact-page__grid">
            <div className="contact-page__form-wrapper">
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__group">
                  <label htmlFor="name" className="contact-form__label">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`contact-form__input ${errors.name ? 'contact-form__input--error' : ''}`}
                    placeholder="Your full name"
                    disabled={isSubmitting}
                  />
                  {errors.name && <span className="contact-form__error">{errors.name}</span>}
                </div>

                <div className="contact-form__group">
                  <label htmlFor="email" className="contact-form__label">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`contact-form__input ${errors.email ? 'contact-form__input--error' : ''}`}
                    placeholder="your.email@company.com"
                    disabled={isSubmitting}
                  />
                  {errors.email && <span className="contact-form__error">{errors.email}</span>}
                </div>

                <div className="contact-form__group">
                  <label htmlFor="company" className="contact-form__label">Company</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="contact-form__input"
                    placeholder="Your company name (optional)"
                    disabled={isSubmitting}
                  />
                </div>

                <div className="contact-form__group">
                  <label htmlFor="message" className="contact-form__label">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className={`contact-form__textarea ${errors.message ? 'contact-form__input--error' : ''}`}
                    placeholder="How can we help you?"
                    rows={5}
                    disabled={isSubmitting}
                  />
                  {errors.message && <span className="contact-form__error">{errors.message}</span>}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary contact-form__submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>

                {submitStatus && (
                  <div className={`contact-form__status contact-form__status--${submitStatus.type}`}>
                    {submitStatus.message}
                  </div>
                )}
              </form>
            </div>

            <div className="contact-page__info">
              <div className="contact-page__info-card">
                <h3>Direct Contact</h3>
                <p>hello@velmoree.com</p>
                <p>+1 (415) 555-0132</p>
              </div>

              <div className="contact-page__info-card">
                <h3>Location</h3>
                <p>San Francisco, CA</p>
                <p>United States</p>
              </div>

              <div className="contact-page__info-card">
                <h3>Business Hours</h3>
                <p>Monday - Friday</p>
                <p>9:00 AM - 6:00 PM PST</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .contact-page__hero {
          padding: 12rem 0 5rem;
          background: linear-gradient(180deg, var(--color-surface) 0%, var(--color-primary) 100%);
        }

        .contact-page__header {
          text-align: center;
          max-width: 700px;
          margin: 0 auto;
        }

        .contact-page__header .accent-text {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-secondary);
        }

        .contact-page__header h1 {
          margin: 0.5rem 0 1rem;
          color: var(--color-text-light);
        }

        .contact-page__description {
          color: var(--color-text-muted);
          line-height: 1.7;
        }

        .contact-page__content {
          background: var(--color-primary);
        }

        .contact-page__grid {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 5rem;
          align-items: start;
        }

        .contact-form {
          background: var(--color-surface);
          padding: 3rem;
          border-radius: var(--border-radius-lg);
          border: 1px solid rgba(200, 151, 58, 0.1);
        }

        .contact-form__group {
          margin-bottom: 1.5rem;
        }

        .contact-form__label {
          display: block;
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--color-text-light);
          margin-bottom: 0.5rem;
        }

        .contact-form__input,
        .contact-form__textarea {
          width: 100%;
          padding: 1rem;
          font-family: var(--font-body);
          font-size: 1rem;
          color: var(--color-text-light);
          background: var(--color-primary);
          border: 1px solid rgba(200, 151, 58, 0.2);
          border-radius: var(--border-radius-sm);
          transition: all 0.3s ease;
        }

        .contact-form__input::placeholder,
        .contact-form__textarea::placeholder {
          color: var(--color-text-muted);
        }

        .contact-form__input:focus,
        .contact-form__textarea:focus {
          outline: none;
          border-color: var(--color-secondary);
          box-shadow: 0 0 0 3px rgba(200, 151, 58, 0.1);
        }

        .contact-form__input--error {
          border-color: #e74c3c;
        }

        .contact-form__textarea {
          resize: vertical;
          min-height: 120px;
        }

        .contact-form__error {
          display: block;
          font-size: 0.8rem;
          color: #e74c3c;
          margin-top: 0.5rem;
        }

        .contact-form__submit {
          width: 100%;
          padding: 1rem 2rem;
          font-size: 1rem;
        }

        .contact-form__submit:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .contact-form__status {
          margin-top: 1.5rem;
          padding: 1rem;
          border-radius: var(--border-radius-sm);
          text-align: center;
          font-size: 0.9rem;
        }

        .contact-form__status--success {
          background: rgba(39, 174, 96, 0.1);
          color: #27ae60;
          border: 1px solid rgba(39, 174, 96, 0.3);
        }

        .contact-form__status--error {
          background: rgba(231, 76, 60, 0.1);
          color: #e74c3c;
          border: 1px solid rgba(231, 76, 60, 0.3);
        }

        .contact-page__info {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-page__info-card {
          background: var(--color-surface);
          padding: 2rem;
          border-radius: var(--border-radius-md);
          border: 1px solid rgba(200, 151, 58, 0.1);
        }

        .contact-page__info-card h3 {
          font-family: var(--font-display);
          font-size: 1.1rem;
          color: var(--color-secondary);
          margin-bottom: 1rem;
        }

        .contact-page__info-card p {
          font-size: 0.95rem;
          color: var(--color-text-muted);
          margin-bottom: 0.25rem;
        }

        @media (max-width: 900px) {
          .contact-page__grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
      `}</style>
    </div>
  );
}

export default Contact;
