import React, { useState } from 'react';
import { useSiteContent } from '../context/SiteContentContext.jsx';

const FAQS = [
  {
    q: 'Do you supply both retail homeowners and wholesale/project buyers?',
    a: 'Yes. Since 1985, Rex Lights at Troop Bazar, Hyderabad has served individual homeowners, interior designers, architects, and bulk electrical contractors.'
  },
  {
    q: 'Can I request a quote or share my BOQ list on WhatsApp?',
    a: 'Yes. Message us on WhatsApp (+91 90522 20536) with your room list, fixture photos, or electrical BOQ and our desk will share options and pricing.'
  },
  {
    q: 'Do you offer custom chandelier sizing for double-height living rooms?',
    a: 'Yes, our Luxury Chandeliers collection includes custom drop lengths and multi-tier crystal & glass configurations tailored to your ceiling height.'
  },
  {
    q: 'Can I see live lighting demonstrations at your showroom?',
    a: 'Yes. Visit our Troop Bazar, Koti showroom to inspect warm 2700K–3000K finishes, COB beam angles, modular switch plates, and ceiling fans in person.'
  }
];

export default function FaqAndReviews() {
  const { content } = useSiteContent();
  const { brand } = content;
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="faq-reviews-section" aria-label="Google Reviews and FAQs">
      <div className="section-container faq-reviews-grid">
        {/* Google Reviews Card */}
        <div className="google-reviews-card">
          <span className="micro-label">GOOGLE BUSINESS PROFILE</span>
          <h2 className="section-title" style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)' }}>
            Verified Reviews on Google
          </h2>
          <p className="contact-lead" style={{ color: '#5e554e', margin: '0.75rem 0 1.5rem' }}>
            Read real customer experiences from homeowners, architects, and contractors who
            visited our Troop Bazar, Hyderabad showroom—or share your own review.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <a
              href={brand.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-submit"
              style={{ maxWidth: '250px', textAlign: 'center' }}
            >
              View Google Reviews →
            </a>
            <a
              href="https://maps.app.goo.gl/imECEbCyUfWWj43V6"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-outline"
              style={{
                maxWidth: '220px',
                textAlign: 'center',
                color: '#191716',
                borderColor: '#dfd6cb'
              }}
            >
              Showroom Directions
            </a>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="faq-wrap">
          <span className="micro-label">FREQUENTLY ASKED QUESTIONS</span>
          <h2 className="section-title" style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)', marginBottom: '1.25rem' }}>
            Quick Answers
          </h2>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div className={`faq-item ${isOpen ? 'open' : ''}`} key={item.q}>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <p className="faq-answer">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
