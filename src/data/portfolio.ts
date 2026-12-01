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
  role: "Engineer @ Veefin Solutions",
  location: "Mumbai",
  email: "parthpatva29@gmail.com",
  resumeUrl: "/resume.pdf",
  focusLine: "Trade finance · Banking systems · AI",
  headline:
    "I build trade-finance and banking platforms — turning complex financial workflows into products people can trust.",
  bio: [
    "I'm a B.Tech graduate in Artificial Intelligence and Machine Learning from Dwarkadas J. Sanghvi College of Engineering. At Veefin I contribute to trade-finance platform engineering spanning instrument workflows, product configuration, and back-office operations.",
    "As Co-Founder of OneThrive I blend technology and strategy to design engagement platforms; previously I founded ShoutMedia and led initiatives that strengthened communication, collaboration, and execution.",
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
        "Enterprise trade-finance back-office at Veefin — Import LC, import bills, guarantees, product configuration, rule evaluation, and SWIFT correspondence on a multi-tenant Spring + Angular stack.",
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
          "Banks need one configurable platform for trade instruments — LC and bills operations, maker–checker approvals, masters, and compliance messaging — without brittle one-off flows.",
        architecture:
          "Contributed across TRADE-CORE: Spring Boot trade services with Angular + Nest BFF, product/customer configuration, instrument data-entry workflows, rule-engine evaluation, workflow orchestration, and event-driven integrations for correspondence and operations.",
        highlights: [
          "Import LC and import-bill lifecycle operations (lodgement through retirement)",
          "Product & customer configuration with enforceable runtime behaviour",
          "Rule engine, workflow approvals, and SWIFT-oriented correspondence flows",
        ],
      },
    },
    {
      id: "retail360",
      title: "Retail 360 Banking Platform",
      summary:
        "Full-stack retail banking experience — Flutter mobile client with a Spring Boot services layer for accounts, payments, cards, investments, and day-to-day banking.",
      category: "FinTech",
      tech: ["Flutter", "Dart", "Spring Boot", "Java", "MySQL", "REST"],
      thumbnail: "/projects/retail360.jpg",
      caseStudy: {
        challenge:
          "Modern retail banking needs a reliable mobile experience backed by secure, modular services across accounts, transfers, KYC, and wealth features.",
        architecture:
          "Built a Flutter app (BLoC, secure storage, typed networking) against Spring Boot retail services covering dashboard, transfers, cards, loans, investments, statements, and related banking modules.",
        highlights: [
          "Cross-platform mobile banking UI with production-minded architecture",
          "Broad retail feature surface: payments, cards, KYC, wealth, and PFM",
          "Modular backend services designed for iterative banking delivery",
        ],
      },
    },
    {
      id: "banking-onboarding",
      title: "Digital Banking Onboarding",
      summary:
        "Retail and corporate banking onboarding experiences — KYC-led applicant journeys, checklist-driven reviews, and approval-ready ops consoles for internet banking intake.",
      category: "FinTech",
      tech: ["Flutter", "Spring Boot", "KYC Workflows", "REST", "MySQL"],
      thumbnail: "/projects/onboarding.jpg",
      caseStudy: {
        challenge:
          "Bank onboarding fails when KYC steps, document checks, and ops approvals live in disconnected tools with no shared status model.",
        architecture:
          "Designed and implemented onboarding flows spanning mobile/client capture and back-office review — structured applicant profiles, document/checklist states, and handoff into core banking readiness.",
        highlights: [
          "End-to-end KYC and applicant progress tracking",
          "Ops-ready review surfaces for retail and corporate intake",
          "Aligned mobile capture with backend onboarding services",
        ],
      },
    },
    {
      id: "onethrive",
      title: "OneThrive",
      summary:
        "AI-driven employee engagement platform led as Technical Lead & Co-Founder — product, stakeholders, and scalable workflows.",
      category: "Founding",
      tech: ["AI Automation", "Product Design", "Systems Design", "Workflows"],
      thumbnail: "/projects/onethrive.jpg",
      caseStudy: {
        challenge:
          "Engagement products only work when personalization, UX, and operations scale together.",
        architecture:
          "Owned end-to-end platform direction: product design, stakeholder alignment, and workflow architecture for growth.",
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
        "3D globe analytics over historical incident data — replacing flat heatmaps with Cesium/Pydeck spatial storytelling.",
      category: "Analytics",
      tech: ["Python", "CesiumJS", "Pydeck", "Geospatial", "Jupyter"],
      githubUrl:
        "https://github.com/parthpatva/Global-Terrorism-Analytics-Trends-Tactics-and-Geospatial-Analysis",
      thumbnail: "/projects/geospatial.jpg",
      caseStudy: {
        challenge:
          "Large historical datasets are hard to interpret without spatial context and clearer visual hierarchy.",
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
        "Python financial analytics using Modern Portfolio Theory and Black–Litterman ideas for risk-aware equity allocation.",
      category: "Analytics",
      tech: ["Python", "MPT", "Black–Litterman", "Quant", "Jupyter"],
      githubUrl:
        "https://github.com/parthpatva/indian-market-portfolio-optimization",
      thumbnail: "/projects/mpt.jpg",
      caseStudy: {
        challenge:
          "Investors need disciplined, risk-adjusted allocation frameworks — not gut-feel stock lists.",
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
        "Computer-vision prototype using YOLO models for real-time object awareness and navigation assistance.",
      category: "AI / ML",
      tech: ["Python", "YOLO", "Computer Vision", "OpenCV"],
      githubUrl: "https://github.com/parthpatva/ai-glasses",
      thumbnail: "/projects/ai-glasses.jpg",
      caseStudy: {
        challenge:
          "Assistive vision needs low-latency perception that is practical on everyday capture hardware.",
        architecture:
          "Combined YOLO-based detection with camera capture and navigation helpers for a lightweight assistive prototype.",
        highlights: [
          "Real-time object detection pipeline",
          "Explores assistive navigation use cases",
          "Public research/prototype codebase on GitHub",
        ],
      },
    },
  ],
  experience: [
    {
      id: "veefin",
      company: "Veefin",
      role: "Engineer",
      location: "Mumbai Metropolitan Region",
      startDate: "Mar 2026",
      endDate: "Present",
      bullets: [
        "Engineering the trade-finance platform: Import LC / bills operations, product configuration, and back-office workflows.",
        "Working across Spring Boot services, Angular UI, and event-driven integrations for instrument processing and correspondence.",
        "Improving rule evaluation, workflow approvals, and multi-tenant FinTech delivery patterns.",
      ],
    },
    {
      id: "onethrive",
      company: "OneThrive",
      role: "Technical Lead & Co-Founder",
      location: "Mumbai, Maharashtra, India",
      startDate: "Apr 2025",
      endDate: "Mar 2026",
      bullets: [
        "Led development of an AI-driven employee engagement platform, enhancing user experience and stakeholder satisfaction.",
        "Oversaw product design and stakeholder communication to align project goals with business objectives.",
        "Architected scalable workflows to improve operational efficiency and support future growth.",
      ],
    },
    {
      id: "shoutmedia",
      company: "ShoutMedia",
      role: "Founder",
      location: "Mumbai, Maharashtra, India",
      startDate: "Apr 2024",
      endDate: "Oct 2025",
      bullets: [
        "Founded a digital marketing agency focused on strategy-led growth for client brands.",
        "Owned client communication, creative direction, and delivery from engagement through execution.",
        "Built lean operating practices that kept projects clear, accountable, and on schedule.",
      ],
    },
    {
      id: "gochanakya",
      company: "GoChanakya",
      role: "Data Analytics & UI/UX Developer",
      location: "Mumbai, Maharashtra, India",
      startDate: "May 2023",
      endDate: "Jun 2024",
      bullets: [
        "Contributed data analytics and UI/UX development to improve how users interpret product insights.",
        "Connected analytical findings with clearer interface patterns and visualization choices.",
        "Collaborated across analytics and design to keep experiences practical and decision-ready.",
      ],
    },
  ],
  education: [
    {
      id: "djsce",
      school: "Dwarkadas J. Sanghvi College of Engineering",
      credential: "B.Tech, Artificial Intelligence and Machine Learning",
      period: "Jan 2021 — Jul 2025",
    },
    {
      id: "nirmala",
      school: "Nirmala Memorial Foundation College of Commerce & Science",
      credential: "HSC",
      period: "Aug 2021",
    },
    {
      id: "kapol",
      school: "Kapol Vidyanidhi International School",
      credential: "Secondary education",
      period: "India",
    },
  ],
  skillGroups: [
    {
      id: "fintech",
      title: "Trade Finance & Banking",
      description: "Platform engineering for instruments and ops",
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
      description: "Models that turn data into product behaviour",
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
      description: "From raw tables to decision-ready views",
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
      description: "How the work actually ships",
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
    "Machine Learning A-Z: AI, Python & R + ChatGPT Prize [2025]",
    "Generative AI",
    "Build Your First Chatbot",
    "Python Basic",
  ],
  contactBlurb:
    "Not open to hiring right now. Prefer email for collaborations, product ideas, or interesting AI problems.",
};
