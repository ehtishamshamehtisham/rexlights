import React from 'react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext.jsx';

const GALLERY_ITEMS = [
  {
    src: '/images/hero-chandelier.jpg',
    title: 'Royal Crystal Chandelier',
    tag: 'Luxury Chandeliers'
  },
  {
    src: '/images/hero-grand-chandelier.jpg',
    title: 'Grand Statement Crystal',
    tag: 'Luxury Chandeliers'
  },
  {
    src: '/images/hero-blue-glass-chandelier.jpg',
    title: 'Artisan Blue Glass Chandelier',
    tag: 'Modern Chandeliers'
  },
  {
    src: '/images/hero-orb-chandelier.jpg',
    title: 'Brass Globe Orb Suspension',
    tag: 'Decorative Lights'
  },
  {
    src: '/images/hero-branch-pendant.jpg',
    title: 'Linear Branch Pendant',
    tag: 'Pendant Lights'
  },
  {
    src: '/images/hero-shaded-chandelier.jpg',
    title: 'Pleated Shade Series',
    tag: 'Decorative Lights'
  },
  {
    src: '/images/cat-outdoor-commercial.jpg',
    title: 'Sculptural Gold Wall Sconce',
    tag: 'Wall & Outdoor'
  },
  {
    src: '/images/cat-premium-fans.jpg',
    title: 'Designer Ceiling Fan',
    tag: 'Premium Fans'
  },
  {
    src: '/images/cat-switches-modular.jpg',
    title: 'Modular & Smart Switches',
    tag: 'Switches & Modular'
  }
];

export default function GalleryPage() {
  const { openInquiry } = useSiteContent();

  return (
    <main className="collections-section">
      <div className="section-container">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb" style={{ color: '#5e554e' }}>
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>Gallery</span>
        </nav>

        <div className="section-header" style={{ marginTop: '1.25rem' }}>
          <div>
            <span className="micro-label">REX LIGHTS · SHOWROOM GALLERY</span>
            <h1 className="section-title">Lighting &amp; Fixture Gallery</h1>
          </div>
          <button
            type="button"
            className="btn-submit"
            style={{ maxWidth: '240px' }}
            onClick={() => openInquiry('Gallery Inquiry')}
          >
            Enquire on WhatsApp
          </button>
        </div>

        <div className="catalog-grid">
          {GALLERY_ITEMS.map((item) => (
            <article className="product-card" key={item.src}>
              <div className="card-media">
                <img src={item.src} alt={item.title} loading="lazy" />
                <span className="card-tag">{item.tag}</span>
              </div>
              <div className="card-body" style={{ padding: '1rem 1.25rem' }}>
                <h3 style={{ marginBottom: 0 }}>{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
