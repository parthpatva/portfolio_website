"use client";

import { useState } from "react";
import { portfolio } from "@/data/portfolio";

export function SkillReel() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="skill-credits" aria-label="Skills">
      <div className="skill-credits__head">
        <p>Skills</p>
        <p>{portfolio.skillGroups.length} areas</p>
      </div>
      <div className="skill-credits__list">
        {portfolio.skillGroups.map((group, index) => {
          const open = openId === group.id;
          const preview = group.skills.slice(0, 3).join("  ·  ");

          return (
            <section
              key={group.id}
              className={`skill-credits__row${open ? " is-open" : ""}`}
            >
              <button
                type="button"
                aria-expanded={open}
                onClick={() =>
                  setOpenId((current) => (current === group.id ? null : group.id))
                }
              >
                <span className="skill-credits__num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="skill-credits__title">{group.title}</span>
                <span className="skill-credits__preview" aria-hidden>
                  {preview}
                </span>
              </button>
              <ul hidden={!open}>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              {open ? null : (
                <p className="sr-only">{group.skills.join(", ")}</p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
