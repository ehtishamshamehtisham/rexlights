import React from 'react';
import { useSiteContent } from '../context/SiteContentContext.jsx';

export default function SocialBadges() {
  const { content } = useSiteContent();
  const { brand } = content;

  return (
    <div className="mobile-icon-row" aria-label="Social Media & Location Links">
      <a
        href={brand.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="m-icon-btn"
        aria-label="Instagram"
        style={{
          background:
            'linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
          border: 'none',
          color: '#ffffff'
        }}
      >
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2.1">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" ry="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a
        href="https://www.facebook.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="m-icon-btn"
        aria-label="Facebook"
        style={{ background: '#1877F2', border: 'none', color: '#ffffff' }}
      >
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      </a>
      <a
        href={`https://wa.me/${brand.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="m-icon-btn"
        aria-label="WhatsApp"
        style={{ background: '#25D366', border: 'none', color: '#ffffff' }}
      >
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12 2a10 10 0 0 0-8.54 15.2L2 22l4.93-1.29A10 10 0 1 0 12 2z" />
        </svg>
      </a>
      <a
        href="https://maps.app.goo.gl/imECEbCyUfWWj43V6"
        target="_blank"
        rel="noopener noreferrer"
        className="m-icon-btn"
        aria-label="Location"
        style={{ background: '#EA4335', border: 'none', color: '#ffffff' }}
      >
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
        </svg>
      </a>
    </div>
  );
}
