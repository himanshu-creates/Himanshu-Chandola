import { useState } from 'react';
import { HOBBIES } from '../mobileData.js';

function HobbyCard({ hobby }) {
  const [painted, setPainted] = useState(true);

  return (
    <article className="m-hobby-card">
      <button
        type="button"
        className={`m-hobby-card__media m-hobby-card__media--${hobby.device} ${painted ? 'is-painted' : ''}`}
        onClick={() => setPainted((p) => !p)}
        aria-label={`Toggle sketch and color artwork for ${hobby.shortTitle}`}
      >
        <img
          src={hobby.frontTexture}
          alt={`${hobby.shortTitle} sketch illustration`}
          className="m-hobby-card__img m-hobby-card__img--sketch"
          loading="lazy"
          decoding="async"
        />
        <img
          src={hobby.paintedFrontTexture}
          alt=""
          aria-hidden="true"
          className="m-hobby-card__img m-hobby-card__img--painted"
          loading="lazy"
          decoding="async"
        />
      </button>

      <div className="m-hobby-card__body">
        <div className="m-hobby-card__meta">
          <span>{hobby.index}</span>
          <span>{hobby.date}</span>
        </div>
        <h3 className="m-hobby-card__title">{hobby.shortTitle}</h3>
        <p className="m-hobby-card__sub">{hobby.subtitle}</p>
        <p className="m-hobby-card__desc">{hobby.description}</p>
        <ul className="m-tags" aria-label={`${hobby.shortTitle} tags`}>
          {hobby.tags.map((t) => (
            <li key={t} className="m-tag m-tag--soft">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function MobileBeyondDesign() {
  return (
    <section id="beyond" className="m-section m-beyond" aria-labelledby="m-beyond-heading">
      <div className="m-container">
        <header className="m-section-head">
          <p className="m-eyebrow">Studio · Personal Side</p>
          <h2 id="m-beyond-heading" className="m-section-title">
            Beyond Design
          </h2>
          <p className="m-section-lead">
            Part of who I am outside the screen — keeping the curiosity, energy, and inspiration flowing.
          </p>
        </header>

        <div className="m-hobby-grid">
          {HOBBIES.map((hobby) => (
            <HobbyCard key={hobby.id} hobby={hobby} />
          ))}
        </div>
      </div>
    </section>
  );
}
