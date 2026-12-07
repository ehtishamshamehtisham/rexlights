import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CUSTOMER_JOURNEYS } from '../data/journeys.js';
import { useSiteContent } from '../context/SiteContentContext.jsx';
import ResponsivePicture from '../components/ResponsivePicture.jsx';

export default function SolutionPage() {
  const { slug } = useParams();
  const { products, openWhatsApp, openQuickView, content } = useSiteContent();

  const journey =
    CUSTOMER_JOURNEYS.find((j) => j.slug === slug) || CUSTOMER_JOURNEYS[0];

  const [name, setName] = useState('');
  const [details, setDetails] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `${journey.whatsappMessage}\nName: ${name.trim()}${
      details.trim() ? `\nProject / Requirement Details: ${details.trim()}` : ''
    }`;
    openWhatsApp(text);
  };

  return (
    <main className="solution-page">
      <section className="collections-section">
        <div className="section-container">
          <Link to="/" className="text-link" style={{ color: '#b26334' }}>
            ← Back to Home
          </Link>

          <div className="contact-grid" style={{ marginTop: '2rem', alignItems: 'center' }}>
            <div>
              <span className="micro-label">
                {journey.num} · {journey.audience.toUpperCase()}
              </span>
              <h1 className="section-title">{journey.title}</h1>
              <p className="contact-lead" style={{ color: '#5e554e' }}>
                {journey.description}
              </p>

              <ul className="journey-points" style={{ marginBottom: '2rem' }}>
                {journey.highlights.map((h) => (
                  <li key={h} style={{ color: '#191716' }}>
                    {h}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="btn-submit"
                style={{ maxWidth: '300px' }}
                onClick={() => openWhatsApp(journey.whatsappMessage)}
              >
                {journey.whatsappLabel} on WhatsApp
              </button>
            </div>

            <form
              className="inquiry-card"
              onSubmit={handleSubmit}
              style={{ color: '#f5efe8' }}
            >
              <h3>{journey.whatsappLabel}</h3>
              <p>Direct WhatsApp desk at {content.brand.location}.</p>
              <div className="form-group">
                <label htmlFor="solName">Your Name</label>
                <input
                  id="solName"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="solDetails">Requirement / BOQ / Space</label>
                <textarea
                  id="solDetails"
                  rows={4}
                  placeholder="Share room count, fixtures needed, or project timeline..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                />
              </div>
              <button type="submit" className="btn-submit">
                Send {journey.audience} Enquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="brands-section">
        <div className="section-container">
          <div className="section-header">
            <div>
              <span className="micro-label">RECOMMENDED FIXTURES</span>
              <h2 className="section-title">Popular for {journey.audience}</h2>
            </div>
            <Link to="/catalog" className="text-link" style={{ color: '#b26334' }}>
              View Full Catalog →
            </Link>
          </div>

          <div className="catalog-grid">
            {products.slice(0, 3).map((item) => (
              <article className="product-card" key={item.slug}>
                <div
                  className="card-media"
                  style={{ cursor: 'pointer' }}
                  onClick={() => openQuickView(item)}
                >
                  <ResponsivePicture
                    desktopSrc={item.image}
                    mobileSrc={item.imageSmall}
                    alt={item.name}
                  />
                  <span className="card-tag">{item.categoryLabel}</span>
                </div>
                <div className="card-body">
                  <h3>
                    <Link to={`/products/${item.slug}`}>{item.name}</Link>
                  </h3>
                  <p>{item.description}</p>
                  <div className="card-footer">
                    <span className="spec">{item.spec}</span>
                    <button
                      className="quote-link"
                      type="button"
                      onClick={() => openQuickView(item)}
                    >
                      Quick View →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
