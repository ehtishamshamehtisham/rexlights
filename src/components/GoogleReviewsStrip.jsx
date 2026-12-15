import React from 'react';

export default function GoogleReviewsStrip() {
  return (
    <section className="rex-google-reviews-section" aria-label="Google Reviews">
      <div className="section-container">
        <a
          href="https://share.google/A8eWR02J1W62Nfsdo"
          target="_blank"
          rel="noopener noreferrer"
          className="rex-google-reviews-card"
        >
          <div className="rex-gr-left">
            <div className="rex-gr-badge">
              <span className="rex-gr-g" aria-hidden="true">G</span>
              <span>Google Reviews</span>
            </div>
            <div className="rex-gr-rating-row">
              <strong className="rex-gr-score">4.9</strong>
              <span className="rex-gr-stars" aria-label="4.9 out of 5 stars">★★★★★</span>
              <span className="rex-gr-count">Based on 109 Google Reviews</span>
            </div>
          </div>
          <span className="rex-gr-cta">Read Reviews on Google →</span>
        </a>
      </div>
    </section>
  );
}
