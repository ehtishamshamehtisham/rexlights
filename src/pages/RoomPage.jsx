import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { SPACES } from '../data/discovery.js';
import { useSiteContent } from '../context/SiteContentContext.jsx';
import ResponsivePicture from '../components/ResponsivePicture.jsx';

export default function RoomPage() {
  const { slug } = useParams();
  const { products, openQuickView, openWhatsApp, toggleSaved, isSaved, content } =
    useSiteContent();

  const space = SPACES.find((s) => s.slug === slug) || SPACES[0];
  const matchingProducts = products.filter(
    (p) =>
      (p.spaces && p.spaces.includes(space.slug)) ||
      space.categories.includes(p.category)
  );

  return (
    <main className="collections-section">
      <div className="section-container">
        <Link to="/" className="text-link" style={{ color: '#b26334' }}>
          ← Back to Home
        </Link>

        <div className="section-header" style={{ marginTop: '1.5rem' }}>
          <div>
            <span className="micro-label">SHOP BY SPACE · REX LIGHTS</span>
            <h1 className="section-title">{space.name} Lighting</h1>
            <p className="contact-lead" style={{ color: '#5e554e', marginBottom: 0 }}>
              {space.tagline}
            </p>
          </div>
          <button
            type="button"
            className="btn-submit"
            style={{ maxWidth: '280px' }}
            onClick={() =>
              openWhatsApp(
                `Hello ${content.brand.name}! I'm looking for ${space.name} lighting recommendations.`
              )
            }
          >
            Get {space.name} Quote on WhatsApp
          </button>
        </div>

        <div className="catalog-grid">
          {matchingProducts.map((item) => (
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
                  <button
                    className={`save-pill-btn ${isSaved(item.slug) ? 'saved' : ''}`}
                    type="button"
                    onClick={() => toggleSaved(item.slug)}
                  >
                    {isSaved(item.slug) ? '✓ Saved' : '+ Save'}
                  </button>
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
    </main>
  );
}
