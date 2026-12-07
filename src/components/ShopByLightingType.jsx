import React from 'react';
import { Link } from 'react-router-dom';
import { LIGHTING_TYPES } from '../data/discovery.js';
import ResponsivePicture from './ResponsivePicture.jsx';

export default function ShopByLightingType() {
  return (
    <section className="types-section" id="lighting-types" aria-label="Shop by Lighting Type">
      <div className="section-container">
        <div className="section-header">
          <div>
            <span className="micro-label">CATEGORY EXPLORER</span>
            <h2 className="section-title">Shop by Lighting Type</h2>
          </div>
          <Link to="/catalog" className="text-link" style={{ color: '#b26334' }}>
            Browse Full Catalog →
          </Link>
        </div>

        <div className="types-grid">
          {LIGHTING_TYPES.map((type) => (
            <Link to={`/catalog/${type.slug}`} className="type-card" key={type.slug}>
              <div className="type-media">
                <ResponsivePicture
                  desktopSrc={type.image}
                  mobileSrc={type.image}
                  alt={type.name}
                />
              </div>
              <div className="type-meta">
                <h3>{type.name}</h3>
                <span>{type.countLabel}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
