import React from 'react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext.jsx';

export default function AboutPage() {
  const { content, openWhatsApp } = useSiteContent();
  const { brand, cosmicAbout, highlights } = content;

  return (
    <main className="collections-section">
      <div className="section-container">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb" style={{ color: '#5e554e' }}>
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>About Us</span>
        </nav>

        <div className="contact-grid" style={{ marginTop: '1.5rem', alignItems: 'center' }}>
          <div>
            <span className="micro-label">EST. {brand.established} · TROOP BAZAR, HYDERABAD</span>
            <h1 className="section-title">About {brand.name}</h1>
            <p className="contact-lead" style={{ color: '#5e554e' }}>
              {cosmicAbout.story}
            </p>
            <p className="contact-lead" style={{ color: '#5e554e', marginTop: '-0.75rem' }}>
              From grand crystal chandeliers and architectural LEDs to modular switches, fans,
              and wholesale electrical supply, our Troop Bazar showroom serves homeowners,
              interior designers, and contractors across Hyderabad and Telangana.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <Link to="/products" className="btn-submit" style={{ maxWidth: '220px', textAlign: 'center' }}>
                Explore Products
              </Link>
              <button
                type="button"
                className="btn-secondary-outline"
                style={{ maxWidth: '240px', color: '#191716', borderColor: '#dfd6cb' }}
                onClick={() =>
                  openWhatsApp(`Hello ${brand.name}! I'd like to know more about your showroom.`)
                }
              >
                Chat on WhatsApp
              </button>
            </div>
          </div>

          <div className="showroom-portrait-wrap">
            <div
              className="inquiry-card"
              style={{
                width: 'min(360px, 100%)',
                textAlign: 'center',
                background: '#ffffff',
                border: '1px solid #e6dfd5',
                color: '#191716',
                boxShadow: 'var(--shadow-light-card)'
              }}
            >
              <div
                style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  margin: '0 auto 1.25rem',
                  background: '#f9f7f4',
                  border: '2px solid #d9ad55',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.8rem',
                  fontWeight: '700',
                  color: '#b26334'
                }}
              >
                RL
              </div>
              <span className="micro-label" style={{ color: '#8c5a3c' }}>
                FOUNDER &amp; PROPRIETOR
              </span>
              <h3 style={{ color: '#191716', marginTop: '0.35rem' }}>Rex Lights Leadership</h3>
              <p style={{ color: '#5e554e', marginBottom: 0 }}>
                40+ years of trusted lighting &amp; electrical expertise at Troop Bazar,
                Hyderabad. *(Owner photo &amp; bio ready to be added here.)*
              </p>
            </div>
          </div>
        </div>

        <div className="highlights-grid" style={{ marginTop: '4rem' }}>
          {highlights.map((hl) => (
            <div
              className="highlight-card"
              key={hl.num}
              style={{ background: '#ffffff', borderColor: '#e6dfd5' }}
            >
              <span className="highlight-num" style={{ color: '#b26334' }}>
                {hl.num}
              </span>
              <h3 style={{ color: '#191716' }}>{hl.title}</h3>
              <p style={{ color: '#5e554e' }}>{hl.description}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
