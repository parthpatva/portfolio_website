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
  period: string;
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
  focusLine: "Currently: FinTech platforms · Previously: founding & applied AI",
  headline:
    "I design and ship complex software products — from platform workflows and mobile clients to AI-backed systems that hold up in production.",
  bio: [
    "Software engineer focused on reliable product systems. At Veefin I work on multi-tenant FinTech platforms; before that I led product engineering as Technical Lead & Co-Founder at OneThrive and founded ShoutMedia.",
    "B.Tech in Artificial Intelligence and Machine Learning from Dwarkadas J. Sanghvi College of Engineering. Comfortable across backend services, client apps, and turning ambiguous problem spaces into shipped product.",
  ],
  navLinks: [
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
          "Import LC and import-bill lifecycle operations from lodgement through retirement",
          "Product and customer configuration with enforceable runtime behaviour",
          "Rule engine, workflow approvals, and SWIFT-oriented correspondence",
        ],
      },
    },
    {
      id: "retail360",
      title: "Retail 360 Banking Platform",
      summary:
        "Retail banking experience spanning Flutter clients and Spring Boot services for accounts, payments, cards, investments, and day-to-day banking operations.",
      category: "FinTech",
      tech: ["Flutter", "Dart", "Spring Boot", "Java", "MySQL", "REST"],
      thumbnail: "/projects/retail360.jpg",
      caseStudy: {
        challenge:
          "Retail banking requires a reliable mobile client backed by modular services across accounts, transfers, KYC, and wealth — without collapsing into a monolith of fragile screens.",
        architecture:
          "Built a Flutter client (BLoC, secure storage, typed networking) against Spring Boot retail services covering dashboard, transfers, cards, loans, investments, statements, and related modules.",
        highlights: [
          "Cross-platform mobile banking UI with production-minded architecture",
          "Retail surface across payments, cards, KYC, wealth, and PFM",
          "Modular backend services structured for iterative delivery",
        ],
      },
    },
    {
      id: "banking-onboarding",
      title: "Digital Banking Onboarding",
      summary:
        "Retail and corporate onboarding — KYC-led applicant journeys, checklist-driven review, and ops consoles that hand off cleanly into banking readiness.",
      category: "FinTech",
      tech: ["Flutter", "Spring Boot", "KYC Workflows", "REST", "MySQL"],
      thumbnail: "/projects/onboarding.jpg",
      caseStudy: {
        challenge:
          "Onboarding fails when KYC steps, document checks, and ops approvals live in disconnected tools without a shared status model.",
        architecture:
          "Implemented onboarding flows spanning client capture and back-office review — structured applicant profiles, document/checklist states, and handoff into core banking readiness.",
        highlights: [
          "End-to-end KYC and applicant progress tracking",
          "Ops review surfaces for retail and corporate intake",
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
          "Engagement products only work when personalization, UX, and operations scale together — not as disconnected experiments.",
        architecture:
          "Owned platform direction end to end: product design, stakeholder alignment, and workflow architecture sized for growth.",
        highlights: [
          "AI-assisted engagement experiences for teams",
          "Clear product communication with stakeholders",
          "Operational workflows designed to scale",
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
          "Analyzed multi-decade public incident data and visualized patterns on interactive 3D globe views to surface regional and tactical shifts.",
        highlights: [
          "Spatial analytics beyond 2D heatmaps",
          "Interactive globe-oriented visualization",
          "Focus on trends, tactics, and regional outliers",
        ],
      },
    },
    {
      id: "mpt-optimizer",
      title: "Indian Market Portfolio Optimizer",
      summary:
        "Portfolio construction for Indian equities using Modern Portfolio Theory and Black–Litterman ideas for risk-aware allocation.",
      category: "Analytics",
      tech: ["Python", "MPT", "Black–Litterman", "Quant", "Jupyter"],
      githubUrl:
        "https://github.com/parthpatva/indian-market-portfolio-optimization",
      thumbnail: "/projects/mpt.jpg",
      caseStudy: {
        challenge:
          "Allocation needs disciplined, risk-adjusted frameworks — not ad-hoc stock lists.",
        architecture:
          "Implemented portfolio construction workflows that balance expected return and risk using classical optimization models on major Indian equities.",
        highlights: [
          "Risk-adjusted portfolio construction",
          "Classical quant models applied to NSE-focused universes",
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
          "Assistive vision needs low-latency perception that remains practical on everyday capture hardware.",
        architecture:
          "Combined YOLO-based detection with camera capture and navigation helpers into a lightweight assistive prototype.",
        highlights: [
          "Real-time object detection pipeline",
          "Explores assistive navigation use cases",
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
        "Strengthening rule evaluation, maker–checker approvals, and multi-tenant delivery patterns for bank-grade operations.",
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
        "Led engineering and product direction for an AI-assisted employee engagement platform.",
        "Aligned roadmap with stakeholders while keeping delivery grounded in usable workflows.",
        "Designed systems and operating processes intended to scale with adoption.",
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
        "Built analytics and interface work that made product insights easier to interpret.",
        "Connected analytical findings with clearer visualization and interaction patterns.",
        "Collaborated across analytics and design to keep experiences decision-ready.",
      ],
    },
  ],
  education: [
    {
      id: "djsce",
      school: "Dwarkadas J. Sanghvi College of Engineering",
      credential: "B.Tech, Artificial Intelligence and Machine Learning",
      period: "2021 — 2025",
    },
  ],
  skillGroups: [
    {
      id: "fintech",
      title: "Trade Finance & Banking",
      description: "Instrument workflows, controls, and platform services",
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
      description: "Applied models inside real product surfaces",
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
      title: "Systems & Delivery",
      description: "How complex work gets shipped cleanly",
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
    "J.P. Morgan — Quantitative Research Job Simulation",
    "Deloitte Australia — Data Analytics Job Simulation",
  ],
  contactBlurb:
    "Not open to full-time roles right now. For collaborations, product discussions, or interesting technical problems, email is best.",
};
