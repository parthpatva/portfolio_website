"use client";

import { useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";

const logos: Record<string, string> = {
  "Java 21": "/skills/java.svg",
  "Spring Boot": "/skills/spring.svg",
  Angular: "/skills/angular.svg",
  NestJS: "/skills/nestjs.svg",
  Kafka: "/skills/kafka.svg",
  Redis: "/skills/redis.svg",
  Flutter: "/skills/flutter.svg",
  Python: "/skills/python.svg",
  PostgreSQL: "/skills/postgresql.svg",
  Docker: "/skills/docker.svg",
  "Systems Design": "/skills/systems.svg",
  "Machine Learning": "/skills/tensorflow.svg",
};

const skills = portfolio.skillGroups.flatMap((group) => group.skills);

export function SkillReel({ still }: { still: boolean }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = skills[index] ?? skills[0];
  const logo = logos[current];

  useEffect(() => {
    if (still || paused) return;
    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % skills.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, [paused, still]);

  return (
    <div
      className="skill-reel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <ul className="sr-only">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <div className="skill-reel__lane" aria-hidden>
        <div
          className={`skill-reel__track${still ? " is-still" : ""}${
            paused ? " is-paused" : ""
          }`}
        >
          {[...skills, ...skills].map((skill, itemIndex) => {
            const mark = logos[skill];
            return (
              <span className="skill-reel__chip" key={`${skill}-${itemIndex}`}>
                {mark ? <img src={mark} alt="" /> : <i />}
              </span>
            );
          })}
        </div>
      </div>
      <div className="skill-reel__credit">
        <button
          type="button"
          className="skill-reel__step"
          aria-label="Previous skill"
          onClick={() =>
            setIndex((value) => (value - 1 + skills.length) % skills.length)
          }
        >
          Prev
        </button>
        <p className="skill-reel__now" aria-live="polite">
          <span className="skill-reel__mark">
            {logo ? <img src={logo} alt="" /> : <i />}
          </span>
          <span>{current}</span>
        </p>
        <button
          type="button"
          className="skill-reel__step"
          aria-label="Next skill"
          onClick={() => setIndex((value) => (value + 1) % skills.length)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
