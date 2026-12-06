"use client";

import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { stickerWash } from "@/lib/stickers";

function flattenSkills() {
  return portfolio.skillGroups.flatMap((group) =>
    group.skills.map((skill) => ({
      skill,
      group: group.title,
    })),
  );
}

function MarqueeRow({
  items,
  reverse = false,
  duration = 36,
}: {
  items: { skill: string; group: string }[];
  reverse?: boolean;
  duration?: number;
}) {
  const track = [...items, ...items];

  return (
    <div className="flex overflow-hidden">
      <ul
        className={`flex w-max gap-3 py-1.5 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
        style={{ animationDuration: `${duration}s` }}
      >
        {track.map((item, index) => (
          <li
            key={`${item.skill}-${index}`}
            className="sticker shrink-0 whitespace-nowrap text-[0.95rem]"
            style={{ background: stickerWash(index) }}
          >
            <span className="sr-only">{item.group}: </span>
            {item.skill}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SkillsMarquee() {
  const prefersReducedMotion = useReducedMotion();
  const skills = flattenSkills();
  const mid = Math.ceil(skills.length / 2);
  const rowA = skills.slice(0, mid);
  const rowB = skills.slice(mid);

  if (prefersReducedMotion) {
    return (
      <section
        aria-label="Skills"
        className="border-y border-border bg-background py-5"
      >
        <div className="site-shell">
          <ul className="flex flex-wrap gap-2.5">
            {skills.map((item, index) => (
              <li
                key={item.skill}
                className="sticker"
                style={{ background: stickerWash(index) }}
              >
                {item.skill}
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Skills"
      className="relative overflow-hidden border-y border-border bg-background py-5"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[var(--shell-pad)] bg-gradient-to-r from-white to-transparent dark:from-background sm:w-20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[var(--shell-pad)] bg-gradient-to-l from-white to-transparent dark:from-background sm:w-20"
      />

      <div className="space-y-2.5">
        <MarqueeRow items={rowA} duration={34} />
        <MarqueeRow items={rowB} reverse duration={40} />
      </div>
    </section>
  );
}
