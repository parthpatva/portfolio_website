export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "twitter" | "email";
}

export interface NavLink {
  label: string;
  href: string;
}

export type ProjectCategory =
  | "FinTech"
  | "AI / ML"
  | "Analytics"
  | "Founding";

export interface ProjectCaseStudy {
  challenge: string;
  architecture: string;
  highlights: string[];
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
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

export interface EducationItem {
  id: string;
  school: string;
  credential: string;
  /** e.g. "Undergraduate degree", "Higher secondary", "Secondary" */
  level: string;
  location?: string;
  startYear?: number;
  endYear?: number;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface PortfolioData {
  name: string;
  siteName: string;
  role: string;
  location: string;
  email: string;
  resumeUrl: string;
  focusLine: string;
  headline: string;
  aboutStatement: string;
  bio: [string, string];
  navLinks: NavLink[];
  socials: SocialLink[];
  projects: Project[];
  projectFilters: Array<"All" | ProjectCategory>;
  experience: ExperienceRole[];
  education: EducationItem[];
  skillGroups: SkillGroup[];
  certifications: string[];
  contactBlurb: string;
}

export const portfolio: PortfolioData = {
  name: "Parth Patva",
  siteName: "parthpatva.com",
  role: "Software Engineer · Veefin",
  location: "Mumbai",
  email: "parthpatva29@gmail.com",
  resumeUrl: "/resume.pdf",
  focusLine:
    "Deep in FinTech platforms · Built as a founder · Always leveling up in systems & AI",
  headline:
    "I own hard product problems end to end — production FinTech platforms, multi-tenant workflows, and applied AI — and I keep raising the bar on what I can design, ship, and learn next.",
  aboutStatement:
    "I bring strong systems depth and full-stack ownership — and I stay hungry for harder problems, sharper craft, and the next level of technical excellence.",
  bio: [
    "Software engineer with production ownership on multi-tenant FinTech platforms at Veefin — trade-finance workflows, rule engines, and compliance-grade operations. Before that I led product engineering as Technical Lead & Co-Founder at OneThrive and founded ShoutMedia, so I know what it means to carry a product from idea to delivery.",
    "B.Tech in Artificial Intelligence and Machine Learning from Dwarkadas J. Sanghvi College of Engineering. Strong across Spring Boot services, Angular and Flutter clients, event-driven integrations, and applied ML. I care about depth over surface-level work — and I am deliberately growing into bigger architecture, sharper domain expertise, and higher-impact engineering.",
  ],
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#projects" },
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
      href: "https://www.linkedin.com/in/parth-patva-909452174",
      icon: "linkedin",
    },
    {
      label: "Email",
      href: "mailto:parthpatva29@gmail.com",
      icon: "email",
    },
  ],
  projectFilters: ["All", "FinTech", "AI / ML", "Analytics", "Founding"],
  projects: [
    {
      id: "trade-finance",
      title: "Trade Finance Platform",
      summary:
        "Production trade-finance platform at Veefin — Import LC, bills, guarantees, product configuration, rule engines, and SWIFT correspondence on a multi-tenant Spring + Angular stack built for real bank operations.",
      category: "FinTech",
      tech: [
        "Java 21",
        "Spring Boot",
        "Angular",
        "NestJS",
        "MySQL",
        "Kafka",
        "Redis",
      ],
      thumbnail: "/projects/trade-finance.jpg",
      caseStudy: {
        challenge:
          "Banks need a configurable, audit-ready platform for trade instruments — LC and bills operations, maker–checker controls, masters, and compliance messaging — without brittle one-off flows per product.",
        architecture:
          "Owned delivery across TRADE-CORE: Spring Boot trade services with Angular and Nest BFF layers, product/customer configuration, instrument data-entry workflows, rule-engine evaluation, workflow orchestration, and event-driven integrations for correspondence and operations.",
        highlights: [
          "End-to-end Import LC and import-bill operations — lodgement through examination to retirement",
          "Configurable product and customer masters with enforceable runtime behaviour",
          "Rule-engine evaluation, maker–checker controls, and SWIFT correspondence across the lifecycle",
        ],
      },
    },
    {
      id: "retail360",
      title: "Retail 360 Banking Platform",
      summary:
        "Full-stack retail banking product — Flutter client and Spring Boot services for accounts, transfers, cards, loans, investments, and statements with production-minded architecture.",
      category: "FinTech",
      tech: ["Flutter", "Dart", "Spring Boot", "Java", "MySQL", "REST"],
      thumbnail: "/projects/retail360.jpg",
      caseStudy: {
        challenge:
          "Retail banking needs one coherent mobile experience backed by modular services, with consistent handling of accounts, transfers, KYC, cards, and investments — each feature cannot be a one-off flow.",
        architecture:
          "Built a Flutter client (BLoC state management, secure storage, typed networking) against Spring Boot retail services covering dashboard, transfers, cards, loans, investments, and statements.",
        highlights: [
          "Cross-platform mobile banking UI with a layered, testable client architecture",
          "Broad retail feature surface — payments, cards, KYC, investments, statements",
          "Modular backend services structured for independent, reliable feature delivery",
        ],
      },
    },
    {
      id: "banking-onboarding",
      title: "Digital Banking Onboarding",
      summary:
        "KYC-led retail and corporate onboarding — applicant journeys, checklist-driven ops review, and handoff to account opening with a single source of truth for status.",
      category: "FinTech",
      tech: ["Flutter", "Spring Boot", "KYC Workflows", "REST", "MySQL"],
      thumbnail: "/projects/onboarding.jpg",
      caseStudy: {
        challenge:
          "Onboarding fails when KYC steps, document checks, and ops approvals live in disconnected tools without a shared status model — nobody can say where an application actually stands.",
        architecture:
          "Implemented onboarding flows spanning client capture and back-office review: structured applicant profiles, document and checklist states, review decisions, and handoff to account-opening processes.",
        highlights: [
          "End-to-end KYC tracking against one shared status model",
          "Ops review with explicit approve / refer-back decisions",
          "Mobile capture tightly aligned with backend onboarding services",
        ],
      },
    },
    {
      id: "onethrive",
      title: "OneThrive",
      summary:
        "AI-assisted employee engagement platform — Technical Lead & Co-Founder ownership of product direction, systems design, stakeholder alignment, and delivery.",
      category: "Founding",
      tech: ["AI Automation", "Product Design", "Systems Design", "Workflows"],
      thumbnail: "/projects/onethrive.jpg",
      caseStudy: {
        challenge:
          "Employee engagement does not improve from a dashboard alone — recommendations, recurring team workflows, and follow-through have to be connected.",
        architecture:
          "Led product and engineering as co-founder: defined engagement workflows, aligned stakeholders on priorities, and shaped AI-assisted features around recurring team routines.",
        highlights: [
          "Full product and technical ownership as Technical Lead & Co-Founder",
          "Engagement systems designed around recurring routines, not one-off campaigns",
          "Roadmap leadership, stakeholder communication, and accountable delivery",
        ],
      },
    },
    {
      id: "geo-analytics",
      title: "Geospatial Threat Analytics",
      summary:
        "Advanced spatial analytics on multi-decade incident data — interactive 3D globe views with Cesium and Pydeck that go beyond flat heatmaps.",
      category: "Analytics",
      tech: ["Python", "CesiumJS", "Pydeck", "Geospatial", "Jupyter"],
      githubUrl:
        "https://github.com/parthpatva/Global-Terrorism-Analytics-Trends-Tactics-and-Geospatial-Analysis",
      thumbnail: "/projects/geospatial.jpg",
      caseStudy: {
        challenge:
          "Large historical datasets are difficult to interpret without spatial context and a clear visual hierarchy.",
        architecture:
          "Analyzed multi-decade public incident data and visualized patterns on interactive 3D globe views to surface regional and tactical shifts over time.",
        highlights: [
          "Spatial analytics that surface patterns flat 2D heatmaps miss",
          "Interactive 3D globe visualization (Cesium / Pydeck)",
          "Clear breakdowns by region, period, and tactic",
        ],
      },
    },
    {
      id: "mpt-optimizer",
      title: "Indian Market Portfolio Optimizer",
      summary:
        "Quantitative portfolio construction for Indian equities — Modern Portfolio Theory and Black–Litterman for disciplined, risk-aware allocation.",
      category: "Analytics",
      tech: ["Python", "MPT", "Black–Litterman", "Quant", "Jupyter"],
      githubUrl:
        "https://github.com/parthpatva/indian-market-portfolio-optimization",
      thumbnail: "/projects/mpt.jpg",
      caseStudy: {
        challenge:
          "Allocation needs disciplined, risk-adjusted frameworks — not ad-hoc stock lists.",
        architecture:
          "Implemented portfolio-construction workflows that balance expected return against risk using classical optimization models over selected NSE-listed equities.",
        highlights: [
          "Risk-adjusted allocation grounded in classical quant models",
          "Mean–variance optimization with Black–Litterman views",
          "Notebook-driven, reproducible analysis pipeline",
        ],
      },
    },
    {
      id: "ai-glasses",
      title: "AI Assistive Vision",
      summary:
        "Real-time computer-vision prototype — YOLO-based object awareness and assistive navigation experiments under low-latency constraints.",
      category: "AI / ML",
      tech: ["Python", "YOLO", "Computer Vision", "OpenCV"],
      githubUrl: "https://github.com/parthpatva/ai-glasses",
      thumbnail: "/projects/ai-glasses.jpg",
      caseStudy: {
        challenge:
          "Assistive vision needs object detection fast enough to be useful while the user is moving, on everyday capture hardware — heavyweight models do not meet that constraint.",
        architecture:
          "Combined YOLO-based detection with live camera capture and navigation helpers into a lightweight assistive prototype.",
        highlights: [
          "Low-latency YOLO detection from a live camera feed",
          "Assistive navigation prototype scenarios",
          "Public codebase for inspection and iteration",
        ],
      },
    },
  ],
  experience: [
    {
      id: "veefin",
      company: "Veefin",
      role: "Software Engineer",
      location: "Mumbai Metropolitan Region",
      startDate: "Mar 2026",
      endDate: "Present",
      bullets: [
        "Owning production trade-finance capabilities across Import LC / bills, product configuration, rule evaluation, and multi-tenant back-office workflows.",
        "Shipping end-to-end across Spring Boot services, Angular UI, Kafka-driven integrations, and compliance-sensitive correspondence flows.",
        "Raising quality on maker–checker controls, auditability, and reliable instrument processing under real bank operating constraints.",
      ],
    },
    {
      id: "onethrive",
      company: "OneThrive",
      role: "Technical Lead & Co-Founder",
      location: "Mumbai, India",
      startDate: "Apr 2025",
      endDate: "Mar 2026",
      bullets: [
        "Led an AI-assisted engagement platform from product design through engineering delivery — full ownership, not handoff theater.",
        "Drove stakeholder alignment so roadmap calls stayed tied to business outcomes and technical reality.",
        "Architected workflows and operating systems built to scale beyond the first customers.",
      ],
    },
    {
      id: "shoutmedia",
      company: "ShoutMedia",
      role: "Founder",
      location: "Mumbai, India",
      startDate: "Apr 2024",
      endDate: "Oct 2025",
      bullets: [
        "Founded and ran a growth-focused digital agency — strategy, creative direction, and accountable delivery for client brands.",
        "Owned the full client relationship from engagement through execution, with a bias for clarity and follow-through.",
        "Built lean operating practices that kept quality high and timelines honest.",
      ],
    },
    {
      id: "gochanakya",
      company: "GoChanakya",
      role: "Data Analytics & UI/UX Developer",
      location: "Mumbai, India",
      startDate: "May 2023",
      endDate: "Jun 2024",
      bullets: [
        "Delivered analytics and UI/UX that turned raw product data into decision-ready exploration surfaces.",
        "Bridged analytical rigor with clear visualization and interaction patterns.",
        "Worked across analytics and design so insights stayed practical, not decorative.",
      ],
    },
  ],
  education: [
    {
      id: "djsce",
      school: "Dwarkadas J. Sanghvi College of Engineering",
      credential: "B.Tech, Artificial Intelligence and Machine Learning",
      level: "Undergraduate degree",
      startYear: 2021,
      endYear: 2025,
    },
    {
      id: "nirmala",
      school: "Nirmala Memorial Foundation College of Commerce & Science",
      credential: "HSC — Higher Secondary Certificate (Class XII)",
      level: "Higher secondary",
      endYear: 2021,
    },
    {
      id: "kapol",
      school: "Kapol Vidyanidhi International School",
      credential: "Secondary education (Class X)",
      level: "Secondary",
      location: "India",
    },
  ],
  skillGroups: [
    {
      id: "fintech",
      title: "FinTech & Banking Platforms",
      description:
        "Production-grade backend, web, and mobile delivery for high-stakes financial products",
      skills: [
        "Java 21",
        "Spring Boot",
        "Angular",
        "NestJS",
        "Kafka",
        "MySQL",
        "Redis",
        "Flutter",
        "REST APIs",
        "Workflow systems",
        "Multi-tenant platforms",
        "Maker–checker controls",
      ],
    },
    {
      id: "ai",
      title: "AI & Machine Learning",
      description:
        "Applied ML depth — from classical models to computer vision and generative systems",
      skills: [
        "Machine Learning",
        "Deep Learning",
        "Computer Vision",
        "NLP",
        "Generative AI",
        "Python",
        "YOLO",
        "Predictive Modeling",
      ],
    },
    {
      id: "data",
      title: "Data & Analytics",
      description:
        "Turning operational and market data into sharp, decision-ready insight",
      skills: [
        "SQL",
        "PostgreSQL",
        "Power BI",
        "Data Visualization",
        "Quant analysis",
        "Geospatial analytics",
      ],
    },
    {
      id: "delivery",
      title: "Systems, Product & Delivery",
      description:
        "Architecture, ownership, and leadership beyond any single framework",
      skills: [
        "Systems Design",
        "Product Design",
        "UI/UX",
        "Docker",
        "Stakeholder communication",
        "Execution ownership",
        "Technical leadership",
      ],
    },
  ],
  certifications: [
    "Google AI/ML Virtual Internship",
    "Generative AI",
    "Machine Learning A-Z: AI, Python & R + ChatGPT Prize [2025]",
    "J.P. Morgan — Quantitative Research Job Simulation",
    "Deloitte Australia — Data Analytics Job Simulation",
    "Build Your First Chatbot",
    "Python Basic",
  ],
  contactBlurb:
    "I am building hard things and looking for the next challenge that stretches me. Collaborations, ambitious product problems, and sharp technical conversations — email is best.",
};
