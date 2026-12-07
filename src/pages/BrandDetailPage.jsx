import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getBrandBySlug } from '../data/brands.js';
import { useSiteContent } from '../context/SiteContentContext.jsx';
import ResponsivePicture from '../components/ResponsivePicture.jsx';

export default function BrandDetailPage({ division = 'lighting' }) {
  const { slug } = useParams();
  const { products, openQuickView, toggleSaved, isSaved, openWhatsApp, content } =
    useSiteContent();

  const brand = getBrandBySlug(division, slug);
  const isElectrical = division === 'electrical';

  useEffect(() => {
    if (!brand || typeof document === 'undefined') return;
    const divisionLabel = isElectrical ? 'Electrical Brands' : 'Lighting Brands';
    document.title = `${brand.name} — ${divisionLabel} | Rex Lights Hyderabad`;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', brand.description);
    const canonicalUrl = `${content.brand.siteUrl}/brands/${division}/${brand.slug}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [brand, division, isElectrical, content.brand.siteUrl]);

  if (!brand) {
    return (
      <main className="brand-directory-page dir-lighting">
        <div className="section-container">
          <h1 className="dir-title">Brand Not Found</h1>
          <p className="dir-subtitle">
            The requested brand page is not available. Browse our verified directories below.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <Link to="/brands/lighting" className="btn-submit" style={{ maxWidth: '220px' }}>
              Lighting Brands
            </Link>
            <Link to="/brands/electrical" className="btn-secondary-outline" style={{ maxWidth: '220px', textAlign: 'center' }}>
              Electrical Brands
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const matchingProducts = products.filter(
    (p) => p.brand.toLowerCase() === brand.catalogBrand.toLowerCase()
  );

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: content.brand.siteUrl
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: isElectrical ? 'Electrical Brands' : 'Lighting Brands',
        item: `${content.brand.siteUrl}/brands/${division}`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: brand.name,
        item: `${content.brand.siteUrl}/brands/${division}/${brand.slug}`
      }
    ]
  };

  return (
    <main className={`brand-directory-page ${isElectrical ? 'dir-electrical' : 'dir-lighting'}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="section-container">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/brands/${division}`}>
            {isElectrical ? 'Electrical Brands' : 'Lighting Brands'}
          </Link>
          <span aria-hidden="true">/</span>
          <span>{brand.name}</span>
        </nav>

        <div className="brand-detail-hero">
          <div className={`brand-logo-plate detail-plate ${isElectrical ? 'plate-white' : 'plate-dark'}`}>
            <span className="brand-monogram" aria-hidden="true">
              {brand.monogram}
            </span>
            <span className="brand-plate-name">{brand.name}</span>
          </div>

          <div className="brand-detail-intro">
            <span className="micro-label">
              {isElectrical ? 'ELECTRICAL SOLUTIONS' : 'LIGHTING COLLECTION'}
            </span>
            <h1 className="dir-title" style={{ marginTop: '0.35rem' }}>
              {brand.name}
            </h1>
            <p className="dir-subtitle" style={{ marginBottom: '1.25rem' }}>
              {brand.description}
            </p>

            <div className="brand-cat-pills" style={{ marginBottom: '1.75rem' }}>
              {brand.categories.map((cat) => (
                <span key={cat} className="brand-cat-pill">
                  {cat}
                </span>
              ))}
            </div>

            <button
              type="button"
              className="btn-submit"
              style={{ maxWidth: '300px' }}
              onClick={() =>
                openWhatsApp(
                  `Hello ${content.brand.name}! I'm interested in ${brand.name} (${
                    isElectrical ? 'Electrical' : 'Lighting'
                  }) products. Please share availability & quote.`
                )
              }
            >
              Enquire {brand.name} on WhatsApp
            </button>
          </div>
        </div>

        <section style={{ marginTop: '4rem' }}>
          <div className="section-header">
            <div>
              <span className="micro-label">CATALOGUE</span>
              <h2 className="section-title" style={{ color: 'var(--accent-champagne)' }}>
                {brand.name} Products
              </h2>
            </div>
            <Link to="/catalog" className="text-link">
              View All Catalogue →
            </Link>
          </div>

          {matchingProducts.length === 0 ? (
            <div className="brand-enquiry-banner">
              <p>
                Looking for specific {brand.name} {brand.categories.join(', ').toLowerCase()}?
                Message our Troop Bazar desk for current stock and project pricing.
              </p>
              <button
                type="button"
                className="btn-submit"
                style={{ maxWidth: '280px' }}
                onClick={() =>
                  openWhatsApp(
                    `Hello ${content.brand.name}! Please share stock & pricing for ${brand.name}.`
                  )
                }
              >
                Request {brand.name} Stock List
              </button>
            </div>
          ) : (
            <div className="catalog-grid">
              {matchingProducts.map((item) => (
                <article className="product-card" key={item.slug}>
                  <div
                    className="card-media"
                    style={{ cursor: 'pointer' }}
                    onClick={() => openQuickView(item)}
                  >
                    <ResponsivePicture
                      desktopSrc={item.image}
                      mobileSrc={item.imageSmall}
                      alt={item.name}
                    />
                    <span className="card-tag">{item.categoryLabel}</span>
                  </div>
                  <div className="card-body">
                    <h3>
                      <Link to={`/products/${item.slug}`}>{item.name}</Link>
                    </h3>
                    <p>{item.description}</p>
                    <div className="card-footer">
                      <button
                        className={`save-pill-btn ${isSaved(item.slug) ? 'saved' : ''}`}
                        type="button"
                        onClick={() => toggleSaved(item.slug)}
                      >
                        {isSaved(item.slug) ? '✓ Saved' : '+ Save'}
                      </button>
                      <button
                        className="quote-link"
                        type="button"
                        onClick={() => openQuickView(item)}
                      >
                        Quick View →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
