import { SKILL_GROUPS } from '../mobileData.js';

export default function MobileSkills() {
  return (
    <section id="skills" className="m-section m-skills" aria-labelledby="m-skills-heading">
      <div className="m-container">
        <header className="m-section-head">
          <p className="m-eyebrow">Capabilities &amp; Craft</p>
          <h2 id="m-skills-heading" className="m-section-title">
            Skills &amp; Tools
          </h2>
          <p className="m-section-lead">
            Bridging user-centered interface design with practical frontend understanding.
          </p>
        </header>

        <div className="m-skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="m-skill-group">
              <h3 className="m-skill-group__title">{group.title}</h3>
              <ul className="m-skill-list">
                {group.items.map((skill) => (
                  <li key={skill} className="m-skill-pill">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
