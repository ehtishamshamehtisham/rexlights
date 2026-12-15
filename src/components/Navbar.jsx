import React, { useMemo, useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext.jsx';

export default function Navbar() {
  const { products } = useSiteContent();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [navSearch, setNavSearch] = useState('');
  const navigate = useNavigate();

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileProductsOpen(false);
  };
  const closeSearch = () => setSearchOpen(false);

  const searchMatches = useMemo(() => {
    const q = navSearch.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.spec.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [products, navSearch]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = navSearch.trim();
    setSearchOpen(false);
    closeMobile();
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products');
  };

  return (
    <header className="rex-header" id="top">
      {/* Top Utility Bar */}
      <div className="rex-topbar">
        <div className="rex-topbar-inner">
          <span className="rex-topbar-loc">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Troop Bazar, Hyderabad
          </span>
          <span>Mon – Sat · 10:30 AM – 8:30 PM</span>
        </div>
      </div>

      {/* Main Dark Navy Navigation Bar */}
      <div className="rex-navbar">
        <div className="rex-navbar-inner">
          <Link to="/" className="rex-wordmark" aria-label="Rex Lights Home">
            <img
              src="/images/rex-lights-logo.png"
              alt="Rex Lights Wholesale"
              className="rex-navbar-logo"
            />
          </Link>

          <nav className="rex-nav-links" aria-label="Primary Navigation">
            <NavLink to="/" end>HOME</NavLink>
            <div className="rex-nav-dropdown">
              <NavLink to="/products" className="rex-dropdown-trigger">
                CATEGORY ▾
              </NavLink>
              <div className="rex-dropdown-menu" role="menu">
                <span className="rex-dropdown-label">Shop by Category</span>
                <NavLink to="/catalog/luxury-chandeliers">Luxury Chandeliers</NavLink>
                <NavLink to="/catalog/decorative-lights">Decorative Lights</NavLink>
                <NavLink to="/products?q=Wall+Sconce">Wall Sconces</NavLink>
                <NavLink to="/products?q=Pendant">Pendant Lights</NavLink>
                <NavLink to="/catalog/architectural-led">Architectural &amp; LED</NavLink>
                <NavLink to="/products?q=Spotlight">Track &amp; Spotlights</NavLink>
                <NavLink to="/catalog/outdoor-commercial">Outdoor &amp; Commercial</NavLink>
                <NavLink to="/catalog/premium-fans">Premium Fans</NavLink>
                <NavLink to="/catalog/switches-modular">Switches &amp; Modular</NavLink>
                <NavLink to="/products" className="rex-dropdown-all">
                  All Products →
                </NavLink>
              </div>
            </div>
            <NavLink to="/about">ABOUT</NavLink>
            <NavLink to="/gallery">GALLERY</NavLink>
            <NavLink to="/contact">CONTACT</NavLink>
          </nav>

          <div className="rex-nav-right">
            <button
              type="button"
              className="rex-search-btn"
              aria-label="Search"
              aria-expanded={searchOpen}
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setMobileOpen(false);
              }}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
            <button
              className={`mobile-menu-btn ${mobileOpen ? 'is-open' : ''}`}
              type="button"
              aria-label={mobileOpen ? 'Close Menu' : 'Toggle Menu'}
              aria-expanded={mobileOpen}
              onClick={() => {
                setMobileOpen((prev) => !prev);
                setSearchOpen(false);
              }}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>

      {searchOpen && (
        <div className="rex-search-panel">
          <div className="rex-search-panel-inner">
            <form className="rex-search-panel-form" onSubmit={handleSearchSubmit} role="search">
              <input
                type="search"
                placeholder="Search chandeliers, wall sconces, fans, COB lights..."
                value={navSearch}
                onChange={(e) => setNavSearch(e.target.value)}
                autoFocus
                aria-label="Search lighting products"
              />
              <button type="submit" className="rex-search-submit-btn">
                Search
              </button>
              <button
                type="button"
                className="rex-search-close-btn"
                aria-label="Close search"
                onClick={closeSearch}
              >
                ×
              </button>
            </form>

            {searchMatches.length > 0 && (
              <div className="rex-search-results">
                {searchMatches.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/products/${item.slug}`}
                    className="rex-search-result-item"
                    onClick={closeSearch}
                  >
                    <img src={item.image} alt={item.name} />
                    <div>
                      <strong>{item.name}</strong>
                      <span>{item.categoryLabel} · {item.brand}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <form className="mobile-search-form" onSubmit={handleSearchSubmit} role="search">
          <input
            type="search"
            className="nav-search-input"
            placeholder="Search lights..."
            value={navSearch}
            onChange={(e) => setNavSearch(e.target.value)}
            aria-label="Search lighting products"
          />
        </form>
        <nav className="mobile-nav-list" aria-label="Mobile Navigation">
          <NavLink to="/" end onClick={closeMobile}>
            <span className="m-num">01</span>
            <span>Home</span>
            <span className="m-arrow">→</span>
          </NavLink>
          <div className="mobile-nav-group">
            <div className="mobile-nav-group-row">
              <NavLink to="/products" onClick={closeMobile} className="mobile-nav-group-link">
                <span className="m-num">02</span>
                <span>Category</span>
              </NavLink>
              <button
                type="button"
                className={`mobile-accordion-btn ${mobileProductsOpen ? 'is-open' : ''}`}
                aria-label="Toggle Products categories"
                aria-expanded={mobileProductsOpen}
                onClick={() => setMobileProductsOpen((prev) => !prev)}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            </div>
            {mobileProductsOpen && (
              <div className="mobile-subnav">
                <NavLink to="/catalog/luxury-chandeliers" onClick={closeMobile}>Luxury Chandeliers</NavLink>
                <NavLink to="/catalog/decorative-lights" onClick={closeMobile}>Decorative Lights</NavLink>
                <NavLink to="/products?q=Wall+Sconce" onClick={closeMobile}>Wall Sconces</NavLink>
                <NavLink to="/products?q=Pendant" onClick={closeMobile}>Pendant Lights</NavLink>
                <NavLink to="/catalog/architectural-led" onClick={closeMobile}>Architectural &amp; LED</NavLink>
                <NavLink to="/products?q=Spotlight" onClick={closeMobile}>Track &amp; Spotlights</NavLink>
                <NavLink to="/catalog/outdoor-commercial" onClick={closeMobile}>Outdoor &amp; Commercial</NavLink>
                <NavLink to="/catalog/premium-fans" onClick={closeMobile}>Premium Fans</NavLink>
                <NavLink to="/catalog/switches-modular" onClick={closeMobile}>Switches &amp; Modular</NavLink>
                <NavLink to="/products" onClick={closeMobile} className="mobile-subnav-all">
                  All Products →
                </NavLink>
              </div>
            )}
          </div>
          <NavLink to="/about" onClick={closeMobile}>
            <span className="m-num">03</span>
            <span>About</span>
            <span className="m-arrow">→</span>
          </NavLink>
          <NavLink to="/gallery" onClick={closeMobile}>
            <span className="m-num">04</span>
            <span>Gallery</span>
            <span className="m-arrow">→</span>
          </NavLink>
          <NavLink to="/contact" onClick={closeMobile}>
            <span className="m-num">05</span>
            <span>Contact</span>
            <span className="m-arrow">→</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
