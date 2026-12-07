import React from 'react';
import { useSiteContent } from '../context/SiteContentContext.jsx';

const IMPACT_STATS = [
  { value: '10M+', label: 'Reel & Video Views' },
  { value: '5K+', label: 'Products Sold' },
  { value: '30+', label: 'Lighting Categories' },
  { value: '60+', label: 'Curated Products' }
];

export default function InstagramShowcase() {
  const { content } = useSiteContent();
  const { brand } = content;

  return (
    <section className="ig-showcase-section" aria-label="Rex Lights on Instagram">
      <div className="section-container ig-showcase-grid">
        <div className="ig-profile-card">
          <div className="ig-profile-top">
            <div className="ig-avatar-ring">
              <img
                src="/images/rex-lights-logo.jpg"
                alt="Rex Lights Instagram profile"
              />
            </div>
            <div className="ig-identity">
              <span className="ig-handle">@rex_lights</span>
              <h3>Rex Lights · Wholesale &amp; Supply</h3>
              <p className="ig-counts">
                <strong>121</strong> posts &nbsp;·&nbsp; <strong>5,757</strong> followers
              </p>
            </div>
          </div>

          <p className="ig-bio">
            Brighten Your Home with Rex Lights · Premium Wires, Switches &amp; Lighting ·
            Trusted Quality | Affordable Price · Troop Bazar, Hyderabad
          </p>

          <div className="ig-actions">
            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-submit"
              style={{ textAlign: 'center' }}
            >
              Follow @rex_lights
            </a>
            <a
              href="https://maps.app.goo.gl/imECEbCyUfWWj43V6"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-outline"
              style={{ textAlign: 'center' }}
            >
              Google Maps Directions
            </a>
          </div>
        </div>

        <div className="ig-stats-grid">
          {IMPACT_STATS.map((stat) => (
            <div className="ig-stat-card" key={stat.label}>
              <span className="ig-stat-val">{stat.value}</span>
              <span className="ig-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
