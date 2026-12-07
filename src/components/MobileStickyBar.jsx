import React from 'react';
import { useSiteContent } from '../context/SiteContentContext.jsx';

export default function MobileStickyBar() {
  const { content, openWhatsApp, openInquiry } = useSiteContent();
  const { brand } = content;

  return (
    <div className="mobile-sticky-bar" aria-label="Quick Contact Actions">
      <a
        href={`tel:${brand.phone.replace(/\s+/g, '')}`}
        className="sticky-btn sticky-btn-call"
      >
        Call Showroom
      </a>
      <button
        type="button"
        className="sticky-btn sticky-btn-wa"
        onClick={() =>
          openWhatsApp(
            `Hello ${brand.name}! I'm browsing your website and would like a lighting quote.`
          )
        }
      >
        WhatsApp Quote
      </button>
      <button
        type="button"
        className="sticky-btn sticky-btn-inquire"
        onClick={() => openInquiry('')}
      >
        Inquire
      </button>
    </div>
  );
}
