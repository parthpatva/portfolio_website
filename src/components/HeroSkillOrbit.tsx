"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

export function HeroSkillOrbit() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="skill-disc">
      <div className={`skill-field${prefersReducedMotion ? " is-still" : ""}`}>
        <div className="skill-field__platter" aria-hidden>
          <span className="skill-field__tick" />
        </div>
        <span className="skill-field__orbit" aria-hidden />

        <div className="skill-field__core">
          <span className="skill-field__photo">
            <Image
              src="/profile.jpg"
              alt={portfolio.name}
              fill
              priority
              unoptimized
              className="object-cover object-[center_18%]"
              sizes="(max-width: 1024px) 56vw, 18rem"
            />
          </span>
        </div>
      </div>
    </div>
  );
}
