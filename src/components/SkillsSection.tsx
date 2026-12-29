import { SKILL_GROUPS } from '../data/portfolio'

export function SkillsSection() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">Technical Arsenal</div>
            <h2 id="skills-heading" className="section-title">
              Skills by Domain
            </h2>
          </div>
          <p className="section-subtitle">
            Languages, AI/ML frameworks, LLM orchestration, backend engineering, and cloud infrastructure.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="skill-group-card">
              <div className="skill-group-head">
                <h3 className="skill-group-title">{group.area}</h3>
                <span className="skill-group-code">{group.code}</span>
              </div>
              <ul className="skill-items-list">
                {group.items.map((item) => (
                  <li key={item} className="skill-item-chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
