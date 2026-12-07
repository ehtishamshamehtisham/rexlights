import React, { useEffect, useState } from 'react';

export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const timer = window.setTimeout(() => setDone(true), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <div className="preloader-overlay" aria-hidden="true">
      <div className="preloader-logo-wrap">
        <img
          src="/images/rex-lights-logo.png"
          alt="Rex Lights Wholesale"
          style={{ width: '160px', height: 'auto', objectFit: 'contain' }}
        />
      </div>
    </div>
  );
}
