import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext.jsx';
import ResponsivePicture from './ResponsivePicture.jsx';

export default function ProductQuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    openWhatsApp,
    openInquiry,
    toggleSaved,
    isSaved,
    content
  } = useSiteContent();

  useEffect(() => {
    if (!quickViewProduct || typeof document === 'undefined') return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeQuickView();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct) return null;

  const handleWhatsApp = () => {
    const message = `Hello ${content.brand.name}! I'm interested in this product: ${quickViewProduct.name} (${quickViewProduct.categoryLabel} — ${quickViewProduct.spec}). Please share pricing & availability.`;
    openWhatsApp(message);
    closeQuickView();
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeQuickView();
      }}
    >
      <div
        className="modal-box quickview-box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quickViewTitle"
      >
        <button
          className="modal-close"
          type="button"
          aria-label="Close quick view"
          onClick={closeQuickView}
        >
          &times;
        </button>

        <div className="quickview-grid">
          <div className="quickview-media">
            <ResponsivePicture
              desktopSrc={quickViewProduct.image}
              mobileSrc={quickViewProduct.imageSmall}
              alt={quickViewProduct.name}
              loading="eager"
            />
          </div>

          <div className="quickview-info">
            <span className="micro-label">{quickViewProduct.categoryLabel}</span>
            <h3 id="quickViewTitle">{quickViewProduct.name}</h3>
            <p className="quickview-desc">{quickViewProduct.description}</p>

            <div className="quickview-spec-box">
              <span className="c-label">Key Specification</span>
              <span>{quickViewProduct.spec}</span>
            </div>

            <div className="quickview-actions">
              <button type="button" className="btn-submit" onClick={handleWhatsApp}>
                Inquire on WhatsApp
              </button>
              <button
                type="button"
                className="btn-secondary-outline"
                onClick={() => toggleSaved(quickViewProduct.slug)}
              >
                {isSaved(quickViewProduct.slug)
                  ? '✓ Saved in Your List'
                  : '+ Save to Lighting List'}
              </button>
              <button
                type="button"
                className="btn-secondary-outline"
                onClick={() => {
                  const name = quickViewProduct.name;
                  closeQuickView();
                  openInquiry(name);
                }}
              >
                Custom Quote Form
              </button>
              <Link
                to={`/products/${quickViewProduct.slug}`}
                className="text-link"
                onClick={closeQuickView}
              >
                View Full Product Page →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
