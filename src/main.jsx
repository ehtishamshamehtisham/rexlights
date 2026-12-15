import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import '@astryxdesign/core/astryx.css';
import '@astryxdesign/theme-neutral/fonts.css';
import '@astryxdesign/theme-neutral/theme.css';
import 'lenis/dist/lenis.css';
import './styles/global.css';
import './styles/responsive.css';

const rootEl = document.getElementById('root');
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

if (rootEl && rootEl.hasChildNodes() && rootEl.innerHTML.trim() !== '<!--app-html-->') {
  ReactDOM.hydrateRoot(rootEl, app);
} else if (rootEl) {
  ReactDOM.createRoot(rootEl).render(app);
}
