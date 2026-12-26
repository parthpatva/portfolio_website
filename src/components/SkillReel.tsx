"use client";

import { useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";

const skills = portfolio.skillGroups.flatMap((group) => group.skills);

export function SkillReel({ still }: { still: boolean }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = skills[index] ?? skills[0];
  const lap = String(index + 1).padStart(2, "0");
  const total = String(skills.length).padStart(2, "0");

  useEffect(() => {
    if (still || paused) return;
    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % skills.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [paused, still]);

  return (
    <div
      className={`pace-disc${still ? " is-still" : ""}${paused ? " is-paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <ul className="sr-only">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <div className="pace-disc__stage">
        <div className="pace-disc__track" aria-hidden />
        <div className="pace-disc__orbit" aria-hidden>
          <span className="pace-disc__marker" />
        </div>
        <div className="pace-disc__record" aria-hidden>
          <span className="pace-disc__groove" />
          <span className="pace-disc__groove" />
          <span className="pace-disc__groove" />
          <span className="pace-disc__lane" />
        </div>
        <div className="pace-disc__label">
          <p className="pace-disc__meta">
            Lap {lap}
            <span>{total}</span>
          </p>
          <p className="pace-disc__skill" aria-live="polite">
            {current}
          </p>
        </div>
      </div>

      <div className="pace-disc__steps">
        <button
          type="button"
          aria-label="Previous skill"
          onClick={() =>
            setIndex((value) => (value - 1 + skills.length) % skills.length)
          }
        >
          Prev
        </button>
        <button
          type="button"
          aria-label="Next skill"
          onClick={() => setIndex((value) => (value + 1) % skills.length)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
