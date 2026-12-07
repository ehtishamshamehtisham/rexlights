import React from 'react';
import { Link } from 'react-router-dom';
import { CUSTOMER_JOURNEYS } from '../data/journeys.js';
import { useSiteContent } from '../context/SiteContentContext.jsx';
import ResponsivePicture from './ResponsivePicture.jsx';

export default function CustomerJourneys() {
  const { openWhatsApp } = useSiteContent();

  return (
    <section className="journeys-section" id="journeys" aria-label="Three Customer Journeys">
      <div className="section-container">
        <div className="section-header">
          <div>
            <span className="micro-label">TAILORED LIGHTING SOLUTIONS</span>
            <h2 className="section-title">Choose Your Journey</h2>
          </div>
          <p className="journeys-lead">
            Whether you are illuminating a home, specifying for a client project, or sourcing bulk
            supply—start with the path built for you.
          </p>
        </div>

        <div className="journeys-grid">
          {CUSTOMER_JOURNEYS.map((journey) => (
            <article className="journey-card" key={journey.id}>
              <div className="journey-media">
                <ResponsivePicture
                  desktopSrc={journey.image}
                  mobileSrc={journey.image}
                  alt={`${journey.title} — ${journey.audience}`}
                />
                <span className="journey-num">{journey.num}</span>
              </div>

              <div className="journey-body">
                <span className="journey-audience">{journey.audience}</span>
                <h3>{journey.title}</h3>
                <p>{journey.description}</p>

                <ul className="journey-points">
                  {journey.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="journey-actions">
                  <Link to={journey.route} className="journey-btn-primary">
                    {journey.ctaLabel}
                  </Link>
                  <button
                    type="button"
                    className="journey-btn-wa"
                    onClick={() => openWhatsApp(journey.whatsappMessage)}
                  >
                    {journey.whatsappLabel} →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
