import { useEffect, useRef } from 'react';
import { NAV_SECTIONS, PROFILE } from '../mobileData.js';

export default function MobileNav({
  activeSection,
  menuOpen,
  setMenuOpen,
  onNavigate,
  onOpenChat,
  onReplayEntrance,
}) {
  const closeBtnRef = useRef(null);

  // Close drawer on Escape & lock scroll while open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => closeBtnRef.current?.focus(), 60);

    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen, setMenuOpen]);

  const handleSelect = (section) => {
    setMenuOpen(false);
    onNavigate(section);
  };

  return (
    <>
      <header className="m-header">
        <a
          href="#home"
          className="m-header__brand"
          onClick={(e) => {
            e.preventDefault();
            handleSelect(NAV_SECTIONS[0]);
          }}
          aria-label="Himanshu Chandola — Home"
        >
          <span className="m-header__mark">{PROFILE.shortMark}</span>
          <span className="m-header__name">Himanshu</span>
        </a>

        <div className="m-header__actions">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="m-header__resume"
          >
            Résumé
            <span aria-hidden="true">↗</span>
          </a>

          <button
            type="button"
            className={`m-header__toggle ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Full-screen sketch drawer */}
      <div
        id="mobile-nav-drawer"
        className={`m-drawer ${menuOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen ? true : undefined}
      >
        <div className="m-drawer__inner">
          <div className="m-drawer__head">
            <span className="m-drawer__label">Navigation</span>
            <button
              ref={closeBtnRef}
              type="button"
              className="m-drawer__close"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="m-drawer__links" aria-label="Portfolio sections">
            {NAV_SECTIONS.map((sec, idx) => {
              const isActive = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  className={`m-drawer__link ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleSelect(sec)}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <span className="m-drawer__num">0{idx + 1}</span>
                  <span className="m-drawer__text">{sec.label}</span>
                  <span className="m-drawer__arrow" aria-hidden="true">→</span>
                </button>
              );
            })}
          </nav>

          <div className="m-drawer__utilities">
            <button
              type="button"
              className="m-drawer__util-btn m-drawer__util-btn--primary"
              onClick={() => {
                setMenuOpen(false);
                onOpenChat();
              }}
            >
              Talk to my AI Clone ↗
            </button>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="m-drawer__util-btn"
              onClick={() => setMenuOpen(false)}
            >
              View Résumé (PDF) ↗
            </a>
            <div className="m-drawer__socials">
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
              <a href={PROFILE.whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp ↗
              </a>
              <a href={`mailto:${PROFILE.email}`}>Email ↗</a>
            </div>
            <button
              type="button"
              className="m-drawer__replay"
              onClick={() => {
                setMenuOpen(false);
                onReplayEntrance();
              }}
            >
              Replay door entrance
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
