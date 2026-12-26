import { portfolio } from "@/data/portfolio";

export function SkillReel() {
  return (
    <aside className="skill-board" aria-label="Skills">
      <p className="skill-board__label">Skills</p>
      <div className="skill-board__groups">
        {portfolio.skillGroups.map((group) => (
          <section key={group.id} className="skill-board__group">
            <h2>{group.title}</h2>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </aside>
  );
}
