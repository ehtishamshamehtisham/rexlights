import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { IconButton } from '@astryxdesign/core/IconButton';
import { useSiteContent } from '../context/SiteContentContext.jsx';

export default function TrendingNow({
  title = 'Trending Right Now',
  reverse = false,
  gridMode = false
}) {
  const { products } = useSiteContent();
  const trackRef = useRef(null);

  const trendingSlugs = new Set(products.slice(0, 10).map((p) => p.slug));
  const orderedProducts = reverse
    ? [...products]
        .filter((p) => !trendingSlugs.has(p.slug))
        .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
    : products;

  const items = gridMode ? orderedProducts.slice(0, 8) : orderedProducts.slice(0, 10);

  const scrollByCards = (direction) => {
    if (!trackRef.current) return;
    const container = trackRef.current;
    const amount = container.clientWidth * 0.8;
    container.scrollBy({
      left: direction * amount,
      behavior: 'smooth'
    });
  };

  return (
    <section className="rex-trending-section" aria-label={title}>
      <div className="rex-trending-container">
        <div className="rex-trending-header">
          <h2>{title}</h2>
        </div>

        {gridMode ? (
          <div className="rex-top-selling-grid">
            {items.map((item) => (
              <Link
                key={item.slug}
                to={`/products/${item.slug}`}
                className="rex-trending-card"
              >
                <div className="rex-trending-media">
                  <img src={item.image} alt={item.name} loading="lazy" />
                </div>
                <div className="rex-trending-info">
                  <h3>{item.name}</h3>
                  <p>{item.spec}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rex-trending-carousel">
            <IconButton
              type="button"
              variant="ghost"
              className="rex-carousel-arrow rex-arrow-left"
              label={`Previous ${title}`}
              aria-label={`Previous ${title}`}
              onClick={() => scrollByCards(-1)}
              icon={
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              }
            />

            <div className="rex-trending-track" ref={trackRef}>
              {items.map((item) => (
                <Link
                  key={item.slug}
                  to={`/products/${item.slug}`}
                  className="rex-trending-card"
                >
                  <div className="rex-trending-media">
                    <img src={item.image} alt={item.name} loading="lazy" />
                  </div>
                  <div className="rex-trending-info">
                    <h3>{item.name}</h3>
                    <p>{item.spec}</p>
                  </div>
                </Link>
              ))}
            </div>

            <IconButton
              type="button"
              variant="ghost"
              className="rex-carousel-arrow rex-arrow-right"
              label="Next trending products"
              aria-label="Next trending products"
              onClick={() => scrollByCards(1)}
              icon={
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              }
            />
          </div>
        )}
      </div>
    </section>
  );
}
