import React from 'react';

const REEL_ITEMS = [
  {
    id: 'r1',
    src: '/videos/rex-lights-reel.mp4',
    tag: 'Showroom Reel',
    title: 'Chandeliers & Crystal Drops'
  },
  {
    id: 'r2',
    src: '/videos/rex-lights-reel-2.mp4',
    tag: 'Troop Bazar',
    title: 'Live Lighting Displays'
  },
  {
    id: 'r3',
    src: '/videos/rex-lights-reel-3.mp4',
    tag: 'Architectural',
    title: 'Warm 3000K Ambience'
  },
  {
    id: 'r4',
    src: '/videos/rex-lights-reel.mp4',
    tag: 'Rex Lights',
    title: 'Wholesale & Retail Hub'
  }
];

export default function MediaShowcase() {
  const trackItems = [...REEL_ITEMS, ...REEL_ITEMS];

  return (
    <section className="reel-section" aria-label="Rex Lights Showroom Reels">
      <div className="reel-marquee-viewport">
        <div className="reel-marquee-track">
          {trackItems.map((item, idx) => (
            <div className="reel-card" key={`${item.id}-${idx}`}>
              <video
                src={item.src}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
              <div className="reel-card-overlay">
                <span className="reel-tag">{item.tag}</span>
                <p>{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
