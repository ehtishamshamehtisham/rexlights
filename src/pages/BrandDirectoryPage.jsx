import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  getBrandsByDivision,
  LIGHTING_BRANDS_META,
  ELECTRICAL_BRANDS_META
} from '../data/brands.js';
import BrandCard from '../components/BrandCard.jsx';
import { useSiteContent } from '../context/SiteContentContext.jsx';

export default function BrandDirectoryPage({ division = 'lighting' }) {
  const { content, openWhatsApp } = useSiteContent();
  const isElectrical = division === 'electrical';
  const meta = isElectrical ? ELECTRICAL_BRANDS_META : LIGHTING_BRANDS_META;
  const brandList = getBrandsByDivision(division);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = meta.seoTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.seoDescription);
    const canonicalUrl = `${content.brand.siteUrl}/brands/${division}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [division, meta.seoTitle, meta.seoDescription, content.brand.siteUrl]);

  return (
    <main className={`brand-directory-page ${isElectrical ? 'dir-electrical' : 'dir-lighting'}`}>
      <div className="section-container">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>{isElectrical ? 'Electrical Brands' : 'Lighting Brands'}</span>
        </nav>

        <div className="dir-hero-row">
          <div>
            <span className="micro-label">
              {isElectrical ? 'ELECTRICAL SOLUTIONS' : 'LIGHTING MANUFACTURERS'}
            </span>
            <h1 className="dir-title">{meta.title}</h1>
            <p className="dir-subtitle">{meta.subtitle}</p>
          </div>

          <div className="dir-switch-wrap">
            <Link
              to={isElectrical ? '/brands/lighting' : '/brands/electrical'}
              className="dir-switch-link"
            >
              {isElectrical ? 'Switch to Lighting Brands →' : 'Switch to Electrical Brands →'}
            </Link>
            <button
              type="button"
              className="btn-submit"
              onClick={() =>
                openWhatsApp(
                  `Hello ${content.brand.name}! I would like to enquire about ${
                    isElectrical ? 'Electrical Brands & supply' : 'Lighting Brands & collections'
                  }.`
                )
              }
            >
              WhatsApp {isElectrical ? 'Electrical' : 'Lighting'} Desk
            </button>
          </div>
        </div>

        <div className="brand-dir-grid">
          {brandList.map((brand) => (
            <BrandCard key={brand.slug} brand={brand} />
          ))}
        </div>
      </div>
    </main>
  );
}
