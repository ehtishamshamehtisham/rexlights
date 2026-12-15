import React from 'react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext.jsx';
import SocialBadges from './SocialBadges.jsx';

export default function Footer() {
  const { content, categories } = useSiteContent();
  const { brand } = content;

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-col-brand">
          <Link to="/" className="brand-logo" style={{ display: 'inline-block' }}>
            <img
              src="/images/rex-lights-logo.png"
              alt="Rex Lights Wholesale"
              style={{ height: '56px', width: 'auto', objectFit: 'contain' }}
            />
          </Link>
          <p className="footer-tagline">
            Wholesale &amp; retail lighting, chandeliers, architectural LEDs, fans, and
            modular switches at Troop Bazar, Hyderabad since {brand.established}.
          </p>
          <p className="footer-address">{brand.location}</p>
          <div style={{ marginTop: '1rem' }}>
            <SocialBadges />
          </div>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Product</Link></li>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Categories</h4>
          <ul>
            {categories
              .filter((c) => c.id !== 'all')
              .map((cat) => (
                <li key={cat.id}>
                  <Link to={`/catalog/${cat.slug}`}>{cat.label}</Link>
                </li>
              ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Connect</h4>
          <ul>
            <li>
              <a href={`tel:${brand.phone.replace(/\s+/g, '')}`}>{brand.phone}</a>
            </li>
            <li>
              <a
                href={`https://wa.me/${brand.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Quote
              </a>
            </li>
            <li>
              <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer">
                Instagram ({brand.instagramHandle})
              </a>
            </li>
            <li>
              <a
                href="https://maps.app.goo.gl/imECEbCyUfWWj43V6"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Maps Directions
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {brand.name} · All rights reserved.
        </span>
        <span>Troop Bazar, Koti, Hyderabad</span>
      </div>

      <div className="rex-footer-giant-wordmark" aria-hidden="true">
        RexLights
      </div>
    </footer>
  );
}
