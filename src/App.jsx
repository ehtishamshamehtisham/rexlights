import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SiteContentProvider } from './context/SiteContentContext.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import InquiryModal from './components/InquiryModal.jsx';
import ProductQuickViewModal from './components/ProductQuickViewModal.jsx';
import SavedListDrawer from './components/SavedListDrawer.jsx';
import AiChatbot from './components/AiChatbot.jsx';
import HomePage from './pages/HomePage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import SolutionPage from './pages/SolutionPage.jsx';
import RoomPage from './pages/RoomPage.jsx';
import BrandDirectoryPage from './pages/BrandDirectoryPage.jsx';
import BrandDetailPage from './pages/BrandDetailPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';

gsap.registerPlugin(ScrollTrigger);

function ScrollManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.07,
      smoothWheel: true,
      syncTouch: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4
    });

    lenis.on('scroll', ScrollTrigger.update);

    const onAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -72, duration: 1.3 });
      }
    };

    document.addEventListener('click', onAnchorClick);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      lenis.destroy();
    };
  }, []);

  return null;
}

export default function App() {
  return (
    <SiteContentProvider>
      <ScrollManager />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<CatalogPage mode="products" />} />
        <Route path="/products/:slug" element={<CatalogPage mode="product" />} />
        <Route path="/catalog" element={<CatalogPage mode="catalog" />} />
        <Route path="/catalog/:category" element={<CatalogPage mode="catalog" />} />
        <Route path="/rooms/:slug" element={<RoomPage />} />
        <Route path="/solutions/:slug" element={<SolutionPage />} />
        <Route
          path="/brands/lighting"
          element={<BrandDirectoryPage division="lighting" />}
        />
        <Route
          path="/brands/electrical"
          element={<BrandDirectoryPage division="electrical" />}
        />
        <Route
          path="/brands/lighting/:slug"
          element={<BrandDetailPage division="lighting" />}
        />
        <Route
          path="/brands/electrical/:slug"
          element={<BrandDetailPage division="electrical" />}
        />
        <Route path="/inspiration" element={<HomePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
      <InquiryModal />
      <ProductQuickViewModal />
      <SavedListDrawer />
      <AiChatbot />
    </SiteContentProvider>
  );
}
