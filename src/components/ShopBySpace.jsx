import React from 'react';
import { Link } from 'react-router-dom';
import { SPACES } from '../data/discovery.js';
import ResponsivePicture from './ResponsivePicture.jsx';

export default function ShopBySpace() {
  return (
    <section className="spaces-section" id="spaces" aria-label="Shop by Space">
      <div className="section-container">
        <div className="section-header">
          <div>
            <span className="micro-label">ROOM-BY-ROOM DISCOVERY</span>
            <h2 className="section-title">Shop by Space</h2>
          </div>
          <p className="journeys-lead" style={{ color: 'var(--text-muted)' }}>
            Explore fixtures curated for every room—from double-height living rooms to
            weatherproof exteriors.
          </p>
        </div>

        <div className="spaces-grid">
          {SPACES.map((space, idx) => (
            <Link
              to={`/rooms/${space.slug}`}
              className={`space-card ${idx === 0 ? 'space-card-featured' : ''}`}
              key={space.slug}
            >
              <div className="space-media">
                <ResponsivePicture
                  desktopSrc={space.image}
                  mobileSrc={space.image}
                  alt={`${space.name} lighting solutions`}
                />
                <div className="space-overlay" />
                <span className="space-num">0{idx + 1}</span>
              </div>
              <div className="space-info">
                <h3>{space.name}</h3>
                <p>{space.tagline}</p>
                {space.fixtures && (
                  <ul className="space-fixtures">
                    {space.fixtures.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                )}
                <span className="space-cta">Explore {space.name} →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
