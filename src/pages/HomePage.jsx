import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TopBrandsStrip from '../components/TopBrandsStrip.jsx';
import TrendingNow from '../components/TrendingNow.jsx';
import LightingForEverySpace from '../components/LightingForEverySpace.jsx';
import ShowroomShowcase from '../components/ShowroomShowcase.jsx';
import WhyChooseRex from '../components/WhyChooseRex.jsx';
import GoogleReviewsStrip from '../components/GoogleReviewsStrip.jsx';
import FaqAndReviews from '../components/FaqAndReviews.jsx';
import { useSiteContent } from '../context/SiteContentContext.jsx';

const HERO_VIDEOS_DESKTOP = [
  {
    src: '/videos/Video Project 5.mp4',
    label: 'Living Room Chandelier Showcase'
  },
  {
    src: '/videos/Video Project 6.mp4',
    label: 'Dining Room Wave Pendant'
  },
  {
    src: '/videos/Video Project 7.mp4',
    label: 'Architectural Brass Sconce'
  },
  {
    src: '/videos/Video Project 8.mp4',
    label: 'Double-Height Foyer Cascade'
  }
];

const HERO_VIDEOS_MOBILE = [
  { src: '/videos/mobile-hero-1.mp4', label: 'Mobile Showcase 1' },
  { src: '/videos/Video Project m1.mp4', label: 'Mobile Showcase 2' },
  { src: '/videos/Video Project m2.mp4', label: 'Mobile Showcase 3' },
  { src: '/videos/Video Project m3.mp4', label: 'Mobile Showcase 4' },
  { src: '/videos/Video Project m4.mp4', label: 'Mobile Showcase 5' },
  { src: '/videos/Video Project m5.mp4', label: 'Mobile Showcase 6' },
  { src: '/videos/mobile-hero-2.mp4', label: 'Mobile Showcase 7' }
];

const SHOP_CATEGORIES = [
  {
    title: 'Luxury Chandeliers',
    image: '/images/imperial-palace-crystal-chandelier.jpg',
    to: '/catalog/luxury-chandeliers'
  },
  {
    title: 'Decorative Lights',
    image: '/images/golden-feather-led-pendant.jpg',
    to: '/catalog/decorative-lights'
  },
  {
    title: 'Wall & Indoor Lights',
    image: '/images/crystal-butterfly-gold-wall-sconce.jpg',
    to: '/catalog/decorative-lights'
  },
  {
    title: 'Architectural & LED',
    image: '/images/magnetic-cob-track-light.jpg',
    to: '/catalog/architectural-led'
  },
  {
    title: 'Outdoor & Commercial',
    image: '/images/architectural-gate-pillar-light.jpg',
    to: '/catalog/outdoor-commercial'
  },
  {
    title: 'Premium Fans',
    image: '/images/walnut-wood-ceiling-fan.jpg',
    to: '/catalog/premium-fans'
  },
  {
    title: 'Switches & Modular',
    image: '/images/graphite-modular-switch-socket.png',
    to: '/catalog/switches-modular'
  },
  {
    title: 'Designer Lamps & Accessories',
    image: '/images/amber-glass-dome-pendant.jpg',
    to: '/products'
  }
];

export default function HomePage() {
  const { content, openWhatsApp } = useSiteContent();
  const [isMobile, setIsMobile] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const videoRefs = useRef([]);
  const pageRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !pageRef.current) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from('.rex-cat-card', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.rex-shop-cat-grid',
          start: 'top 85%',
          once: true
        }
      });

      gsap.from('.rex-feature-banner', {
        scale: 0.97,
        opacity: 0,
        duration: 0.85,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.rex-feature-banner-section',
          start: 'top 85%',
          once: true
        }
      });

      gsap.from('.rex-space-tile', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.rex-every-space-section',
          start: 'top 82%',
          once: true
        }
      });

      gsap.utils
        .toArray(
          '.rex-trending-section, .rex-showroom-section, .rex-why-section, .faq-reviews-section, .rex-wa-cta-section'
        )
        .forEach((section) => {
          gsap.from(section, {
            y: 32,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true
            }
          });
        });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(max-width: 640px)');
    const sync = () => {
      setIsMobile(mq.matches);
      setActiveIdx(0);
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const heroVideos = isMobile ? HERO_VIDEOS_MOBILE : HERO_VIDEOS_DESKTOP;

  useEffect(() => {
    const activeVideo = videoRefs.current[activeIdx];
    if (activeVideo) {
      activeVideo.currentTime = 0;
      activeVideo.play().catch(() => {});
    }
  }, [activeIdx, isMobile]);

  const handleEnded = () => {
    setActiveIdx((prev) => (prev + 1) % heroVideos.length);
  };

  return (
    <main ref={pageRef} style={{ background: '#ffffff' }}>
      {/* 1. HERO VIDEO SHOWCASE */}
      <section className="rex-hero-video-section" aria-label="Rex Lights Hero Showcase">
        {heroVideos.map((vid, idx) => (
          <video
            key={vid.src}
            ref={(el) => {
              videoRefs.current[idx] = el;
            }}
            src={vid.src}
            autoPlay={idx === 0}
            muted
            playsInline
            preload="auto"
            onEnded={idx === activeIdx ? handleEnded : undefined}
            className={`rex-hero-video ${activeIdx === idx ? 'is-active' : ''}`}
          />
        ))}

        <div className="rex-hero-scrim" aria-hidden="true" />

        <div className="rex-hero-content">
          <span className="rex-hero-eyebrow">DESIGN THAT ILLUMINATES</span>
          <h1 className="rex-hero-title">
            LIGHTING IS
            <br />
            THE JEWEL OF
            <br />
            YOUR HOME
          </h1>
          <p className="rex-hero-sub">
            Exquisite chandeliers, architectural LEDs &amp; bespoke fixtures — Troop Bazar, Hyderabad.
          </p>
          <Link to="/products" className="rex-hero-cta">
            EXPLORE COLLECTIONS
          </Link>
        </div>
      </section>

      {/* 1B. TOP BRANDS (Left Heading + Left-to-Right Moving Logos) */}
      <TopBrandsStrip />

      {/* 2. SHOP BY CATEGORY (8 Portrait Cards) */}
      <section className="rex-shop-cat-section" aria-label="Shop by Category">
        <div className="rex-shop-cat-container">
          <div className="rex-shop-cat-header">
            <h2>Shop by Category</h2>
          </div>

          <div className="rex-shop-cat-grid">
            {SHOP_CATEGORIES.map((cat) => (
              <Link key={cat.title} to={cat.to} className="rex-cat-card">
                <img src={cat.image} alt={cat.title} loading="lazy" />
                <div className="rex-cat-overlay">
                  <h3>{cat.title}</h3>
                  <span className="rex-cat-btn">SHOP NOW</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TRENDING RIGHT NOW (10-Item Carousel) */}
      <TrendingNow />

      {/* 4. EDITORIAL FEATURE BANNER (1836x757 Desktop / 571x243 Tab / 416x417 Mobile) */}
      <section className="rex-feature-banner-section" aria-label="Rex Lights Signature Showcase">
        <div className="rex-feature-banner">
          <picture className="rex-feature-picture">
            <source media="(max-width: 560px)" srcSet="/images/rex-feature-banner-mobile.jpg" />
            <img
              src="/images/rex-feature-banner.jpg"
              alt="Rex Lights Signature Collection"
              className="rex-feature-bg"
            />
          </picture>
          <div className="rex-feature-overlay">
            <span className="rex-feature-script">Signature</span>
            <h2>By Rex Lights</h2>
            <Link to="/products" className="rex-feature-btn">
              SHOP NOW
            </Link>
          </div>
        </div>
      </section>

      {/* 5. TOP SELLING PRODUCTS (2-Row Grid, No Arrows) */}
      <TrendingNow title="Top Selling Products" reverse gridMode />

      {/* 6. LIGHTING FOR EVERY SPACE */}
      <LightingForEverySpace />

      {/* 7. VISIT OUR SHOWROOM */}
      <ShowroomShowcase />

      {/* 8. WHY CHOOSE REX LIGHTS */}
      <WhyChooseRex />
      <GoogleReviewsStrip />

      {/* 9. FAQ & GOOGLE REVIEWS */}
      <FaqAndReviews />

      {/* 10. WHATSAPP CALL TO ACTION */}
      <section className="rex-wa-cta-section" aria-label="WhatsApp Enquiry">
        <div className="rex-wa-cta-box">
          <h2>Need Help Choosing the Right Light?</h2>
          <p>
            Chat directly with our Troop Bazar lighting &amp; electrical desk for product
            photos, availability, and wholesale or retail quotes.
          </p>
          <button
            type="button"
            className="rex-wa-cta-btn"
            onClick={() =>
              openWhatsApp(
                `Hello ${content.brand.name}! I'm browsing your website and would like a lighting quote.`
              )
            }
          >
            Enquire on WhatsApp ({content.brand.phone})
          </button>
        </div>
      </section>
    </main>
  );
}
