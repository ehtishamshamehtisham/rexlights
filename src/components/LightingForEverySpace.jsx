import React from 'react';
import { Link } from 'react-router-dom';

const SPACE_ITEMS = [
  {
    title: 'Living Room',
    image: '/images/space-living-room.jpg',
    to: '/rooms/living-room-lighting',
    featured: true
  },
  {
    title: 'Bedroom',
    image: '/images/space-bedroom.jpg',
    to: '/rooms/bedroom-lighting'
  },
  {
    title: 'Dining Room',
    image: '/images/space-dining-room.jpg',
    to: '/rooms/dining-room-lighting'
  },
  {
    title: 'Hotel',
    image: '/images/space-hotel.jpg',
    to: '/catalog/luxury-chandeliers'
  },
  {
    title: 'Commercial Spaces',
    image: '/images/space-commercial.jpg',
    to: '/catalog/architectural-led'
  }
];

export default function LightingForEverySpace() {
  return (
    <section className="rex-every-space-section" aria-label="Lighting for Every Space">
      <div className="rex-trending-container">
        <div className="rex-trending-header">
          <h2>Lighting for Every Space</h2>
        </div>

        <div className="rex-every-space-grid">
          {SPACE_ITEMS.map((space) => (
            <Link
              key={space.title}
              to={space.to}
              className={`rex-space-tile ${space.featured ? 'rex-space-featured' : ''}`}
            >
              <img src={space.image} alt={space.title} loading="lazy" />
              <div className="rex-space-tile-overlay">
                <h3>{space.title}</h3>
                <span>Explore →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
