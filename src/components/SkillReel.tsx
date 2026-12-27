import { portfolio } from "@/data/portfolio";

export function SkillReel() {
  const count = portfolio.skillGroups.reduce(
    (total, group) => total + group.skills.length,
    0,
  );

  return (
    <div className="skill-index" aria-label="Skills">
      <div className="skill-index__head">
        <p>Skills</p>
        <p>
          {count} across {portfolio.skillGroups.length} areas
        </p>
      </div>
      <div className="skill-index__grid">
        {portfolio.skillGroups.map((group, index) => (
          <section key={group.id} className="skill-index__group">
            <h2>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {group.title}
            </h2>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
