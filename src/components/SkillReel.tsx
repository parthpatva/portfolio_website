"use client";

import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

const skillNames = portfolio.skillGroups.flatMap((group) => group.skills);

export function SkillReel() {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(null);
  const openGroup = portfolio.skillGroups.find((group) => group.id === openId);
  const loop = prefersReducedMotion ? skillNames : [...skillNames, ...skillNames];

  return (
    <div
      className={`skill-cue${prefersReducedMotion ? " is-still" : ""}`}
      aria-label="Skills"
    >
      <div className="skill-cue__head">
        <p>Skills</p>
        <p>Select an area</p>
      </div>
      <div className="skill-cue__row">
        {portfolio.skillGroups.map((group, index) => {
          const open = openId === group.id;

          return (
            <button
              key={group.id}
              type="button"
              aria-expanded={open}
              className={open ? "is-open" : ""}
              onClick={() =>
                setOpenId((current) => (current === group.id ? null : group.id))
              }
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{group.title}</strong>
              <em>{group.skills[0]}</em>
            </button>
          );
        })}
      </div>

      <div className="skill-rail" aria-hidden>
        <div className="skill-rail__track">
          {loop.map((skill, index) => (
            <span key={`${skill}-${index}`}>{skill}</span>
          ))}
        </div>
      </div>

      {openGroup ? (
        <ul className="skill-cue__open">
          {openGroup.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      ) : (
        <p className="sr-only">
          {portfolio.skillGroups
            .map((group) => `${group.title}: ${group.skills.join(", ")}`)
            .join(". ")}
        </p>
      )}
    </div>
  );
}
