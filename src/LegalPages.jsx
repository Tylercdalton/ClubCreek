import { Nav, Reserve, SiteEnd, SkipLink } from './components/SiteChrome.jsx';
import { InquiryForm } from './components/InquiryForm.jsx';
import {
  HOST_EMAIL,
  HOST_PHONE_DISPLAY,
  HOST_PHONE_E164,
  HOUSE_AKA,
  SITE_NAME,
} from './lib/site.js';
import {
  CONTACT_PATH,
  COOKIES_PATH,
  LEGAL_UPDATED,
  POLICIES_PATH,
  PRIVACY_PATH,
  TERMS_PATH,
} from './lib/legal.js';
import { trackersConfigured } from './lib/analytics.js';

function LegalShell({ page, eyebrow, title, lede, children }) {
  return (
    <>
      <SkipLink />
      <Nav page={page} />
      <main id="main">
        <section className="hero legal-hero" id="top">
          <div className="wrap narrow">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="display display-page">{title}</h1>
            {lede ? <p className="body legal-lede">{lede}</p> : null}
            <p className="fine-print">Last updated: {LEGAL_UPDATED}</p>
          </div>
        </section>
        <section className="panel panel-light">
          <div className="wrap narrow prose legal-prose">{children}</div>
        </section>
      </main>
      <SiteEnd page={page} />
    </>
  );
}

function PolicyList({ items }) {
  return (
    <ul className="amenity-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function PrivacyPage() {
  const trackersReady = trackersConfigured();
  return (
    <LegalShell
      page="privacy"
      eyebrow="Privacy"
      title="Privacy policy"
      lede={`${SITE_NAME} (${HOUSE_AKA}) is operated by Tyler Dalton in Auburn, Alabama. This page describes what this website collects and how it is used.`}
    >
      <h2>What we collect</h2>
      <PolicyList
        items={[
          'Contact details you send by text, email, or the inquiry form: name, email address, phone number, dates, and your message.',
          'Booking details you share with the hosts, such as dates, guest count, and stay requests.',
          'Communication history from texts, emails, and calls with you or your group.',
          'Cookie preference stored in your browser.',
          'Standard technical data processed by the website host, such as IP address, browser type, pages requested, and referring site.',
        ]}
      />
      <h2>How we use your information</h2>
      <PolicyList
        items={[
          'To respond to inquiries and discuss availability.',
          'To arrange a direct booking and send stay details.',
          'To follow up about a stay you asked about, until you book or ask us to stop.',
          'To keep records needed to operate the rental.',
        ]}
      />
      <h2>Who we share it with</h2>
      <PolicyList
        items={[
          'Cloudflare, which hosts this website and may process request logs.',
          'Google, which serves the fonts used on this site.',
          trackersReady
            ? 'Google Analytics 4 and Meta, only if you accept optional analytics and advertising cookies and real IDs are configured.'
            : 'Google Analytics 4 and the Meta Pixel are not active on this site while placeholder IDs remain in place. If real IDs are added, those services would receive usage data only after you accept optional cookies.',
          'We do not sell your personal information.',
        ]}
      />
      <h2>Cookies</h2>
      <p className="body">
        Details are on the <a href={COOKIES_PATH}>cookie notice</a>. You can change your
        choice with Cookie preferences in the footer.
      </p>
      <h2>Your choices</h2>
      <p className="body">
        You may ask for a copy of the personal information we hold about you, or ask us to
        delete it, through the <a href={CONTACT_PATH}>contact page</a>. We will respond
        within 30 days unless we must keep records for legal, tax, or accounting reasons.
      </p>
      <h2>Contact</h2>
      <p className="body">
        {SITE_NAME} is operated by Tyler Dalton in Auburn, Alabama. Phone{' '}
        <a href={`tel:${HOST_PHONE_E164}`}>{HOST_PHONE_DISPLAY}</a>. Email{' '}
        <a href={`mailto:${HOST_EMAIL}`}>{HOST_EMAIL}</a>.
      </p>
    </LegalShell>
  );
}

export function TermsPage() {
  return (
    <LegalShell
      page="terms"
      eyebrow="Terms"
      title="Terms of service"
      lede="The rules that apply when you use this website or ask the hosts about a stay."
    >
      <h2>Agreement to terms</h2>
      <PolicyList
        items={[
          'By using this website, submitting an inquiry, or completing a booking, you agree to these Terms of Service and our Privacy Policy.',
          `These terms are between you and the owner/operators of ${SITE_NAME}. If you do not agree, please do not use the site or submit a booking request.`,
          'We may update these terms. The last-updated date on this page is the version that applies.',
        ]}
      />
      <h2>Bookings and payment</h2>
      <PolicyList
        items={[
          'This website does not take payment. Guests text or email the hosts to check dates and rates.',
          'A reservation is confirmed only after the hosts accept the booking and receive the required deposit or full payment.',
          'Rates can change until a booking is confirmed.',
          'You are responsible for providing an accurate guest count, arrival details, and contact information.',
        ]}
      />
      <h2>Cancellation and refunds</h2>
      <p className="body">
        The cancellation policy on the <a href={POLICIES_PATH}>policies page</a> is part of
        these terms.
      </p>
      <h2>Guest responsibilities</h2>
      <PolicyList
        items={[
          'The maximum number of overnight guests is 10. Additional day guests need prior written approval.',
          'You are responsible for every person in your party and any invited visitors.',
          'Report damage, maintenance issues, or safety concerns promptly.',
          'Pets are allowed only with prior approval and payment of the pet fee. Dogs are considered case by case. No cats.',
        ]}
      />
      <h2>Property use</h2>
      <PolicyList
        items={[
          'The home is a residential short-term rental. Events, weddings, photo shoots, film productions, or commercial use need a signed event addendum.',
          'No smoking or vaping anywhere on the property, indoors or outdoors.',
          'Quiet hours are 10:00 PM to 8:00 AM.',
          'Do not remove furniture, linens, artwork, or other items from the property.',
        ]}
      />
      <h2>Liability</h2>
      <PolicyList
        items={[
          'A damage waiver, if included on a stay, covers accidental damage only up to the stated limit. It does not cover intentional damage, smoking violations, unauthorized pets, or unapproved events.',
          'We are not liable for personal injury, loss of personal property, or inconvenience caused by circumstances beyond reasonable control, including weather, utility outages, or nearby construction.',
          'Guests should carry their own travel and personal property insurance.',
        ]}
      />
      <h2>Privacy and communications</h2>
      <p className="body">
        Use of the site is also governed by the <a href={PRIVACY_PATH}>privacy policy</a>.
        Inquiry messages are used to reply about a stay. Marketing texts or calls require the
        separate consent described on the inquiry form.
      </p>
      <h2>Governing law</h2>
      <PolicyList
        items={[
          'These terms are governed by the laws of the State of Alabama and the United States.',
          'Disputes arising from these terms or a stay are resolved in the state or federal courts located in Lee County, Alabama.',
        ]}
      />
      <h2>Contact</h2>
      <p className="body">
        Questions about these terms: <a href={`tel:${HOST_PHONE_E164}`}>{HOST_PHONE_DISPLAY}</a>{' '}
        or <a href={`mailto:${HOST_EMAIL}`}>{HOST_EMAIL}</a>. Hosts typically reply within the
        hour, 8a–8p CT.
      </p>
    </LegalShell>
  );
}

export function PoliciesPage() {
  return (
    <LegalShell
      page="policies"
      eyebrow="Policies"
      title="House rules, pets, and cancellation"
      lede="Written for guests who want to know what they are agreeing to before they book."
    >
      <h2>Booking minimums</h2>
      <PolicyList
        items={[
          'Football season, SEC weekends, and major Auburn events require a 2-night minimum stay.',
          'All other dates are typically available with a 1-night minimum.',
          'Holidays and graduation weekends may carry a 3-night minimum. Confirm the required stay length with the hosts when you book. This website does not show a live calendar.',
        ]}
      />
      <h2>Cancellation</h2>
      <PolicyList
        items={[
          'Full refund up to 60 days before arrival, minus a $150 processing fee.',
          '50% refund between 60 and 30 days before arrival.',
          'Non-refundable inside 30 days.',
          'Game-weekend and holiday bookings (Iron Bowl, LSU, A-Day, graduation, Christmas week) are non-refundable from the day of booking.',
          'We encourage all guests to purchase travel insurance to cover any unforeseen circumstances that will affect their trip. No refunds will be given due to weather, natural disasters, travel delays, or cancellations. No exceptions will be made to the cancellation policy in place at the time of booking.',
        ]}
      />
      <h2>Damage coverage</h2>
      <PolicyList
        items={[
          'A $95 non-refundable damage waiver is included on every stay and covers up to $3,000 of accidental damage — no security hold on your card.',
          'Intentional damage, smoking on the property, unregistered pets, and unauthorized events are billed at cost plus a $500 administrative fee.',
          'A pre-arrival and post-departure walkthrough is documented by our housekeeping team.',
        ]}
      />
      <h2>House rules</h2>
      <PolicyList
        items={[
          'Maximum 10 overnight guests. Day guests welcome up to 16 with prior notice.',
          'No smoking or vaping under any circumstances, indoors or outdoors, anywhere on the property.',
          'No parties, no weddings, no photo shoots without a signed event addendum.',
          'Quiet hours 10p – 8a — this is a residential community.',
          'Dogs are welcome on request with a $75 per pet, per day fee. No cats. All pet waste must be picked up, and dogs should be crated when unattended.',
          'Check-in 4p, check-out 10a. Early or late by arrangement.',
        ]}
      />
      <h2>Licensing and taxes</h2>
      <PolicyList
        items={[
          'Alabama state lodging tax, Lee County tax, and City of Auburn lodging tax are collected on every stay and remitted monthly.',
          'City of Auburn short-term rental license on file. Number available on request.',
        ]}
      />
      <p className="body">Anything not covered here — ask the hosts before you book.</p>
    </LegalShell>
  );
}

export function ContactPage() {
  return (
    <>
      <SkipLink />
      <Nav page="contact" />
      <main id="main">
        <section className="hero legal-hero" id="top">
          <div className="wrap narrow">
            <p className="eyebrow">Auburn, Alabama</p>
            <h1 className="display display-page">Contact your hosts</h1>
            <p className="body legal-lede">
              {SITE_NAME} ({HOUSE_AKA}) is operated by Tyler Dalton in Auburn, Alabama. Write
              or call with a question about a stay or your information.
            </p>
          </div>
        </section>
        <section className="panel panel-light">
          <div className="wrap narrow">
            <dl className="contact-dl">
              <div>
                <dt className="eyebrow">Email</dt>
                <dd className="serif contact-value">
                  <a href={`mailto:${HOST_EMAIL}`}>{HOST_EMAIL}</a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Phone</dt>
                <dd className="serif contact-value">
                  <a href={`tel:${HOST_PHONE_E164}`}>{HOST_PHONE_DISPLAY}</a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Location</dt>
                <dd className="body">Auburn, Alabama 36832. The street number is not published on this site.</dd>
              </div>
            </dl>
            <p className="body">
              If you send the inquiry form, we use the details to reply about your stay. See
              the <a href={PRIVACY_PATH}>privacy policy</a>.
            </p>
            <InquiryForm idPrefix="contact" heading="Send a message" />
          </div>
        </section>
        <Reserve showForm={false} />
      </main>
      <SiteEnd page="contact" />
    </>
  );
}

export function AccessibilityPage() {
  return (
    <LegalShell
      page="accessibility"
      eyebrow="Accessibility"
      title="Accessibility statement"
      lede={`${SITE_NAME} aims to meet WCAG 2.1 Level AA. If something on this site is hard to use, tell the hosts and we will work to fix it.`}
    >
      <h2>Measures on this site</h2>
      <PolicyList
        items={[
          'A skip link to the main content.',
          'Page landmarks for header, navigation, main, and footer.',
          'One visible H1 on each page after the site loads.',
          'Text alternatives for photographs.',
          'Form fields with visible labels.',
          'Keyboard access and a visible focus outline.',
          'Color contrast adjusted on the dark footer so body text and labels remain readable.',
        ]}
      />
      <h2>Known limits</h2>
      <p className="body">
        Photographs show the house and may not describe every room. Ask the hosts if you need
        a detail that is not in the gallery. Third-party font files are loaded from Google
        Fonts.
      </p>
      <h2>Contact for accessibility issues</h2>
      <p className="body">
        Phone <a href={`tel:${HOST_PHONE_E164}`}>{HOST_PHONE_DISPLAY}</a>. Email{' '}
        <a href={`mailto:${HOST_EMAIL}`}>{HOST_EMAIL}</a>. You can also use the{' '}
        <a href={CONTACT_PATH}>contact page</a>. Please include the page URL and what you
        were trying to do.
      </p>
      <p className="body">
        Related pages: <a href={PRIVACY_PATH}>privacy</a> and{' '}
        <a href={CONTACT_PATH}>contact</a>.
      </p>
    </LegalShell>
  );
}

export function CookiesPage() {
  const trackersReady = trackersConfigured();
  return (
    <LegalShell
      page="cookies"
      eyebrow="Cookies"
      title="Cookie notice"
      lede="This notice matches the tools this website actually loads."
    >
      <h2>What loads today</h2>
      <PolicyList
        items={[
          'Cookie preference: stored in localStorage under clubcreek-cookie-consent so the banner does not repeat after you choose.',
          'Google Fonts: Cormorant Garamond and Jost are requested from fonts.googleapis.com and fonts.gstatic.com.',
          'Cloudflare Pages: hosts the site and may set or process cookies or logs needed to deliver and protect the site.',
          trackersReady
            ? 'Google Analytics 4 and/or the Meta Pixel: loaded only after you choose Accept, and only when a real ID is configured.'
            : 'Google Analytics 4 measurement ID is the placeholder G-XXXXXXXXXX. Meta Pixel ID is the placeholder 000000000000000. Neither script loads while those placeholders remain.',
        ]}
      />
      <h2>Optional analytics and ads</h2>
      <p className="body">
        Non-essential trackers stay off until you accept. Decline leaves the site working the
        same way. You can reopen the banner with Cookie preferences in the footer.
      </p>
      <h2>More detail</h2>
      <p className="body">
        See the <a href={PRIVACY_PATH}>privacy policy</a> and{' '}
        <a href={TERMS_PATH}>terms of service</a>.
      </p>
    </LegalShell>
  );
}

export function CreditsPage() {
  return (
    <LegalShell
      page="credits"
      eyebrow="Credits"
      title="Photo and font credits"
      lede="This page records what this website uses and what still needs an ownership confirmation."
    >
      <h2>House photographs</h2>
      <p className="body">
        The homepage, graduation page, and golf page use the same-origin file{' '}
        <code>/images/home-hero.webp</code>, described as the front exterior of {SITE_NAME} at
        sunset in Auburn, Alabama. The file is served from this site, not hotlinked from
        another host.
      </p>
      <p className="body">
        No photographer credit is published on this site. Ask the hosts if you need the
        source of a house photograph.
      </p>
      <h2>Other images</h2>
      <PolicyList
        items={[
          'public/favicon.svg is a site icon.',
          'src/assets/hero.png, react.svg, and vite.svg are leftover scaffold files and are not used on the public pages.',
        ]}
      />
      <h2>Fonts</h2>
      <p className="body">
        Cormorant Garamond and Jost are loaded from Google Fonts. Both families are published
        under the SIL Open Font License. They are hotlinked from Google, not self-hosted.
      </p>
      <h2>Older Lovable guide photos</h2>
      <p className="body">
        This website does not publish the Auburn Insider Guide or Wikimedia Commons travel
        photographs. If those images are added later, their credits will be listed here.
      </p>
    </LegalShell>
  );
}

const PAGES = {
  privacy: PrivacyPage,
  terms: TermsPage,
  policies: PoliciesPage,
  contact: ContactPage,
  accessibility: AccessibilityPage,
  cookies: CookiesPage,
  credits: CreditsPage,
};

export default function LegalPages({ page }) {
  const Page = PAGES[page] || PrivacyPage;
  return <Page />;
}
