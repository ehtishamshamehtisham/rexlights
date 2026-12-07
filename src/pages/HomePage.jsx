import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSiteContent } from '../context/SiteContentContext.jsx';
import ResponsivePicture from '../components/ResponsivePicture.jsx';
import MediaShowcase from '../components/MediaShowcase.jsx';
import ShopBySpace from '../components/ShopBySpace.jsx';
import InstagramShowcase from '../components/InstagramShowcase.jsx';
import FaqAndReviews from '../components/FaqAndReviews.jsx';

gsap.registerPlugin(ScrollTrigger);

const BRAND_LOGOS = {
  Havells: (
    <svg viewBox="0 0 140 36" className="brand-svg" aria-label="Havells">
      <text x="70" y="25" textAnchor="middle" fill="#D71920" fontFamily="Syne, sans-serif" fontWeight="800" fontSize="20" letterSpacing="1">HAVELLS</text>
    </svg>
  ),
  Legrand: (
    <svg viewBox="0 0 140 36" className="brand-svg" aria-label="Legrand">
      <text x="70" y="25" textAnchor="middle" fill="#E30613" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="20" letterSpacing="0.5">legrand</text>
    </svg>
  ),
  Crompton: (
    <svg viewBox="0 0 140 36" className="brand-svg" aria-label="Crompton">
      <text x="70" y="25" textAnchor="middle" fill="#005596" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="18" letterSpacing="0.3">Crompton</text>
    </svg>
  ),
  Wipro: (
    <svg viewBox="0 0 140 36" className="brand-svg" aria-label="Wipro">
      <text x="70" y="25" textAnchor="middle" fill="#2E3192" fontFamily="Syne, sans-serif" fontWeight="700" fontSize="19" letterSpacing="0.8">WIPRO</text>
    </svg>
  ),
  Anchor: (
    <svg viewBox="0 0 140 36" className="brand-svg" aria-label="Anchor">
      <text x="70" y="25" textAnchor="middle" fill="#C8102E" fontFamily="Syne, sans-serif" fontWeight="800" fontSize="19" letterSpacing="1">ANCHOR</text>
    </svg>
  ),
  Orient: (
    <svg viewBox="0 0 140 36" className="brand-svg" aria-label="Orient">
      <text x="70" y="25" textAnchor="middle" fill="#F36F21" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="19" letterSpacing="0.5">orient</text>
    </svg>
  ),
  Goldmedal: (
    <svg viewBox="0 0 140 36" className="brand-svg" aria-label="Goldmedal">
      <text x="70" y="25" textAnchor="middle" fill="#191716" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="17" letterSpacing="0.3">Goldmedal</text>
    </svg>
  )
};

export default function HomePage() {
  const {
    content,
    products,
    categories,
    brands: brandFilters,
    openInquiry,
    openQuickView,
    toggleSaved,
    isSaved,
    openWhatsApp
  } = useSiteContent();
  const { hero, cosmicAbout, brands, highlights, brand } = content;

  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All Brands');
  const [sortBy, setSortBy] = useState('featured');
  const [custName, setCustName] = useState('');
  const [custType, setCustType] = useState('Home / Villa Lighting');
  const [custMsg, setCustMsg] = useState('');

  const pageRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      heroTl
        .fromTo(
          '.cell-word-left .display-word',
          { x: -45, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.85 }
        )
        .fromTo(
          '.cell-word-right .display-word',
          { x: 45, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.85 },
          '<'
        )
        .fromTo(
          '.cell-word-center .display-word',
          { y: 24, scale: 0.94, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.85 },
          '-=0.55'
        )
        .fromTo(
          '.hero-grid .cell-photo img',
          { scale: 1.14, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.95, stagger: 0.08, ease: 'power2.out' },
          '-=0.7'
        )
        .fromTo(
          '.hero-grid .cell-copy, .hero-grid .stat-row, .hero-grid .orbital-btn',
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.07 },
          '-=0.65'
        );

      // Animated count-up for hero stats (1K+, 14+, 20K+)
      document.querySelectorAll('.stat-num').forEach((el) => {
        const raw = (el.dataset.target || el.textContent || '').trim();
        const isK = /k/i.test(raw);
        const hasPlus = /\+/.test(raw);
        const baseNum = parseFloat(raw.replace(/[^0-9.]/g, '')) || 0;
        const target = isK ? baseNum * 1000 : baseNum;
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.8,
          delay: 0.35,
          ease: 'power2.out',
          onUpdate: () => {
            const current = Math.round(counter.val);
            if (isK && current >= target) {
              el.textContent = `${baseNum}K${hasPlus ? '+' : ''}`;
            } else {
              el.textContent = `${current.toLocaleString('en-IN')}${hasPlus ? '+' : ''}`;
            }
          }
        });
      });

      // Smooth scroll-linked parallax inside the hero (desktop only so mobile text stays centered)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 721px)', () => {
        gsap.to('.hero-grid .cell-photo img', {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-editorial',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.1
          }
        });

        gsap.to('.cell-word-left .display-word', {
          x: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-editorial',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.1
          }
        });

        gsap.to('.cell-word-right .display-word', {
          x: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-editorial',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.1
          }
        });
      });

      gsap.fromTo(
        '.cosmic-headline span',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cosmic-quote-wrap',
            start: 'top 82%',
            once: true
          }
        }
      );

      gsap.to('.floating-chandelier', {
        y: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: '.cosmic-intro-grid',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2
        }
      });

      gsap.fromTo(
        '.artisan-portrait, .intro-story',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.intro-bottom-row',
            start: 'top 82%',
            once: true
          }
        }
      );

      gsap.fromTo(
        '.journey-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.journeys-grid',
            start: 'top 84%',
            once: true
          }
        }
      );

      gsap.fromTo(
        '.product-card',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.catalog-grid',
            start: 'top 84%',
            once: true
          }
        }
      );

      gsap.fromTo(
        '.media-frame',
        { y: 30, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.75,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.media-grid',
            start: 'top 84%',
            once: true
          }
        }
      );

      gsap.fromTo(
        '.brand-pill, .highlight-card',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.brands-section',
            start: 'top 82%',
            once: true
          }
        }
      );

      gsap.fromTo(
        '.contact-info, .inquiry-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-grid',
            start: 'top 84%',
            once: true
          }
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchBrand = selectedBrand === 'All Brands' || item.brand === selectedBrand;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q);
      return matchCat && matchBrand && matchSearch;
    });

    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'newest') {
      return [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }
    return [...list].sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
  }, [products, activeCategory, selectedBrand, searchQuery, sortBy]);

  const handleQuickInquiry = (e) => {
    e.preventDefault();
    const text = `Hello ${brand.name}! My name is ${custName.trim()}.\nRequirement: ${custType}${
      custMsg.trim() ? `\nDetails: ${custMsg.trim()}` : ''
    }`;
    openWhatsApp(text);
  };

  return (
    <main ref={pageRef}>
      {/* SECTION 1: EDITORIAL HERO BENTO GRID (Reference 1) */}
      <section className="hero-editorial" aria-label="Luxury Lights Collections">
        <div className="hero-grid">
          <div className="grid-cell cell-word cell-word-left">
            <h1 className="display-word">{hero.wordLeft}</h1>
          </div>
          <div className="grid-cell cell-photo cell-photo-pendants">
            <ResponsivePicture
              desktopSrc={hero.images.pendants}
              mobileSrc={hero.images.pendants}
              alt="Hanging pendant lights with warm indoor glow"
              loading="eager"
            />
          </div>
          <div className="grid-cell cell-word cell-word-right">
            <span className="display-word" aria-hidden="true">
              {hero.wordRight}
            </span>
          </div>

          <div className="grid-cell cell-photo cell-photo-cage">
            <ResponsivePicture
              desktopSrc={hero.images.cageLamp}
              mobileSrc={hero.images.cageLamp}
              alt="Warm vintage wire-cage Edison table lamp"
              loading="eager"
            />
          </div>
          <div className="grid-cell cell-word cell-word-center">
            <span className="display-word">{hero.wordCenter}</span>
          </div>
          <div className="grid-cell cell-photo cell-photo-edison">
            <ResponsivePicture
              desktopSrc={hero.images.edisonBulb}
              mobileSrc={hero.images.edisonBulb}
              alt="Minimalist hanging Edison filament bulb"
              loading="eager"
            />
          </div>

          <div className="grid-cell cell-word cell-product-copy">
            <span className="display-word">{hero.productBlurb}</span>
          </div>
          <div className="grid-cell cell-photo cell-photo-tripod">
            <ResponsivePicture
              desktopSrc={hero.images.tripodLamp}
              mobileSrc={hero.images.tripodLamp}
              alt="Warm wooden tripod table lamp and ambient lighting"
            />
          </div>
          <div className="grid-cell cell-word cell-stats">
            <span className="display-word">{hero.onlyWord || 'ONLY'}</span>
          </div>

          <div className="grid-cell cell-photo cell-photo-dome">
            <ResponsivePicture
              desktopSrc={hero.images.domeLamp}
              mobileSrc={hero.images.domeLamp}
              alt="Sculptural warm ambient table lamp"
            />
          </div>
          <div className="grid-cell cell-word cell-about-copy">
            <span className="display-word">{hero.atWord || 'AT'}</span>
          </div>
          <div className="grid-cell cell-photo cell-cta">
            <ResponsivePicture
              desktopSrc="/images/hero-grand-chandelier.jpg"
              mobileSrc="/images/hero-grand-chandelier.jpg"
              alt="Grand crystal chandelier"
            />
          </div>
        </div>
      </section>

      {/* SHOWROOM REEL MARQUEE (Right below Hero) */}
      <MediaShowcase />

      {/* INSTAGRAM & IMPACT METRICS (Right below Reel) */}
      <InstagramShowcase />

      {/* SECTION 3: SIGNATURE COLLECTIONS (Asymmetric Bento Mosaic) */}
      <section className="collections-section" id="collections">
        <div className="section-container" id="catalog">
          <div className="section-header">
            <div>
              <span className="micro-label">CURATED CATALOG</span>
              <h2 className="section-title">Signature Collections</h2>
            </div>
            <Link to="/catalog" className="text-link" style={{ color: '#b26334' }}>
              View Full Catalog →
            </Link>
          </div>

          <div className="bento-mosaic-grid">
            {categories
              .filter((cat) => cat.id !== 'all')
              .map((cat, idx) => {
                const leadProduct = products.find((p) => p.category === cat.id) || products[0];
                return (
                  <Link
                    key={cat.id}
                    to={`/catalog/${cat.slug}`}
                    className={`bento-tile bento-tile-${idx + 1}`}
                    aria-label={`Explore ${cat.label}`}
                  >
                    <ResponsivePicture
                      desktopSrc={leadProduct.image}
                      mobileSrc={leadProduct.imageSmall}
                      alt={cat.label}
                    />
                    <div className="bento-tile-overlay">
                      <span className="bento-tile-sub">0{idx + 1}</span>
                      <h3>{cat.label}</h3>
                      <span className="bento-tile-cta">Explore →</span>
                    </div>
                  </Link>
                );
              })}
          </div>
        </div>
      </section>

      {/* SECTION 5: BRANDS & HIGHLIGHTS (Right after Signature Collections) */}
      <section className="brands-section" id="inspiration">
        <div className="section-container">
          <div className="brands-header">
            <span className="micro-label">AUTHORIZED DEALER &amp; WHOLESALER</span>
            <h2 className="section-title">Trusted Electrical &amp; Lighting Brands</h2>
          </div>

          <div className="brands-strip">
            {brands.map((b) => (
              <div className="brand-pill" key={b}>
                {BRAND_LOGOS[b] || b}
              </div>
            ))}
          </div>

          <div className="highlights-grid">
            {highlights.map((hl) => (
              <div className="highlight-card" key={hl.num}>
                <span className="highlight-num">{hl.num}</span>
                <h3>{hl.title}</h3>
                <p>{hl.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2C: SHOP BY SPACE (Phase 2 Discovery) */}
      <ShopBySpace />

      {/* COSMIC EDITORIAL INTRO & ABOUT */}
      <section className="cosmic-about" id="sky-intro">
        <div className="starfield" aria-hidden="true" />

        <div className="cosmic-container">
          <div className="cosmic-quote-wrap">
            <h2 className="cosmic-headline">
              <span className="line-1">
                {cosmicAbout.line1Before}
                <span className="moon-o" aria-hidden="true" />
                {cosmicAbout.line1After}
              </span>
              <span className="line-2">{cosmicAbout.line2}</span>
              <span className="line-3">{cosmicAbout.line3}</span>
            </h2>
          </div>

          <div className="cosmic-intro-grid" id="about">
            <div className="intro-label-col">
              <span className="micro-label">{cosmicAbout.introLabel}</span>
            </div>

            <div className="intro-main-col">
              <div className="intro-top-row">
                <h3 className="serif-title">{cosmicAbout.title}</h3>
                <div className="floating-chandelier">
                  <ResponsivePicture
                    desktopSrc={cosmicAbout.chandelierImage}
                    mobileSrc={cosmicAbout.chandelierImage}
                    alt="Modern sculptural geometric chandelier"
                  />
                </div>
              </div>

              <div className="intro-bottom-row">
                <div className="artisan-portrait">
                  <ResponsivePicture
                    desktopSrc={cosmicAbout.artisanImage}
                    mobileSrc={cosmicAbout.artisanImage}
                    alt="Cascading glass orb pendant lighting installation"
                  />
                </div>
                <div className="intro-story">
                  <p>{cosmicAbout.story}</p>
                  <div className="intro-meta">
                    <span>
                      Est. {brand.established} · Troop Bazar, Hyderabad
                    </span>
                    <a
                      href={brand.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      {brand.instagramHandle} on Instagram ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GOOGLE REVIEWS & FAQ */}
      <FaqAndReviews />

      {/* SECTION 6: SHOWROOM & QUICK INQUIRY */}
      <section className="contact-section" id="contact">
        <div className="section-container contact-grid">
          <div className="contact-info">
            <span className="micro-label">VISIT OUR SHOWROOM</span>
            <h2 className="section-title">Illuminate Your Space</h2>
            <p className="contact-lead">
              Visit Rex Lights in the heart of Hyderabad’s lighting hub or send us your
              requirements for a fast quote.
            </p>

            <ul className="contact-list">
              <li>
                <span className="c-label">Showroom</span>
                <span>{brand.location}</span>
              </li>
              <li>
                <span className="c-label">Phone / WhatsApp</span>
                <a href={`tel:${brand.phone.replace(/\s+/g, '')}`}>{brand.phone}</a>
              </li>
              <li>
                <span className="c-label">Instagram</span>
                <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer">
                  {brand.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <form className="inquiry-card" onSubmit={handleQuickInquiry}>
            <h3>Request a Quote</h3>
            <p>Sends directly to our WhatsApp desk for a quick response.</p>
            <div className="form-group">
              <label htmlFor="custName">Your Name</label>
              <input
                id="custName"
                type="text"
                placeholder="e.g. Aarav Sharma"
                value={custName}
                onChange={(e) => setCustName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="custType">Requirement Type</label>
              <select
                id="custType"
                value={custType}
                onChange={(e) => setCustType(e.target.value)}
              >
                <option value="Home / Villa Lighting">Home / Villa Lighting</option>
                <option value="Chandeliers & Decorative">Chandeliers &amp; Decorative</option>
                <option value="Commercial / Office Project">Commercial / Office Project</option>
                <option value="Wholesale Electricals">Wholesale Electricals</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="custMsg">Message / Product Interest</label>
              <textarea
                id="custMsg"
                rows={3}
                placeholder="Tell us what fixtures or quantities you need..."
                value={custMsg}
                onChange={(e) => setCustMsg(e.target.value)}
              />
            </div>
            <button type="submit" className="btn-submit">
              Send via WhatsApp
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
