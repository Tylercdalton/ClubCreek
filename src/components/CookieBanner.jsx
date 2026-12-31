import { useEffect, useState } from 'react';
import { COOKIES_PATH, PRIVACY_PATH } from '../lib/legal.js';
import { CONSENT_EVENT, clearConsent, readConsent, writeConsent } from '../lib/consent.js';
import { trackersConfigured } from '../lib/analytics.js';

export function CookieBanner() {
  const [choice, setChoice] = useState(() => readConsent());
  const trackersReady = trackersConfigured();

  useEffect(() => {
    const onChange = () => setChoice(readConsent());
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('has-cookie-banner', choice === null);
    return () => document.body.classList.remove('has-cookie-banner');
  }, [choice]);

  if (choice !== null) return null;

  return (
    <div
      className="cookie-banner"
      role="dialog"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-copy"
    >
      <div className="wrap cookie-banner-inner">
        <div>
          <p className="serif cookie-banner-title" id="cookie-banner-title">
            Cookies and similar tools
          </p>
          <p className="body" id="cookie-banner-copy">
            This site stores your cookie choice in the browser. Google Fonts loads from Google.
            Cloudflare hosts the site and may process standard request logs.{' '}
            {trackersReady
              ? 'Google Analytics 4 and the Meta Pixel load only if you accept.'
              : 'Google Analytics 4 and the Meta Pixel are configured with placeholder IDs, so neither tool is active. If real IDs are added later, those tools will load only after you accept.'}{' '}
            See the <a href={COOKIES_PATH}>cookie notice</a> and{' '}
            <a href={PRIVACY_PATH}>privacy policy</a>.
          </p>
        </div>
        <div className="cookie-banner-actions">
          <button type="button" className="btn" onClick={() => writeConsent('denied')}>
            Decline
          </button>
          <button type="button" className="btn btn-solid" onClick={() => writeConsent('granted')}>
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}

export function CookieSettingsButton({ className = '' }) {
  return (
    <button type="button" className={className} onClick={() => clearConsent()}>
      Cookie preferences
    </button>
  );
}
