"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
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

export function SkillOrbit({
  still,
  children,
}: {
  still: boolean;
  children?: ReactNode;
}) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className={`skill-orbit-live${still ? " is-still" : ""}`}>
      <ul className="sr-only">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <div
        className="skill-orbit-live__stage"
        onMouseLeave={() => setActive(null)}
      >
        <span className="skill-orbit-live__ticks" aria-hidden />
        <span className="skill-orbit-live__sweep" aria-hidden />
        <div className="skill-orbit-live__ring">
          {skills.map((skill, index) => {
            const logo = logos[skill];
            return (
              <button
                key={skill}
                type="button"
                className={`skill-orbit-live__mark${logo ? " has-logo" : " is-quiet"}${
                  active === skill ? " is-active" : ""
                }`}
                style={
                  {
                    "--a": `${(index / skills.length) * 360}deg`,
                  } as CSSProperties
                }
                aria-label={skill}
                onMouseEnter={() => setActive(skill)}
                onFocus={() => setActive(skill)}
                onBlur={() => setActive(null)}
              >
                <span className="skill-orbit-live__face">
                  {logo ? <img src={logo} alt="" /> : <i />}
                </span>
              </button>
            );
          })}
        </div>
        <div className="skill-orbit-live__core">{children}</div>
      </div>
      <p className="skill-orbit-live__caption" aria-live="polite">
        {active ?? "Skill index"}
      </p>
    </div>
  );
}
