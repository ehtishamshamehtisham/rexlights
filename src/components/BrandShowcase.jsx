import React from 'react';
import { Link } from 'react-router-dom';

export default function BrandShowcase() {
  return (
    <section
      className="brand-power-section"
      id="brands-power"
      aria-label="Brands That Power Your Space"
    >
      <div className="section-container">
        <div className="brands-header" style={{ textAlign: 'left', marginBottom: '2.5rem' }}>
          <span className="micro-label">LIGHTING &amp; ELECTRICAL DIVISIONS</span>
          <h2 className="section-title">BRANDS THAT POWER YOUR SPACE</h2>
        </div>

        <div className="power-cards-grid">
          <Link to="/brands/lighting" className="power-card power-card-lighting">
            <div className="power-card-top">
              <span className="power-card-num">CARD 01</span>
              <span className="power-card-badge">Decorative &amp; Architectural</span>
            </div>
            <h3>LIGHTING BRANDS</h3>
            <p>
              Explore manufacturers and collections in decorative, architectural and modern
              lighting.
            </p>
            <span className="power-card-cta">EXPLORE LIGHTING BRANDS →</span>
          </Link>

          <Link to="/brands/electrical" className="power-card power-card-electrical">
            <div className="power-card-top">
              <span className="power-card-num">CARD 02</span>
              <span className="power-card-badge">Switches, Wires &amp; Controls</span>
            </div>
            <h3>ELECTRICAL BRANDS</h3>
            <p>
              Discover electrical solutions, switches, accessories and trusted product
              manufacturers.
            </p>
            <span className="power-card-cta">EXPLORE ELECTRICAL BRANDS →</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
