import React from 'react';

const BRAND_ITEMS = [
  { name: 'Orient', short: 'O', bg: '#F36F21', color: '#FFFFFF', image: '/images/brands/orient.png' },
  { name: 'Legrand', short: 'L', bg: '#FFFFFF', color: '#E31E24', image: '/images/brands/legrand.png' },
  { name: 'GM Modular', short: 'GM', bg: '#D71920', color: '#FFFFFF', image: '/images/brands/gm.png' },
  { name: 'Wipro', short: 'W', bg: '#FFFFFF', color: '#2E3192', image: '/images/brands/wipro.jpg' },
  { name: 'Anchor', short: 'A', bg: '#FFFFFF', color: '#D71920', image: '/images/brands/anchor.avif' },
  { name: 'Goldmedal', short: 'GM', bg: '#D71920', color: '#FFFFFF', image: '/images/brands/goldmedal.jpg' },
  { name: 'Crompton', short: 'C', bg: '#FFFFFF', color: '#005596', image: '/images/brands/crompton.png' },
  { name: 'Luminous', short: 'L', bg: '#1D3589', color: '#FFFFFF', image: '/images/brands/luminous.jpg' },
  { name: 'L & T', short: 'LT', bg: '#004B87', color: '#FFFFFF', image: '/images/brands/lt.png' },
  { name: 'Finolex', short: 'F', bg: '#FFFFFF', color: '#008FD5', image: '/images/brands/finolex.jpg' }
];

export default function TopBrandsStrip() {
  const track = [...BRAND_ITEMS, ...BRAND_ITEMS];

  return (
    <section className="rex-top-brands-section" aria-label="Top Brands">
      <div className="rex-top-brands-inner">
        <div className="rex-top-brands-left">
          <h2>Top Brands</h2>
        </div>

        <div className="rex-top-brands-marquee">
          <div className="rex-top-brands-track">
            {track.map((b, idx) => (
              <div
                className="rex-brand-round-item"
                key={`${b.name}-${idx}`}
                title={b.name}
              >
                <span
                  className="rex-brand-circle"
                  style={{ background: b.bg, color: b.color }}
                >
                  {b.image ? (
                    <img src={b.image} alt={b.name} className="rex-brand-circle-img" />
                  ) : (
                    b.short
                  )}
                </span>
                <span className="rex-brand-sub">{b.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
