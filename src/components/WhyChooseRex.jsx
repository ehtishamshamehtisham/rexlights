import React from 'react';

const REASONS = [
  {
    num: '01',
    title: 'Multiple lighting and electrical categories',
    desc: 'Chandeliers, decorative fixtures, architectural LEDs, outdoor lights, fans, and modular switches under one roof.'
  },
  {
    num: '02',
    title: 'Wholesale enquiries',
    desc: 'Direct Troop Bazar wholesale pricing and bulk supply support for contractors, builders, and projects.'
  },
  {
    num: '03',
    title: 'Designer collections',
    desc: 'Curated crystal, brass, and modern luminaires tailored for luxury residences, villas, and hospitality.'
  },
  {
    num: '04',
    title: 'Showroom assistance',
    desc: 'Hands-on guidance and live lighting demonstrations at our Troop Bazar, Koti flagship showroom.'
  }
];

export default function WhyChooseRex() {
  return (
    <section className="rex-why-section" aria-label="Why Choose Rex Lights">
      <div className="rex-trending-container">
        <div className="rex-trending-header">
          <h2>Why Choose Rex Lights</h2>
        </div>

        <div className="rex-why-grid">
          {REASONS.map((item) => (
            <div className="rex-why-card" key={item.num}>
              <span className="rex-why-num">{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
