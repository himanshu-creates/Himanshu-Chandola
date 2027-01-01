import { useState, useCallback } from 'react';
import { PROFILE } from '../mobileData.js';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || '';

export default function MobileContact({ onOpenChat }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback prompt if clipboard API unavailable
      setCopied(false);
    }
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setStatus(null);
      const next = {};
      if (!name.trim()) next.name = 'Please enter your name';
      if (!email.trim()) next.email = 'Please enter your email';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address';
      if (!subject.trim()) next.subject = 'Please add a subject';
      if (!message.trim()) next.message = 'Please write a short message';
      setErrors(next);
      if (Object.keys(next).length > 0) return;
      setIsSubmitting(true);

      try {
        if (WEB3FORMS_KEY) {
          const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              access_key: WEB3FORMS_KEY,
              from_name: name,
              email,
              subject,
              message,
            }),
          });
          const data = await res.json();
          if (!data.success) throw new Error(data.message || 'Unable to send message');
          setStatus({ type: 'success', text: 'Message sent! Thank you for reaching out.' });
        } else {
          const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
            `Hi Himanshu,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
          )}`;
          window.open(mailtoUrl, '_blank', 'noopener,noreferrer');
          setStatus({ type: 'success', text: `Opening your email client to send to ${PROFILE.email}.` });
        }
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setErrors({});
      } catch {
        setStatus({ type: 'error', text: 'Something went wrong. Please email or message me on WhatsApp.' });
      } finally {
        setIsSubmitting(false);
      }
    },
    [name, email, subject, message]
  );

  return (
    <section id="contact" className="m-section m-contact" aria-labelledby="m-contact-heading">
      <div className="m-container">
        <header className="m-section-head">
          <p className="m-eyebrow">{PROFILE.location}</p>
          <h2 id="m-contact-heading" className="m-section-title">
            Let&apos;s Stay Connected
          </h2>
        </header>

        {/* Authentic mountain destination illustration */}
        <figure className="m-contact__art">
          <img
            src="/textures/mountain/mountain_destination.webp"
            alt="Thanks for visiting — illustrated mountain banner"
            width="1280"
            height="720"
            loading="lazy"
            decoding="async"
          />
        </figure>

        {/* Primary contact channels */}
        <div className="m-contact__channels">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="m-channel-card"
          >
            <div>
              <span className="m-channel-card__label">LinkedIn</span>
              <span className="m-channel-card__value">Connect professionally</span>
            </div>
            <span className="m-channel-card__arrow" aria-hidden="true">↗</span>
          </a>

          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="m-channel-card"
          >
            <div>
              <span className="m-channel-card__label">WhatsApp</span>
              <span className="m-channel-card__value">{PROFILE.phoneDisplay}</span>
            </div>
            <span className="m-channel-card__arrow" aria-hidden="true">↗</span>
          </a>

          <div className="m-channel-card m-channel-card--email">
            <a href={`mailto:${PROFILE.email}`} className="m-channel-card__email-link">
              <span className="m-channel-card__label">Gmail</span>
              <span className="m-channel-card__value m-email-text">
                {PROFILE.email.split('@')[0]}
                <wbr />@{PROFILE.email.split('@')[1]}
              </span>
            </a>
            <button
              type="button"
              className="m-copy-btn"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Resume & AI Clone quick actions */}
        <div className="m-contact__quick">
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFilename}
            className="m-btn m-btn--primary"
          >
            Download Résumé
            <span aria-hidden="true">↓</span>
          </a>
          <button
            type="button"
            className="m-btn m-btn--secondary"
            onClick={onOpenChat}
          >
            Talk to my AI Clone
            <span aria-hidden="true">↗</span>
          </button>
        </div>

        {/* Quick message form matching desktop ContactIslandForm */}
        <form className="m-form" onSubmit={handleSubmit} noValidate>
          <h3 className="m-form__title">Send a message</h3>

          <div className="m-field">
            <label htmlFor="m-name">Name</label>
            <input
              id="m-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              autoComplete="name"
            />
            {errors.name && <span className="m-field__error">{errors.name}</span>}
          </div>

          <div className="m-field">
            <label htmlFor="m-email">Email</label>
            <input
              id="m-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
            {errors.email && <span className="m-field__error">{errors.email}</span>}
          </div>

          <div className="m-field">
            <label htmlFor="m-subject">Subject</label>
            <input
              id="m-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Product role, project idea, or hello"
            />
            {errors.subject && <span className="m-field__error">{errors.subject}</span>}
          </div>

          <div className="m-field">
            <label htmlFor="m-message">Message</label>
            <textarea
              id="m-message"
              rows="4"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me a little about what you're building..."
            />
            {errors.message && <span className="m-field__error">{errors.message}</span>}
          </div>

          <button type="submit" className="m-btn m-btn--primary m-btn--full" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send Message'}
            <span aria-hidden="true">→</span>
          </button>

          {status && (
            <p className={`m-form__status m-form__status--${status.type}`} role="status">
              {status.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
