import { useEffect, useRef, useState } from 'react';
import { COOKIES_PATH, PRIVACY_PATH } from '../lib/legal.js';
import { CONSENT_EVENT, clearConsent, readConsent, writeConsent } from '../lib/consent.js';
import { trackersConfigured } from '../lib/analytics.js';

function bannerSpace() {
  const banner = document.querySelector('.cookie-banner');
  const bar = document.querySelector('.mobile-book-bar');
  const bannerH = banner ? banner.getBoundingClientRect().height : 0;
  const barVisible = bar && getComputedStyle(bar).display !== 'none';
  const barH = barVisible ? bar.getBoundingClientRect().height : 0;
  return Math.ceil(bannerH + barH + 16);
}

export function CookieBanner() {
  const [choice, setChoice] = useState(() => readConsent());
  const trackersReady = trackersConfigured();
  const bannerRef = useRef(null);

  useEffect(() => {
    const onChange = (event) => {
      setChoice(Object.prototype.hasOwnProperty.call(event, 'detail') ? event.detail : readConsent());
    };
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  useEffect(() => {
    const open = choice === null;
    document.body.classList.toggle('has-cookie-banner', open);
    if (!open) {
      document.body.style.removeProperty('--cookie-banner-space');
      return undefined;
    }

    const update = () => {
      document.body.style.setProperty('--cookie-banner-space', `${bannerSpace()}px`);
    };
    update();
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(update) : null;
    if (observer && bannerRef.current) observer.observe(bannerRef.current);
    window.addEventListener('resize', update);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', update);
      document.body.classList.remove('has-cookie-banner');
      document.body.style.removeProperty('--cookie-banner-space');
    };
  }, [choice]);

  if (choice !== null) return null;

  return (
    <div
      ref={bannerRef}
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
