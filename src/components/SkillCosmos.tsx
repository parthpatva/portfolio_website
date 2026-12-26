import { portfolio } from "@/data/portfolio";

const TITLES: Record<string, string> = {
  fintech: "FinTech",
  ai: "AI / ML",
  data: "Data",
  delivery: "Delivery",
};

export function SkillCosmos() {
  return (
    <section className="skill-sky" aria-label="Skills">
      <div className="skill-sky__grid">
        {portfolio.skillGroups.map((group) => (
          <div key={group.id} className="skill-sky__group">
            <p className="skill-sky__title">{TITLES[group.id] ?? group.title}</p>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill}>
                  <span className="skill-cosmos__mark" aria-hidden />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
