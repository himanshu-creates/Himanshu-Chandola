import { PROFILE } from '../mobileData.js';

export default function MobileHero({ onExploreProjects, onContact, onOpenChat, onOpenPhoto }) {
  return (
    <section id="home" className="m-section m-hero" aria-label="Introduction">
      <div className="m-container">
        <div className="m-hero__card">
          <div className="m-hero__kicker">
            <span className="m-eyebrow">{PROFILE.role}</span>
            <span className="m-hero__loc">{PROFILE.location}</span>
          </div>

          <h1 className="m-hero__name">{PROFILE.name}</h1>

          <p className="m-hero__tagline">{PROFILE.tagline}</p>

          {/* Editorial dual real photography showcase + sketch cloud emblem */}
          <div className="m-hero__media">
            <button
              type="button"
              className="m-hero__photo m-hero__photo--portrait"
              onClick={() =>
                onOpenPhoto({
                  src: PROFILE.portraitPhoto,
                  alt: PROFILE.portraitAlt,
                })
              }
              aria-label="Enlarge portrait photo of Himanshu Chandola"
            >
              <img
                src={PROFILE.portraitPhoto}
                alt={PROFILE.portraitAlt}
                width="320"
                height="320"
                loading="eager"
                fetchPriority="high"
              />
              <span className="m-hero__photo-cap">Tap to view</span>
            </button>

            <button
              type="button"
              className="m-hero__photo m-hero__photo--travel"
              onClick={() =>
                onOpenPhoto({
                  src: PROFILE.travelPhoto,
                  alt: PROFILE.travelAlt,
                })
              }
              aria-label="Enlarge travel photo of Himanshu Chandola"
            >
              <img
                src={PROFILE.travelPhoto}
                alt={PROFILE.travelAlt}
                width="360"
                height="225"
                loading="eager"
                fetchPriority="high"
              />
            </button>
          </div>

          {/* Primary CTAs — clean, thumb-friendly, immediately accessible */}
          <div className="m-hero__ctas">
            <button
              type="button"
              className="m-btn m-btn--primary"
              onClick={onExploreProjects}
            >
              View Projects
              <span aria-hidden="true">↓</span>
            </button>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="m-btn m-btn--secondary"
            >
              Résumé (PDF)
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="m-hero__secondary-links">
            <button
              type="button"
              className="m-chip-btn"
              onClick={onContact}
            >
              Get in touch ↗
            </button>
            <button
              type="button"
              className="m-chip-btn m-chip-btn--accent"
              onClick={onOpenChat}
            >
              Talk to my AI Clone ↗
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
