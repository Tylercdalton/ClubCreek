import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import LegalPages from './LegalPages.jsx';
import { startAnalytics } from './lib/analytics.js';

const shell = document.getElementById('seo-shell');
if (shell) {
  shell.hidden = true;
  shell.setAttribute('aria-hidden', 'true');
}
const seoSkip = document.getElementById('seo-skip');
if (seoSkip) seoSkip.hidden = true;

startAnalytics();

const page = document.body.dataset.page || 'privacy';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LegalPages page={page} />
  </StrictMode>,
);
