import React from 'react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext.jsx';

const GALLERY_IMAGES = [
  '/images/showroom-gallery-1.webp',
  '/images/showroom-gallery-2.webp',
  '/images/showroom-gallery-3.webp',
  '/images/showroom-gallery-4.webp',
  '/images/showroom-gallery-5.webp',
  '/images/showroom-gallery-6.webp',
  '/images/showroom-gallery-7.webp',
  '/images/showroom-gallery-8.webp',
  '/images/showroom-gallery-9.webp',
  '/images/showroom-gallery-10.webp',
  '/images/showroom-gallery-11.webp',
  '/images/showroom-gallery-12.webp',
  '/images/showroom-gallery-13.webp',
  '/images/showroom-gallery-14.webp',
  '/images/showroom-gallery-15.webp'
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

        <div className="rex-masonry-gallery">
          {GALLERY_IMAGES.map((src, idx) => (
            <div className="rex-masonry-item" key={src}>
              <img
                src={src}
                alt={`Rex Lights Showroom Gallery ${idx + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
