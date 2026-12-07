import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import defaultSiteContent from '../data/siteContent.json';
import { PRODUCTS, CATEGORIES, BRAND_FILTERS } from '../data/catalog.js';

const STORAGE_KEY = 'rex_lights_site_content_v1';
const SAVED_LIST_KEY = 'rex_lights_saved_list_v1';

const SiteContentContext = createContext(null);

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(defaultSiteContent);
  const [products] = useState(PRODUCTS);
  const [categories] = useState(CATEGORIES);
  const [brands] = useState(BRAND_FILTERS);
  const [inquiryModal, setInquiryModal] = useState({ open: false, productName: '' });
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [savedSlugs, setSavedSlugs] = useState([]);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);

  // Hydrate local CMS overrides & saved lighting list safely on client only
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setContent((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // Ignore malformed localStorage data
    }

    try {
      const savedList = window.localStorage.getItem(SAVED_LIST_KEY);
      if (savedList) {
        const parsedList = JSON.parse(savedList);
        if (Array.isArray(parsedList)) setSavedSlugs(parsedList);
      }
    } catch {
      // Ignore malformed saved list
    }
  }, []);

  const persistSaved = useCallback((nextSlugs) => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(SAVED_LIST_KEY, JSON.stringify(nextSlugs));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const toggleSaved = useCallback(
    (slug) => {
      setSavedSlugs((prev) => {
        const next = prev.includes(slug)
          ? prev.filter((item) => item !== slug)
          : [...prev, slug];
        persistSaved(next);
        return next;
      });
    },
    [persistSaved]
  );

  const removeSaved = useCallback(
    (slug) => {
      setSavedSlugs((prev) => {
        const next = prev.filter((item) => item !== slug);
        persistSaved(next);
        return next;
      });
    },
    [persistSaved]
  );

  const clearSaved = useCallback(() => {
    setSavedSlugs([]);
    persistSaved([]);
  }, [persistSaved]);

  const isSaved = useCallback((slug) => savedSlugs.includes(slug), [savedSlugs]);

  const updateContent = useCallback((updater) => {
    setContent((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage quota errors
        }
      }
      return next;
    });
  }, []);

  const resetContent = useCallback(() => {
    setContent(defaultSiteContent);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
    }
  }, []);

  const openInquiry = useCallback((productName = '') => {
    setInquiryModal({ open: true, productName });
  }, []);

  const closeInquiry = useCallback(() => {
    setInquiryModal({ open: false, productName: '' });
  }, []);

  const openQuickView = useCallback((product) => {
    setQuickViewProduct(product);
  }, []);

  const closeQuickView = useCallback(() => {
    setQuickViewProduct(null);
  }, []);

  const openSavedDrawer = useCallback(() => setSavedDrawerOpen(true), []);
  const closeSavedDrawer = useCallback(() => setSavedDrawerOpen(false), []);

  const openWhatsApp = useCallback(
    (message) => {
      if (typeof window === 'undefined') return;
      const phone = content.brand.whatsappNumber || '919052220536';
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    },
    [content.brand.whatsappNumber]
  );

  return (
    <SiteContentContext.Provider
      value={{
        content,
        products,
        categories,
        brands,
        updateContent,
        resetContent,
        inquiryModal,
        openInquiry,
        closeInquiry,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        savedSlugs,
        toggleSaved,
        removeSaved,
        clearSaved,
        isSaved,
        savedDrawerOpen,
        openSavedDrawer,
        closeSavedDrawer,
        openWhatsApp
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent must be used within a SiteContentProvider');
  }
  return ctx;
}
