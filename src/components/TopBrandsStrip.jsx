import React from 'react';

const BRAND_ITEMS = [
  { name: 'Anchor', short: 'A', bg: '#FFFFFF', color: '#D71920', image: '/images/brands/anchor.png' },
  { name: 'Goldmedal', short: 'GM', bg: '#FFFFFF', color: '#191716', image: '/images/brands/goldmedal.png' },
  { name: 'GM Modular', short: 'GM', bg: '#FFFFFF', color: '#D71920', image: '/images/brands/gm.png' },
  { name: 'Penta', short: 'P', bg: '#FFFFFF', color: '#111111', image: '/images/brands/penta.png' },
  { name: 'Havells', short: 'H', bg: '#FFFFFF', color: '#D71920', image: '/images/brands/havells.png' },
  { name: 'Atomberg', short: 'a', bg: '#FFFFFF', color: '#111111', image: '/images/brands/atomberg.png' },
  { name: 'Crompton', short: 'C', bg: '#FFFFFF', color: '#005596', image: '/images/brands/crompton.png' },
  { name: 'Orient', short: 'O', bg: '#F36F21', color: '#FFFFFF', image: '/images/brands/orient.png' },
  { name: 'Usha', short: 'U', bg: '#FFFFFF', color: '#D71920', image: '/images/brands/usha.png' },
  { name: 'Luminous', short: 'L', bg: '#FFFFFF', color: '#0055A5', image: '/images/brands/luminous.png' },
  { name: 'Wipro', short: 'W', bg: '#FFFFFF', color: '#2E3192', image: '/images/brands/wipro.png' },
  { name: 'V-Guard', short: 'VG', bg: '#FFFFFF', color: '#C89B2B', image: '/images/brands/vguard.png' },
  { name: 'Unichef', short: 'UC', bg: '#FFFFFF', color: '#E31E24', image: '/images/brands/unichef.png' },
  { name: 'Eleenova', short: 'E', bg: '#FFFFFF', color: '#004A99', image: '/images/brands/eleenova.png' },
  { name: 'Philips', short: 'P', bg: '#FFFFFF', color: '#0066CC', image: '/images/brands/philips.png' },
  { name: 'Prestige', short: 'Pr', bg: '#FFFFFF', color: '#E31E24', image: '/images/brands/prestige.png' }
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
