import { useId, useState } from 'react';
import { HOST_EMAIL } from '../lib/site.js';
import { PRIVACY_PATH, SMS_CONSENT_TEXT } from '../lib/legal.js';

export function InquiryForm({
  idPrefix = 'inquiry',
  heading = 'Send a stay inquiry',
  intro = 'Share your dates and how to reach you. We use this information only to reply about availability and your stay.',
}) {
  const reactId = useId();
  const prefix = `${idPrefix}-${reactId}`;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dates, setDates] = useState('');
  const [message, setMessage] = useState('');
  const [smsConsent, setSmsConsent] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');

  function onSubmit(event) {
    event.preventDefault();
    setError('');
    setStatus('');

    if (!name.trim()) {
      setError('Enter your name.');
      return;
    }
    if (!email.trim() && !phone.trim()) {
      setError('Add an email address or a phone number.');
      return;
    }
    if (phone.trim() && !smsConsent) {
      setError('If you include a phone number, confirm the call and text consent box, or leave the phone field blank and use email.');
      return;
    }

    const body = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim() || '(not provided)'}`,
      `Phone: ${phone.trim() || '(not provided)'}`,
      `Dates: ${dates.trim() || '(not provided)'}`,
      `SMS/call consent: ${phone.trim() ? 'yes' : 'not applicable'}`,
      '',
      message.trim() || '(no additional message)',
    ].join('\n');

    const href = `mailto:${HOST_EMAIL}?subject=${encodeURIComponent(
      'Club Creek stay inquiry',
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setStatus('Your email app should open with the inquiry. You can also text or email the hosts directly.');
  }

  return (
    <form className="inquiry-form" onSubmit={onSubmit} noValidate>
      <h2 className="serif inquiry-heading">{heading}</h2>
      <p className="body">{intro}</p>
      <p className="body">
        We use the details you send to answer your question and arrange a stay. We do not sell this
        information. See the <a href={PRIVACY_PATH}>privacy policy</a>.
      </p>

      <label className="field" htmlFor={`${prefix}-name`}>
        Name
        <input
          id={`${prefix}-name`}
          name="name"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
      </label>
      <label className="field" htmlFor={`${prefix}-email`}>
        Email
        <input
          id={`${prefix}-email`}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>
      <label className="field" htmlFor={`${prefix}-phone`}>
        Phone
        <input
          id={`${prefix}-phone`}
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
        />
      </label>
      <p className="fine-print">Email or phone is required.</p>
      <label className="field" htmlFor={`${prefix}-dates`}>
        Dates
        <input
          id={`${prefix}-dates`}
          name="dates"
          value={dates}
          onChange={(event) => setDates(event.target.value)}
        />
      </label>
      <label className="field" htmlFor={`${prefix}-message`}>
        Message
        <textarea
          id={`${prefix}-message`}
          name="message"
          rows="4"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </label>

      <label className="check-row" htmlFor={`${prefix}-sms`}>
        <input
          id={`${prefix}-sms`}
          name="smsConsent"
          type="checkbox"
          checked={smsConsent}
          onChange={(event) => setSmsConsent(event.target.checked)}
        />
        <span>
          {SMS_CONSENT_TEXT} See the <a href={PRIVACY_PATH}>privacy policy</a>.
        </span>
      </label>

      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      {status ? (
        <p className="form-status" role="status">
          {status}
        </p>
      ) : null}

      <button className="btn btn-solid" type="submit">
        Email this inquiry
      </button>
    </form>
  );
}
