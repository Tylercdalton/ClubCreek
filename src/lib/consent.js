export const CONSENT_KEY = 'clubcreek-cookie-consent';
export const CONSENT_EVENT = 'clubcreek-consent-change';

/** @typedef {'granted' | 'denied'} ConsentValue */

/** In-memory fallback when localStorage is blocked or unavailable. */
let memoryConsent = null;

export function readConsent() {
  if (memoryConsent === 'granted' || memoryConsent === 'denied') return memoryConsent;
  if (typeof window === 'undefined') return null;
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return memoryConsent;
  }
}

export function writeConsent(value) {
  memoryConsent = value === 'granted' || value === 'denied' ? value : null;
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage unavailable; memoryConsent still records the choice for this session */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: memoryConsent }));
}

export function clearConsent() {
  memoryConsent = null;
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(CONSENT_KEY);
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: null }));
}
