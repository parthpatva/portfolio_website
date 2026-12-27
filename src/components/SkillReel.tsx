"use client";

import { useState } from "react";
import { portfolio } from "@/data/portfolio";

export function SkillReel() {
  const [openId, setOpenId] = useState<string | null>(null);
  const count = portfolio.skillGroups.reduce(
    (total, group) => total + group.skills.length,
    0,
  );

  return (
    <div className="skill-stage" aria-label="Skills">
      <div className="skill-stage__head">
        <p>Skills</p>
        <p>{count} names</p>
      </div>
      <div className="skill-stage__grid">
        {portfolio.skillGroups.map((group, index) => {
          const open = openId === group.id;

          return (
            <section
              key={group.id}
              className={`skill-stage__group${open ? " is-open" : ""}`}
            >
              <button
                type="button"
                aria-expanded={open}
                onClick={() =>
                  setOpenId((current) => (current === group.id ? null : group.id))
                }
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {group.title}
              </button>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
