export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "twitter" | "email";
}

export interface NavLink {
  label: string;
  href: string;
}

export type ProjectCategory = "Web Apps" | "Systems" | "Open Source";

export interface ProjectCaseStudy {
  challenge: string;
  architecture: string;
  metrics: string[];
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  tech: string[];
  githubUrl: string;
  liveUrl: string;
  thumbnail: string;
  caseStudy: ProjectCaseStudy;
}

export interface ExperienceRole {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: [string, string, string];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface PortfolioData {
  name: string;
  role: string;
  location: string;
  email: string;
  resumeUrl: string;
  availability: string;
  headline: string;
  bio: [string, string];
  navLinks: NavLink[];
  socials: SocialLink[];
  projects: Project[];
  projectFilters: Array<"All" | ProjectCategory>;
  experience: ExperienceRole[];
  skills: SkillCategory[];
  contactBlurb: string;
}

export const portfolio: PortfolioData = {
  name: "Parth Patva",
  role: "Full-Stack Software Engineer",
  location: "San Francisco Bay Area",
  email: "parth.patva@example.com",
  resumeUrl: "/resume.pdf",
  availability: "Available for Q1 roles",
  headline:
    "I design and ship reliable full-stack products that turn complex workflows into fast, delightful software.",
  bio: [
    "I build end-to-end web systems with TypeScript, React, and cloud-native backends—focused on performance, clarity, and measurable business outcomes.",
    "From zero-to-one MVPs to production platforms serving thousands of users, I care about clean architecture and shipping with confidence.",
  ],
  navLinks: [
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/parthpatva",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/parthpatva",
      icon: "linkedin",
    },
    {
      label: "X / Twitter",
      href: "https://x.com/parthpatva",
      icon: "twitter",
    },
    {
      label: "Email",
      href: "mailto:parth.patva@example.com",
      icon: "email",
    },
  ],
  projectFilters: ["All", "Web Apps", "Systems", "Open Source"],
  projects: [
    {
      id: "atlas-dashboard",
      title: "Atlas Ops Dashboard",
      summary:
        "Cut incident triage time 42% with a real-time ops console for distributed services.",
      category: "Web Apps",
      tech: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "WebSockets"],
      githubUrl: "https://github.com/parthpatva/atlas-ops",
      liveUrl: "https://atlas-ops.example.com",
      thumbnail: "/projects/atlas.svg",
      caseStudy: {
        challenge:
          "On-call engineers jumped between five tools to diagnose outages, delaying mean-time-to-recovery and creating noisy handoffs.",
        architecture:
          "Built a Next.js command center backed by a Node ingestion pipeline, Redis pub/sub for live events, and Postgres for durable incident timelines with role-based access.",
        metrics: [
          "42% faster median triage",
          "18% reduction in false-positive pages",
          "Sub-200ms live event latency at p95",
        ],
      },
    },
    {
      id: "ledger-api",
      title: "Ledger Transaction API",
      summary:
        "Scaled a double-entry payments API to 12k TPS with idempotent writes and audit trails.",
      category: "Systems",
      tech: ["Go", "gRPC", "Kafka", "Postgres", "Kubernetes"],
      githubUrl: "https://github.com/parthpatva/ledger-api",
      liveUrl: "https://docs.ledger.example.com",
      thumbnail: "/projects/ledger.svg",
      caseStudy: {
        challenge:
          "Legacy payment writes were not idempotent, causing duplicate settlements and fragile reconciliation during peak traffic.",
        architecture:
          "Replaced the monolith path with a gRPC ledger service, Kafka outbox for eventual consistency, and partitioned Postgres for append-only journal entries.",
        metrics: [
          "12k TPS sustained in load tests",
          "Zero duplicate settlements in 90 days",
          "99.99% write availability",
        ],
      },
    },
    {
      id: "flowkit",
      title: "FlowKit UI Primitives",
      summary:
        "Open-source React + Tailwind kit adopted by 1.8k+ developers for accessible app shells.",
      category: "Open Source",
      tech: ["React", "Tailwind CSS", "Storybook", "Vitest"],
      githubUrl: "https://github.com/parthpatva/flowkit",
      liveUrl: "https://flowkit.example.com",
      thumbnail: "/projects/flowkit.svg",
      caseStudy: {
        challenge:
          "Teams repeatedly rebuilt navigation, dialogs, and form patterns with inconsistent accessibility and theming.",
        architecture:
          "Published a typed component library with dark-mode tokens, keyboard-first overlays, and Storybook-driven visual regression coverage.",
        metrics: [
          "1.8k+ GitHub stars",
          "96% Storybook a11y pass rate",
          "Used in 40+ public repos",
        ],
      },
    },
    {
      id: "pulse-analytics",
      title: "Pulse Product Analytics",
      summary:
        "Delivered self-serve funnel analytics that increased experiment velocity 2.3×.",
      category: "Web Apps",
      tech: ["React", "Python", "FastAPI", "ClickHouse", "dbt"],
      githubUrl: "https://github.com/parthpatva/pulse-analytics",
      liveUrl: "https://pulse.example.com",
      thumbnail: "/projects/pulse.svg",
      caseStudy: {
        challenge:
          "Product teams waited days for ad-hoc SQL reports, slowing experimentation and feature decisions.",
        architecture:
          "Implemented a FastAPI + ClickHouse analytics layer with a React exploration UI, dbt models for funnel definitions, and cached cohort queries.",
        metrics: [
          "2.3× more experiments / quarter",
          "Report wait time from days → minutes",
          "35% lift in retained weekly active users",
        ],
      },
    },
    {
      id: "edge-cache",
      title: "Edge Cache Gateway",
      summary:
        "Designed a multi-region edge cache that dropped API p95 latency by 61%.",
      category: "Systems",
      tech: ["Rust", "Cloudflare Workers", "Terraform", "Prometheus"],
      githubUrl: "https://github.com/parthpatva/edge-cache",
      liveUrl: "https://status.edge.example.com",
      thumbnail: "/projects/edge.svg",
      caseStudy: {
        challenge:
          "Global clients hit a single-region origin, creating high tail latency and uneven cache hit ratios.",
        architecture:
          "Shipped a Rust WASM edge gateway with stale-while-revalidate policies, regional invalidation hooks, and Terraform-managed observability.",
        metrics: [
          "61% lower p95 latency",
          "89% cache hit rate",
          "40% origin egress savings",
        ],
      },
    },
    {
      id: "devport",
      title: "DevPort CLI",
      summary:
        "Open-source local environment CLI that bootstraps services in under 60 seconds.",
      category: "Open Source",
      tech: ["Node.js", "TypeScript", "Docker", "Commander"],
      githubUrl: "https://github.com/parthpatva/devport",
      liveUrl: "https://devport.example.com",
      thumbnail: "/projects/devport.svg",
      caseStudy: {
        challenge:
          "New engineers spent half a day wiring Docker Compose, env files, and seed data before writing code.",
        architecture:
          "Created a typed CLI that orchestrates containers, health checks, and secret templates with one declarative config file.",
        metrics: [
          "Cold start under 60s",
          "Onboarding time −70%",
          "500+ weekly npm downloads",
        ],
      },
    },
  ],
  experience: [
    {
      id: "northstar",
      company: "Northstar Labs",
      role: "Senior Full-Stack Engineer",
      location: "Remote · US",
      startDate: "2023",
      endDate: "Present",
      bullets: [
        "Led redesign of the customer portal serving 85k MAU, improving Core Web Vitals LCP from 3.8s to 1.4s.",
        "Built a typed GraphQL BFF that reduced frontend payload size 31% and cut API error rates in half.",
        "Mentored 4 engineers through design reviews and established CI quality gates adopted org-wide.",
      ],
    },
    {
      id: "helix",
      company: "Helix Commerce",
      role: "Software Engineer",
      location: "San Francisco, CA",
      startDate: "2021",
      endDate: "2023",
      bullets: [
        "Shipped checkout modernization that increased conversion 11% and recovered $2.4M annual revenue.",
        "Migrated critical services to Kubernetes with blue/green deploys, achieving 99.95% uptime.",
        "Owned observability stack (OpenTelemetry + Grafana) that cut MTTR from 47m to 18m.",
      ],
    },
    {
      id: "cascade",
      company: "Cascade Systems",
      role: "Software Engineer Intern → Junior Engineer",
      location: "Austin, TX",
      startDate: "2019",
      endDate: "2021",
      bullets: [
        "Built internal inventory tooling used by 120 warehouse operators, eliminating 8 hrs/week of spreadsheet work.",
        "Implemented automated integration tests covering 70% of critical API paths before production rollout.",
        "Partnered with design to launch a responsive admin console used across 3 regional hubs.",
      ],
    },
  ],
  skills: [
    {
      id: "frontend",
      title: "Frontend",
      description: "Interfaces that feel fast, accessible, and intentional.",
      skills: [
        "React / Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "Accessibility (WCAG)",
        "Design Systems",
      ],
    },
    {
      id: "backend",
      title: "Backend",
      description: "APIs and data layers built for correctness at scale.",
      skills: [
        "Node.js",
        "Go",
        "PostgreSQL",
        "Redis",
        "GraphQL / REST",
        "Event-driven design",
      ],
    },
    {
      id: "devops",
      title: "DevOps / Cloud",
      description: "Reliable delivery from commit to production.",
      skills: [
        "AWS",
        "Kubernetes",
        "Docker",
        "Terraform",
        "CI/CD (GitHub Actions)",
        "Observability",
      ],
    },
    {
      id: "tools",
      title: "Tools",
      description: "The everyday craft that keeps velocity high.",
      skills: [
        "Git",
        "Figma",
        "Storybook",
        "Vitest / Jest",
        "Postman",
        "Linear / Jira",
      ],
    },
  ],
  contactBlurb:
    "Open to full-time roles, contract engagements, and thoughtful collaborations. Prefer email for introductions—I usually reply within one business day.",
};
