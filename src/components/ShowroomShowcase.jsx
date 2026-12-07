import React from 'react';
import { useSiteContent } from '../context/SiteContentContext.jsx';

export default function ShowroomShowcase() {
  const { content, openWhatsApp } = useSiteContent();
  const { brand } = content;

  return (
    <section
      className="showroom-feature-section"
      id="showroom"
      aria-label="Rex Lights Wholesale Showroom"
    >
      <div className="section-container showroom-feature-grid">
        <div className="showroom-portrait-wrap">
          <div className="showroom-portrait-frame">
            <img
              src="/images/rex-lights-showroom.jpg"
              alt="Rex Lights Wholesale storefront at Troop Bazar, Hyderabad"
              loading="lazy"
            />
          </div>
        </div>

        <div className="showroom-feature-copy">
          <span className="micro-label">TROOP BAZAR · HYDERABAD · EST. {brand.established}</span>
          <h2 className="section-title">Visit Our Flagship Showroom</h2>
          <p className="showroom-lead">
            Step into our Troop Bazar lighting &amp; electricals hub—featuring live chandelier
            displays, architectural LEDs, outdoor floodlights, and wholesale electrical supply
            under one roof.
          </p>

          <ul className="journey-points" style={{ marginBottom: '2rem' }}>
            <li>Live lighting demonstrations before you buy</li>
            <li>Wholesale &amp; retail counter for homes, architects &amp; contractors</li>
            <li>{brand.location}</li>
          </ul>

          <div className="showroom-cta-row">
            <button
              type="button"
              className="btn-submit"
              style={{ maxWidth: '280px' }}
              onClick={() =>
                openWhatsApp(
                  `Hello ${brand.name}! I'd like to visit your Troop Bazar showroom.`
                )
              }
            >
              Book Showroom Visit on WhatsApp
            </button>
            <a
              href={`tel:${brand.phone.replace(/\s+/g, '')}`}
              className="btn-secondary-outline"
              style={{ maxWidth: '200px', textAlign: 'center' }}
            >
              Call {brand.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
