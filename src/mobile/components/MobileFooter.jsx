import { PROFILE } from '../mobileData.js';

export default function MobileFooter({ onReplayEntrance, onScrollTop }) {
  return (
    <footer className="m-footer">
      <div className="m-container">
        <div className="m-footer__inner">
          <div className="m-footer__brand">
            <span className="m-footer__mark">{PROFILE.name}</span>
            <p className="m-footer__role">{PROFILE.role}</p>
          </div>

          <div className="m-footer__links">
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.whatsappUrl} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={`mailto:${PROFILE.email}`}>Email</a>
            <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer">
              Résumé
            </a>
          </div>

          <div className="m-footer__actions">
            <button type="button" className="m-footer__btn" onClick={onScrollTop}>
              Back to top ↑
            </button>
            <button type="button" className="m-footer__btn" onClick={onReplayEntrance}>
              Replay entrance doors
            </button>
          </div>

          <p className="m-footer__note">
            © {new Date().getFullYear()} {PROFILE.name} · Crafted with care
          </p>
        </div>
      </div>
    </footer>
  );
}
