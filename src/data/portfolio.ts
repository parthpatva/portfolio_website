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
  focusLine: "Now: FinTech platforms · Background: founding, product engineering & applied AI",
  headline:
    "I design and ship complex software products — platform workflows, web and mobile clients, and applied AI systems built for real users and real operations.",
  aboutStatement:
    "I work across the whole product — services, clients, and the AI in between — turning ambiguous problems into systems people can rely on.",
  bio: [
    "Software engineer focused on reliable product systems. At Veefin I work on multi-tenant FinTech platforms; before that I led product engineering as Technical Lead & Co-Founder at OneThrive and founded ShoutMedia.",
    "B.Tech in Artificial Intelligence and Machine Learning from Dwarkadas J. Sanghvi College of Engineering. My work spans backend services (Spring Boot), web and mobile clients (Angular, Flutter), and applied ML — so I can contribute across a product, not just one layer of it.",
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
        "Enterprise trade-finance back office at Veefin — Import LC, bills, guarantees, product configuration, rule evaluation, and SWIFT correspondence on a multi-tenant Spring + Angular stack.",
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
          "Banks need a configurable platform for trade instruments — LC and bills operations, maker–checker controls, masters, and compliance messaging — without brittle one-off flows per product.",
        architecture:
          "Contributed across TRADE-CORE: Spring Boot trade services with Angular and Nest BFF layers, product/customer configuration, instrument data-entry workflows, rule-engine evaluation, workflow orchestration, and event-driven integrations for correspondence and operations.",
        highlights: [
          "Import LC issuance and import-bill operations, from document lodgement through examination to retirement",
          "Product and customer configuration with enforceable runtime behaviour",
          "Rule-engine evaluation, maker–checker approvals, and SWIFT correspondence across the lifecycle",
        ],
      },
    },
    {
      id: "retail360",
      title: "Retail 360 Banking Platform",
      summary:
        "Retail banking experience spanning a Flutter client and Spring Boot services for accounts, transfers, cards, loans, investments, and statements.",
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
          "Retail feature surface across payments, cards, KYC, investments, and statements",
          "Modular backend services structured so features can be delivered independently",
        ],
      },
    },
    {
      id: "banking-onboarding",
      title: "Digital Banking Onboarding",
      summary:
        "Retail and corporate onboarding — KYC-led applicant journeys, checklist-driven review, and ops consoles that hand off approved applicants to account opening.",
      category: "FinTech",
      tech: ["Flutter", "Spring Boot", "KYC Workflows", "REST", "MySQL"],
      thumbnail: "/projects/onboarding.jpg",
      caseStudy: {
        challenge:
          "Onboarding fails when KYC steps, document checks, and ops approvals live in disconnected tools without a shared status model — nobody can say where an application actually stands.",
        architecture:
          "Implemented onboarding flows spanning client capture and back-office review: structured applicant profiles, document and checklist states, review decisions, and handoff to account-opening processes.",
        highlights: [
          "End-to-end KYC and applicant progress tracking against one status model",
          "Ops review surfaces with explicit approve / refer-back decisions",
          "Mobile capture aligned with backend onboarding services",
        ],
      },
    },
    {
      id: "onethrive",
      title: "OneThrive",
      summary:
        "AI-assisted employee engagement platform led as Technical Lead & Co-Founder — product direction, stakeholder alignment, and scalable operating workflows.",
      category: "Founding",
      tech: ["AI Automation", "Product Design", "Systems Design", "Workflows"],
      thumbnail: "/projects/onethrive.jpg",
      caseStudy: {
        challenge:
          "Employee engagement does not improve from a dashboard alone — recommendations, recurring team workflows, and follow-through have to be connected.",
        architecture:
          "Led product and engineering direction as co-founder: defined the engagement workflows, aligned stakeholders on priorities, and shaped AI-assisted features around recurring team routines.",
        highlights: [
          "Product and technical leadership as Technical Lead & Co-Founder",
          "Engagement workflows designed around recurring team routines, not one-off campaigns",
          "Roadmap, stakeholder communication, and delivery ownership",
        ],
      },
    },
    {
      id: "geo-analytics",
      title: "Geospatial Threat Analytics",
      summary:
        "Interactive 3D globe analytics over historical incident data — spatial context beyond flat heatmaps using Cesium and Pydeck.",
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
          "Spatial analytics beyond flat 2D heatmaps",
          "Interactive 3D globe visualization (Cesium / Pydeck)",
          "Breakdowns by region, period, and tactic",
        ],
      },
    },
    {
      id: "mpt-optimizer",
      title: "Indian Market Portfolio Optimizer",
      summary:
        "Portfolio construction for Indian equities using Modern Portfolio Theory and the Black–Litterman model for risk-aware allocation.",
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
          "Risk-adjusted allocation, not ad-hoc stock picking",
          "Mean–variance optimization with Black–Litterman views",
          "Notebook-driven, reproducible analysis",
        ],
      },
    },
    {
      id: "ai-glasses",
      title: "AI Assistive Vision",
      summary:
        "Computer-vision prototype using YOLO for low-latency object awareness and assistive navigation experiments.",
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
          "YOLO-based object detection from a live camera feed",
          "Prototype navigation-assistance scenarios",
          "Public prototype codebase on GitHub",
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
        "Engineering trade-finance platform capabilities across Import LC / bills operations, product configuration, and back-office workflows.",
        "Shipping features across Spring Boot services, Angular UI, and event-driven integrations for instrument processing and correspondence.",
        "Improving rule evaluation, maker–checker approval flows, and auditability across multi-tenant trade operations.",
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
        "Led development of an AI-assisted employee engagement platform, from product design to delivery.",
        "Oversaw stakeholder communication so roadmap decisions stayed aligned with business objectives.",
        "Architected the platform's workflows and operating processes for its next stage of adoption.",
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
        "Founded and ran a digital marketing agency focused on strategy-led growth for client brands.",
        "Owned client communication, creative direction, and delivery from engagement through execution.",
        "Established lean operating practices that kept projects accountable and on schedule.",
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
        "Delivered data-analytics and UI/UX work that made product data easier to explore and act on.",
        "Connected analytical findings with clearer visualization and interaction patterns.",
        "Worked across analytics and design so outputs stayed practical and decision-ready.",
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
      description: "Backend, web, and mobile delivery for financial products",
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
      ],
    },
    {
      id: "ai",
      title: "AI & Machine Learning",
      description: "ML methods used across product work and projects",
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
      description: "From operational data to decision-ready views",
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
      description: "Design and delivery capabilities beyond a single framework",
      skills: [
        "Systems Design",
        "Product Design",
        "UI/UX",
        "Docker",
        "Stakeholder communication",
        "Execution ownership",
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
    "Not open to full-time roles right now. For collaborations, product discussions, or interesting technical problems, email is best.",
};
