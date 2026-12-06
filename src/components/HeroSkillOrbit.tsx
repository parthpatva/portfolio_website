"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

/** Curated orbit set — enough to feel alive, not crowded */
const ORBIT_SKILLS = [
  "Java 21",
  "Spring Boot",
  "Angular",
  "Kafka",
  "Flutter",
  "NestJS",
  "Python",
  "ML",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Systems Design",
] as const;

export function HeroSkillOrbit() {
  const prefersReducedMotion = useReducedMotion();
  const skills = ORBIT_SKILLS;

  return (
    <div
      className="hero-orbit"
      role="img"
      aria-label={`${portfolio.name} surrounded by skills: ${skills.join(", ")}`}
    >
      <div className="hero-orbit__halo" aria-hidden />

      {!prefersReducedMotion ? (
        <div className="hero-orbit__track" aria-hidden>
          {skills.map((skill, index) => {
            const angle = (360 / skills.length) * index;
            return (
              <div
                key={skill}
                className="hero-orbit__slot"
                style={{ ["--orbit-a" as string]: `${angle}deg` }}
              >
                <div className="hero-orbit__keeper">
                  <span
                    className="hero-orbit__chip liquid-glass"
                    style={{
                      transform: `rotate(calc(-1 * var(--orbit-a)))`,
                    }}
                  >
                    {skill}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <ul className="hero-orbit__static" aria-label="Skills">
          {skills.slice(0, 8).map((skill) => (
            <li key={skill} className="hero-orbit__chip liquid-glass">
              {skill}
            </li>
          ))}
        </ul>
      )}

      <div className="hero-orbit__core liquid-glass-frame">
        <div className="hero-orbit__photo">
          <Image
            src="/profile.jpg"
            alt={portfolio.name}
            fill
            priority
            unoptimized
            className="object-cover object-[center_18%]"
            sizes="(max-width: 1024px) 70vw, 22rem"
          />
        </div>
      </div>
    </div>
  );
}
