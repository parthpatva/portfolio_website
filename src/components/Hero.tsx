"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { smoothScrollTo } from "@/components/SmoothScroll";

const heroSkills = [
  { name: "Java", src: "/skills/java.svg" },
  { name: "Spring Boot", src: "/skills/spring.svg" },
  { name: "Kafka", src: "/skills/kafka.svg" },
  { name: "Angular", src: "/skills/angular.svg" },
  { name: "Flutter", src: "/skills/flutter.svg" },
  { name: "Python", src: "/skills/python.svg" },
  { name: "PostgreSQL", src: "/skills/postgresql.svg" },
  { name: "Docker", src: "/skills/docker.svg" },
] as const;

const allSkills = portfolio.skillGroups.flatMap((group) => group.skills);
const featuredWork = portfolio.projects.slice(0, 3);

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="hero" aria-labelledby="hero-heading" className="hero-real">
      <div className="hero-real__stage">
        <motion.div
          className="hero-real__copy"
          variants={fadeUpStagger}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="show"
        >
          <motion.p variants={fadeUp} className="hero-real__kicker">
            <span>{portfolio.name}</span>
            {portfolio.role} · {portfolio.location}
          </motion.p>
          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            className="hero-real__title"
          >
            I build the systems{" "}
            <span className="hero-real__hit">financial teams</span> run on.
          </motion.h1>
          <motion.p variants={fadeUp} className="hero-real__lede">
            {portfolio.headline}
          </motion.p>
          <motion.div variants={fadeUp} className="hero-real__actions">
            <button
              type="button"
              onClick={() =>
                smoothScrollTo("contact", Boolean(prefersReducedMotion))
              }
              className="btn-primary"
            >
              Let’s talk
              <ArrowUpRight className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() =>
                smoothScrollTo("projects", Boolean(prefersReducedMotion))
              }
              className="btn-secondary"
            >
              See the work
            </button>
          </motion.div>
        </motion.div>

        <motion.figure
          className="hero-real__portrait"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/profile.jpg"
            alt={`${portfolio.name}, software engineer in Mumbai`}
            fill
            loading="eager"
            fetchPriority="high"
            className="hero-real__photo"
            sizes="(max-width: 900px) 100vw, 46vw"
          />
        </motion.figure>
      </div>

      <div
        className={`hero-real__skills${prefersReducedMotion ? " is-still" : ""}`}
      >
        <ul className="sr-only">
          {allSkills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
        <div className="hero-real__marquee" aria-hidden>
          <div className="hero-real__track">
            {[0, 1].map((copy) => (
              <ul key={copy} className="hero-real__logos">
                {heroSkills.map((skill) => (
                  <li key={`${copy}-${skill.name}`}>
                    <Image
                      src={skill.src}
                      alt=""
                      width={22}
                      height={22}
                    />
                    <span>{skill.name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-real__work">
        {featuredWork.map((project) => (
          <button
            key={project.id}
            type="button"
            className="hero-real__project"
            onClick={() =>
              smoothScrollTo("projects", Boolean(prefersReducedMotion))
            }
          >
            <span className="hero-real__shot">
              <Image
                src={project.thumbnail}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 900px) 100vw, 33vw"
              />
            </span>
            <span className="hero-real__meta">{project.category}</span>
            <span className="hero-real__name">{project.title}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
