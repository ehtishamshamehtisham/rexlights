import React from 'react';
import { Link } from 'react-router-dom';

export default function BrandCard({ brand }) {
  const isElectrical = brand.division === 'electrical';

  return (
    <Link
      to={`/brands/${brand.division}/${brand.slug}`}
      className={`brand-dir-card ${isElectrical ? 'brand-dir-card-electrical' : 'brand-dir-card-lighting'}`}
      aria-label={`Explore ${brand.name}`}
    >
      <div className={`brand-logo-plate ${isElectrical ? 'plate-white' : 'plate-dark'}`}>
        <span className="brand-monogram" aria-hidden="true">
          {brand.monogram}
        </span>
        <span className="brand-plate-name">{brand.name}</span>
      </div>

      <div className="brand-dir-body">
        <p className="brand-dir-tagline">{brand.tagline}</p>

        <div className="brand-cat-pills">
          {brand.categories.slice(0, 3).map((cat) => (
            <span key={cat} className="brand-cat-pill">
              {cat}
            </span>
          ))}
        </div>

        <span className="brand-dir-cta">View Brand &amp; Products →</span>
      </div>
    </Link>
  );
}
