import React, { useEffect, useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { useSiteContent } from '../context/SiteContentContext.jsx';

export default function InquiryModal() {
  const { inquiryModal, closeInquiry, openWhatsApp, content } = useSiteContent();
  const [name, setName] = useState('');
  const [journeyType, setJourneyType] = useState('Homeowner / Residential');
  const [product, setProduct] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    setProduct(inquiryModal.productName || '');
  }, [inquiryModal.productName]);

  useEffect(() => {
    if (!inquiryModal.open || typeof document === 'undefined') return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeInquiry();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [inquiryModal.open, closeInquiry]);

  if (!inquiryModal.open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const prefixMap = {
      'Homeowner / Residential': `Hello ${content.brand.name}! I'm a homeowner looking for lighting.`,
      'Architect / Interior Designer': `Hello ${content.brand.name}! I have an architectural / interior design lighting project.`,
      'Wholesale / Bulk Supply': `Hello ${content.brand.name}! I want to enquire about bulk / wholesale lighting supply.`,
      'Showroom Visit (Troop Bazar)': `Hello ${content.brand.name}! I'd like to visit your Troop Bazar showroom.`
    };
    const intro = prefixMap[journeyType] || `Hello ${content.brand.name}!`;
    const text = `${intro}\nName: ${name.trim()}\nInterested in: ${
      product.trim() || 'Lighting Inquiry'
    }${notes.trim() ? `\nNotes: ${notes.trim()}` : ''}`;
    openWhatsApp(text);
    closeInquiry();
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeInquiry();
      }}
    >
      <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <button
          className="modal-close"
          type="button"
          aria-label="Close modal"
          onClick={closeInquiry}
        >
          &times;
        </button>
        <span className="micro-label">REX LIGHTS · HYDERABAD</span>
        <h3 id="modalTitle">Get an Instant Quote</h3>
        <p className="modal-sub">
          Fill in your details and we will open WhatsApp with your inquiry ready.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="modalJourney">I am a...</label>
            <select
              id="modalJourney"
              value={journeyType}
              onChange={(e) => setJourneyType(e.target.value)}
            >
              <option value="Homeowner / Residential">Homeowner / Residential</option>
              <option value="Architect / Interior Designer">
                Architect / Interior Designer
              </option>
              <option value="Wholesale / Bulk Supply">Wholesale / Bulk Supply</option>
              <option value="Showroom Visit (Troop Bazar)">
                Showroom Visit (Troop Bazar)
              </option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="modalName">Name</label>
            <input
              id="modalName"
              type="text"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="modalProduct">Product / Category</label>
            <input
              id="modalProduct"
              type="text"
              placeholder="e.g. Chandelier, COB Spotlights, Flood Lights"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="modalNotes">Notes</label>
            <textarea
              id="modalNotes"
              rows={3}
              placeholder="Project location, quantity, or preferred style..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          <Button type="submit" variant="primary" className="btn-submit">
            Continue to WhatsApp
          </Button>
        </form>
      </div>
    </div>
  );
}
