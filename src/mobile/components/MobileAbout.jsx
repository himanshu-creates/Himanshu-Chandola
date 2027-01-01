import { PROFILE, EXPERIENCE, EDUCATION, DESIGN_APPROACH } from '../mobileData.js';

export default function MobileAbout() {
  return (
    <section id="about" className="m-section m-about" aria-labelledby="m-about-heading">
      <div className="m-container">
        <header className="m-section-head">
          <p className="m-eyebrow">About Himanshu</p>
          <h2 id="m-about-heading" className="m-section-title">
            Story &amp; Experience
          </h2>
        </header>

        {/* Story card with cloud avatar */}
        <div className="m-story-card">
          <img
            src={PROFILE.cloudAvatar}
            alt="Illustrated sketch of Himanshu resting on a cloud"
            className="m-story-card__art"
            loading="lazy"
            decoding="async"
          />
          <p className="m-story-card__bio">{PROFILE.bio}</p>
          <p className="m-story-card__phil">{PROFILE.philosophy}</p>
        </div>

        {/* Experience Timeline */}
        <div className="m-subblock">
          <h3 className="m-subblock__title">Professional Experience</h3>
          <ol className="m-timeline">
            {EXPERIENCE.map((item) => (
              <li key={item.id} className="m-timeline__item">
                <span className="m-timeline__dot" aria-hidden="true" />
                <div className="m-timeline__card">
                  <span className="m-timeline__date">{item.period}{item.type ? ` · ${item.type}` : ''}</span>
                  <h4 className="m-timeline__company">{item.company}</h4>
                  <p className="m-timeline__role">{item.role}</p>
                  <p className="m-timeline__desc">{item.summary}</p>
                  <ul className="m-timeline__list">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Education */}
        <div className="m-subblock">
          <h3 className="m-subblock__title">Education</h3>
          <div className="m-edu-card">
            <span className="m-timeline__date">{EDUCATION.period}</span>
            <h4 className="m-edu-card__degree">{EDUCATION.degree}</h4>
            <p className="m-edu-card__spec">Specialization: {EDUCATION.specialization}</p>
            <p className="m-edu-card__school">{EDUCATION.institution}</p>
          </div>
        </div>

        {/* Design Approach (from desktop floating island) */}
        <div className="m-subblock">
          <h3 className="m-subblock__title">My Design Approach</h3>
          <div className="m-approach-grid">
            {DESIGN_APPROACH.map((pillar) => (
              <div key={pillar.number} className="m-approach-card">
                <span className="m-approach-card__num">{pillar.number}</span>
                <div>
                  <h4 className="m-approach-card__title">{pillar.title}</h4>
                  <p className="m-approach-card__note">{pillar.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
