import {
  HOST_EMAIL,
  HOST_PHONE_DISPLAY,
  HOST_PHONE_E164,
  HOUSE_AKA,
  SITE_NAME,
} from '../lib/site.js';
import { GOLF_PATH, GRADUATION_PATH } from '../lib/routes.js';
import { CONTACT_PATH, LEGAL_NAV, POLICIES_PATH, PRIVACY_PATH } from '../lib/legal.js';
import { CookieBanner, CookieSettingsButton } from './CookieBanner.jsx';
import { InquiryForm } from './InquiryForm.jsx';

export function BrandLockup({ href }) {
  if (href) {
    return (
      <a href={href} className="brand-lockup">
        <span className="word">{SITE_NAME}</span>
        <span className="aka">{HOUSE_AKA}</span>
      </a>
    );
  }

  return (
    <p className="brand-lockup">
      <span className="word">{SITE_NAME}</span>
      <span className="aka">{HOUSE_AKA}</span>
    </p>
  );
}

function hashHref(page, id) {
  return page === 'home' ? `#${id}` : `/#${id}`;
}

function bookHref(page) {
  return page === 'home' || page === 'graduation' || page === 'golf' || page === 'contact'
    ? '#book'
    : '/#book';
}

export function StatLine({ v, l }) {
  return (
    <div className="stat">
      <div className="serif stat-v">{v}</div>
      <div className="eyebrow">{l}</div>
    </div>
  );
}

export function SkipLink() {
  return (
    <a className="skip-link" href="#main">
      Skip to content
    </a>
  );
}

export function Nav({ page = 'home' }) {
  const homeHref = page === 'home' ? '#top' : '/';

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <BrandLockup href={homeHref} />
        <nav className="nav-mobile" aria-label="Quick">
          <a
            className={`link${page === 'graduation' ? ' is-current' : ''}`}
            href={GRADUATION_PATH}
          >
            GRADUATION
          </a>
          <a className={`link${page === 'golf' ? ' is-current' : ''}`} href={GOLF_PATH}>
            GOLF
          </a>
        </nav>
        <nav className="nav-links" aria-label="Primary">
          <a className="link" href={hashHref(page, 'stay')}>
            THE HOUSE
          </a>
          <a className="link" href={hashHref(page, 'gallery')}>
            GALLERY
          </a>
          <a
            className={`link${page === 'graduation' ? ' is-current' : ''}`}
            href={GRADUATION_PATH}
            aria-current={page === 'graduation' ? 'page' : undefined}
          >
            GRADUATION
          </a>
          <a
            className={`link${page === 'golf' ? ' is-current' : ''}`}
            href={GOLF_PATH}
            aria-current={page === 'golf' ? 'page' : undefined}
          >
            GOLF
          </a>
          <a className="link" href={hashHref(page, 'auburn')}>
            AUBURN
          </a>
          <a className="link" href={hashHref(page, 'concierge')}>
            CONCIERGE
          </a>
          <a className="link link--book btn" href={bookHref(page)}>
            BOOK NOW
          </a>
        </nav>
      </div>
    </header>
  );
}

export function Footer({ page = 'home' }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <BrandLockup />
          <p className="body">
            A serene retreat for game days, gatherings, graduation weekends &amp; quiet
            weeks in Auburn, Alabama.
          </p>
        </div>
        <div>
          <p className="eyebrow">Explore</p>
          <ul className="footer-contact">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href={hashHref(page, 'stay')}>The house</a>
            </li>
            <li>
              <a href={GRADUATION_PATH}>Auburn graduation house</a>
            </li>
            <li>
              <a href={GOLF_PATH}>Auburn golf getaway</a>
            </li>
            <li>
              <a href={hashHref(page, 'auburn')}>Auburn &amp; campus</a>
            </li>
            <li>
              <a href={hashHref(page, 'gallery')}>Gallery</a>
            </li>
            <li>
              <a href={bookHref(page)}>Book direct</a>
            </li>
            <li>
              <a href={CONTACT_PATH}>Contact</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">Contact</p>
          <p className="serif footer-kicker">Text or email your hosts.</p>
          <p className="body">Auburn, Alabama 36832</p>
          <ul className="footer-contact">
            <li>
              <a href={`tel:${HOST_PHONE_E164}`}>{HOST_PHONE_DISPLAY}</a>
            </li>
            <li>
              <a href={`mailto:${HOST_EMAIL}`}>{HOST_EMAIL}</a>
            </li>
          </ul>
          <p className="fine">Reply within the hour · 8a–8p CT</p>
        </div>
      </div>
      <div className="wrap footer-legal">
        <nav aria-label="Legal">
          <ul className="footer-legal-list">
            {LEGAL_NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            <li>
              <CookieSettingsButton className="footer-cookie-btn" />
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

export function MobileBookBar({ label = 'Check Availability', page = 'home' }) {
  return (
    <div className="mobile-book-bar">
      <a href={bookHref(page)}>{label}</a>
    </div>
  );
}

export function SiteEnd({ page = 'home', bookLabel }) {
  return (
    <>
      <Footer page={page} />
      <CookieBanner />
      <MobileBookBar label={bookLabel} page={page} />
    </>
  );
}

export function Reserve({
  title = 'Check availability',
  lede = 'Text or email the hosts with your dates. Same house, no third-party service fees.',
  showForm = true,
}) {
  return (
    <section id="book" className="panel">
      <div className="wrap narrow">
        <p className="eyebrow">Book direct</p>
        <h2>{title}</h2>
        <p className="body">{lede}</p>
        <p className="body">
          If you text, call, or email, we use your contact details and dates only to reply
          about availability and your stay. See the <a href={PRIVACY_PATH}>privacy policy</a>{' '}
          and <a href={POLICIES_PATH}>cancellation policy</a>. If you want calls or texts,
          include the phone number and consent on the inquiry form. Consent is not required
          to book.
        </p>
        <div className="cta-row">
          <a className="btn btn-solid" href={`tel:${HOST_PHONE_E164}`}>
            {HOST_PHONE_DISPLAY}
          </a>
          <a className="btn" href={`mailto:${HOST_EMAIL}`}>
            {HOST_EMAIL}
          </a>
        </div>
        {showForm ? <InquiryForm idPrefix="book" /> : null}
      </div>
    </section>
  );
}
