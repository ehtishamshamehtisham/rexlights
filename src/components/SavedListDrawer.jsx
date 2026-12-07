import React, { useEffect, useState } from 'react';
import { useSiteContent } from '../context/SiteContentContext.jsx';

export default function SavedListDrawer() {
  const {
    products,
    savedSlugs,
    removeSaved,
    clearSaved,
    savedDrawerOpen,
    closeSavedDrawer,
    openWhatsApp,
    content
  } = useSiteContent();

  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!savedDrawerOpen || typeof document === 'undefined') return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeSavedDrawer();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [savedDrawerOpen, closeSavedDrawer]);

  if (!savedDrawerOpen) return null;

  const savedProducts = products.filter((p) => savedSlugs.includes(p.slug));

  const handleSendList = (e) => {
    e.preventDefault();
    if (savedProducts.length === 0) return;

    const lines = savedProducts.map(
      (p, idx) => `${idx + 1}. ${p.name} (${p.brand} · ${p.categoryLabel})`
    );
    const message = `Hello ${content.brand.name}! Here is my saved lighting list${
      customerName.trim() ? ` from ${customerName.trim()}` : ''
    }:\n\n${lines.join('\n')}${notes.trim() ? `\n\nNotes: ${notes.trim()}` : ''}`;

    openWhatsApp(message);
    closeSavedDrawer();
  };

  return (
    <div
      className="modal-backdrop drawer-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeSavedDrawer();
      }}
    >
      <aside
        className="saved-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="savedDrawerTitle"
      >
        <div className="drawer-header">
          <div>
            <span className="micro-label">YOUR LIGHTING LIST</span>
            <h3 id="savedDrawerTitle">
              Saved Fixtures ({savedProducts.length})
            </h3>
          </div>
          <button
            type="button"
            className="modal-close"
            style={{ position: 'static' }}
            aria-label="Close saved list"
            onClick={closeSavedDrawer}
          >
            &times;
          </button>
        </div>

        {savedProducts.length === 0 ? (
          <div className="drawer-empty">
            <p>
              No fixtures saved yet. Click <strong>+ Save</strong> on any product card to
              build your lighting shortlist and send it directly to WhatsApp.
            </p>
          </div>
        ) : (
          <>
            <ul className="saved-items-list">
              {savedProducts.map((item) => (
                <li key={item.slug} className="saved-item-row">
                  <img src={item.imageSmall} alt={item.name} />
                  <div className="saved-item-info">
                    <strong>{item.name}</strong>
                    <span>
                      {item.brand} · {item.categoryLabel}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="saved-remove-btn"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => removeSaved(item.slug)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            <form className="drawer-form" onSubmit={handleSendList}>
              <div className="form-group">
                <label htmlFor="savedName">Your Name</label>
                <input
                  id="savedName"
                  type="text"
                  placeholder="Optional (e.g. Priya / Studio)"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="savedNotes">Project / Quantity Notes</label>
                <textarea
                  id="savedNotes"
                  rows={2}
                  placeholder="e.g. 3BHK Jubilee Hills, need warm 3000K..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
              <button type="submit" className="btn-submit">
                Send Full List via WhatsApp
              </button>
              <button
                type="button"
                className="btn-secondary-outline"
                style={{ marginTop: '0.5rem' }}
                onClick={clearSaved}
              >
                Clear List
              </button>
            </form>
          </>
        )}
      </aside>
    </div>
  );
}
