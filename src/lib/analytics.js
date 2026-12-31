import { CONSENT_EVENT, readConsent } from './consent.js';

const PLACEHOLDER_GA4 = 'G-XXXXXXXXXX';
const PLACEHOLDER_PIXEL = '000000000000000';

function analyticsConfig() {
  if (typeof window === 'undefined') return {};
  return window.__CLUBCREEK_ANALYTICS__ || window.__HH_ANALYTICS__ || {};
}

export function ga4MeasurementId() {
  const id = String(analyticsConfig().ga4MeasurementId || '').trim();
  if (!id || id === PLACEHOLDER_GA4 || id.includes('XXXX')) return '';
  return id;
}

export function metaPixelId() {
  const id = String(analyticsConfig().metaPixelId || '').trim();
  if (!id || id === PLACEHOLDER_PIXEL || /^0+$/.test(id)) return '';
  return id;
}

export function trackersConfigured() {
  return Boolean(ga4MeasurementId() || metaPixelId());
}

let ga4Loaded = false;
let pixelLoaded = false;

function loadGa4(id) {
  if (ga4Loaded || typeof document === 'undefined') return;
  ga4Loaded = true;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id);
}

function loadMetaPixel(id) {
  if (pixelLoaded || typeof window === 'undefined') return;
  pixelLoaded = true;
  if (!window.fbq) {
    const n = (window.fbq = function fbq() {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    });
    if (!window._fbq) window._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    const first = document.getElementsByTagName('script')[0];
    first.parentNode.insertBefore(script, first);
  }
  window.fbq('init', id);
  window.fbq('track', 'PageView');
}

/** Load GA4 / Meta Pixel only after consent and only when real IDs are present. */
export function applyConsentedTrackers() {
  if (readConsent() !== 'granted') return;
  const ga4 = ga4MeasurementId();
  const pixel = metaPixelId();
  if (ga4) loadGa4(ga4);
  if (pixel) loadMetaPixel(pixel);
}

export function startAnalytics() {
  applyConsentedTrackers();
  window.addEventListener(CONSENT_EVENT, applyConsentedTrackers);
}
