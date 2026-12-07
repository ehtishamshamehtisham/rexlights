import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext.jsx';
import ResponsivePicture from '../components/ResponsivePicture.jsx';

export default function CatalogPage({ mode = 'catalog' }) {
  const { category, slug } = useParams();
  const [searchParams] = useSearchParams();
  const {
    products,
    categories,
    brands,
    openInquiry,
    openQuickView,
    toggleSaved,
    isSaved
  } = useSiteContent();

  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') || '');
  const [selectedBrand, setSelectedBrand] = useState('All Brands');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const activeFilter = category || 'all';

  const list = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = products.filter((p) => {
      const matchCat = activeFilter === 'all' || p.category === activeFilter;
      const matchBrand = selectedBrand === 'All Brands' || p.brand === selectedBrand;
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchBrand && matchSearch;
    });

    if (sortBy === 'name-asc') {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'newest') {
      return [...filtered].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }
    return [...filtered].sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
  }, [products, activeFilter, selectedBrand, searchQuery, sortBy]);

  if (slug) {
    const product = products.find((p) => p.slug === slug) || products[0];
    return (
      <main className="collections-section">
        <div className="section-container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb" style={{ color: '#5e554e' }}>
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/products">Products</Link>
            <span aria-hidden="true">/</span>
            <span>{product.name}</span>
          </nav>

          <div className="contact-grid" style={{ marginTop: '1.5rem' }}>
            <div className="card-media" style={{ borderRadius: '10px', overflow: 'hidden' }}>
              <ResponsivePicture
                desktopSrc={product.image}
                mobileSrc={product.imageSmall}
                alt={product.name}
                loading="eager"
              />
            </div>
            <div>
              <span className="micro-label">
                {product.categoryLabel} · {product.brand}
              </span>
              <h1 className="section-title">{product.name}</h1>
              <p className="contact-lead" style={{ color: '#5e554e' }}>
                {product.description}
              </p>
              <p className="spec" style={{ marginBottom: '2rem', fontSize: '0.9rem' }}>
                Specification: {product.spec}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <button
                  type="button"
                  className="btn-submit"
                  style={{ maxWidth: '260px' }}
                  onClick={() => openInquiry(product.name)}
                >
                  Request Quote on WhatsApp
                </button>
                <button
                  type="button"
                  className={`save-pill-btn ${isSaved(product.slug) ? 'saved' : ''}`}
                  style={{ padding: '0.85rem 1.35rem' }}
                  onClick={() => toggleSaved(product.slug)}
                >
                  {isSaved(product.slug) ? '✓ Saved in List' : '+ Save to List'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="collections-section">
      <div className="section-container">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb" style={{ color: '#5e554e' }}>
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>{mode === 'products' ? 'Products' : 'Catalog'}</span>
        </nav>

        <div className="section-header">
          <div>
            <span className="micro-label">REX LIGHTS · {list.length} PRODUCTS</span>
            <h1 className="section-title">Lighting &amp; Electrical Products</h1>
          </div>
          <div className="filter-pills">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={cat.slug === 'all' ? '/products' : `/catalog/${cat.slug}`}
                className={`filter-pill ${activeFilter === cat.slug ? 'active' : ''}`}
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="catalog-controls">
          <input
            type="search"
            className="catalog-search"
            placeholder="Search chandeliers, fans, switches, brands..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search products"
          />
          <select
            className="catalog-select"
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            aria-label="Filter by brand"
          >
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          <select
            className="catalog-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
          >
            <option value="featured">Sort: Featured</option>
            <option value="newest">Sort: Newest</option>
            <option value="name-asc">Sort: Name (A–Z)</option>
          </select>
        </div>

        {list.length === 0 ? (
          <div className="catalog-empty">
            <p style={{ marginBottom: '1rem' }}>
              No matching products found. Try clearing your search or brand filter.
            </p>
            <button
              type="button"
              className="filter-pill active"
              onClick={() => {
                setSearchQuery('');
                setSelectedBrand('All Brands');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="catalog-grid">
            {list.map((item) => (
              <article className="product-card" key={item.slug}>
                <div
                  className="card-media"
                  style={{ cursor: 'pointer' }}
                  onClick={() => openQuickView(item)}
                >
                  <ResponsivePicture
                    desktopSrc={item.image}
                    mobileSrc={item.imageSmall}
                    alt={item.name}
                  />
                  <span className="card-tag">{item.categoryLabel}</span>
                </div>
                <div className="card-body">
                  <h3>
                    <Link to={`/products/${item.slug}`}>{item.name}</Link>
                  </h3>
                  <p>{item.description}</p>
                  <div className="card-footer">
                    <span className="spec">{item.spec}</span>
                    <Link to={`/products/${item.slug}`} className="quote-link">
                      Quick View →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
