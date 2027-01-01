import { useState } from 'react';
import { MOBILE_PROJECTS } from '../mobileData.js';

function MobileProjectCard({ project }) {
  const [showColor, setShowColor] = useState(true);

  return (
    <article className="m-proj-card">
      <div className="m-proj-card__head">
        <span className="m-proj-card__num">PROJECT {project.index} / {String(MOBILE_PROJECTS.length).padStart(2, '0')}</span>
        <span className="m-proj-card__cat">{project.category}</span>
      </div>

      {/* Preview container preserves natural 1:2 portrait poster ratio without ugly cropping */}
      <div className="m-proj-card__media-wrap">
        <button
          type="button"
          className={`m-proj-card__media ${showColor ? 'is-painted' : ''}`}
          onClick={() => setShowColor((prev) => !prev)}
          aria-label={`Toggle sketch and color preview for ${project.title}`}
        >
          <img
            src={project.front}
            alt={`${project.title} — ${project.subtitle} sketch preview`}
            className="m-proj-card__img m-proj-card__img--sketch"
            loading="lazy"
            decoding="async"
          />
          <img
            src={project.painted}
            alt=""
            aria-hidden="true"
            className="m-proj-card__img m-proj-card__img--painted"
            loading="lazy"
            decoding="async"
          />
          <span className="m-proj-card__toggle-hint">
            {showColor ? 'Color' : 'Sketch'} · Tap to flip
          </span>
        </button>
      </div>

      <div className="m-proj-card__body">
        <h3 className="m-proj-card__title">{project.title}</h3>
        <p className="m-proj-card__sub">
          {project.role}
          {project.location ? ` · ${project.location}` : ''}
        </p>

        <p className="m-proj-card__desc">{project.description}</p>

        {project.features && project.features.length > 0 && (
          <ul className="m-proj-card__features" aria-label={`${project.title} key features`}>
            {project.features.slice(0, 4).map((feat) => (
              <li key={feat}>{feat}</li>
            ))}
          </ul>
        )}

        <ul className="m-tags" aria-label={`${project.title} disciplines and stack`}>
          {project.tags.map((tag) => (
            <li key={tag} className="m-tag">
              {tag}
            </li>
          ))}
        </ul>

        <div className="m-proj-card__actions">
          <a
            href={project.primaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="m-btn m-btn--primary"
          >
            {project.primaryLabel}
            <span aria-hidden="true">↗</span>
          </a>
          {project.caseStudyUrl && (
            <a
              href={project.caseStudyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="m-btn m-btn--secondary"
            >
              View Case Study
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function MobileProjects() {
  return (
    <section id="projects" className="m-section m-projects" aria-labelledby="m-projects-heading">
      <div className="m-container">
        <header className="m-section-head">
          <p className="m-eyebrow">Projects · 01 — {String(MOBILE_PROJECTS.length).padStart(2, '0')}</p>
          <h2 id="m-projects-heading" className="m-section-title">
            Selected Work
          </h2>
          <p className="m-section-lead">
            End-to-end product design case studies, Figma web &amp; mobile concepts, and a published app — tap any preview to switch between sketch and color.
          </p>
        </header>

        <div className="m-proj-list">
          {MOBILE_PROJECTS.map((project) => (
            <MobileProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
