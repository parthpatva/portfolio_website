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
  /** Board name when relevant, e.g. "ICSE" */
  board?: string;
  /** Score shown on the card, e.g. "92.83%", "7.9 CGPA" */
  score?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  image: string;
  issued?: string;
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
  /** Longer SEO / AI-summary description */
  seoDescription: string;
  seoKeywords: string[];
  aboutStatement: string;
  bio: [string, string];
  navLinks: NavLink[];
  socials: SocialLink[];
  projects: Project[];
  projectFilters: Array<"All" | ProjectCategory>;
  experience: ExperienceRole[];
  education: EducationItem[];
  skillGroups: SkillGroup[];
  certifications: Certification[];
  contactBlurb: string;
}

export const portfolio: PortfolioData = {
  name: "Parth Patva",
  siteName: "parthpatva.com",
  role: "Software Engineer · Veefin",
  location: "Mumbai",
  email: "parthpatva29@gmail.com",
  resumeUrl: "/resume.pdf",
  focusLine: "Software Engineer · Mumbai",
  headline:
    "FinTech platforms, workflows, and the systems operations teams depend on — with a background in AI.",
  seoDescription:
    "Parth Patva is a software engineer in Mumbai building FinTech and trade-finance platforms at Veefin. Experience across Spring Boot, Angular, Flutter, Kafka, and applied AI/ML. Former Technical Lead & Co-Founder at OneThrive. B.Tech in Artificial Intelligence and Machine Learning from DJ Sanghvi College of Engineering.",
  seoKeywords: [
    "Parth Patva",
    "parthpatva.com",
    "Parth Patva software engineer",
    "Parth Patva Mumbai",
    "Software Engineer Mumbai",
    "FinTech software engineer India",
    "Trade finance developer",
    "Trade finance Spring Boot",
    "Veefin engineer",
    "Multi-tenant banking platforms",
    "Java Spring Boot engineer",
    "Angular developer FinTech",
    "Flutter banking app developer",
    "Kafka event-driven systems",
    "AI ML engineer Mumbai",
    "B.Tech Artificial Intelligence Machine Learning",
    "Dwarkadas J Sanghvi College of Engineering",
    "OneThrive co-founder",
    "Technical Lead Co-Founder",
    "Product engineer FinTech",
    "KYC onboarding developer",
    "Letter of credit LC software",
    "Maker checker workflow",
    "Full stack engineer Mumbai",
  ],
  aboutStatement:
    "I work on backend services, web apps, and mobile apps used by product and operations teams.",
  bio: [
    "Software engineer at Veefin, building platform features for financial products. Earlier: Technical Lead & Co-Founder at OneThrive, and Founder at ShoutMedia.",
    "B.Tech in Artificial Intelligence and Machine Learning from Dwarkadas J. Sanghvi College of Engineering. Usual tools: Spring Boot, Angular, Flutter, and Python.",
  ],
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Blog", href: "/blog" },
    { label: "Roundup", href: "/roundup" },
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
        "Back-office platform for trade instruments — configurable products, approvals, and messaging on a Spring Boot and Angular stack.",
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
          "Operations teams need one configurable platform for trade products and approvals — instead of separate brittle flows per product.",
        architecture:
          "Contributed across Spring Boot services, Angular UI, and a Nest BFF — configuration, data-entry workflows, rule evaluation, and event-driven integrations.",
        highlights: [
          "End-to-end instrument workflows for day-to-day operations",
          "Configurable product behaviour at runtime",
          "Approvals and audit-friendly processing in a multi-tenant setup",
        ],
      },
    },
    {
      id: "retail360",
      title: "Retail Banking App",
      summary:
        "Mobile retail banking experience with a Flutter client and Spring Boot services for everyday account and payment features.",
      category: "FinTech",
      tech: ["Flutter", "Dart", "Spring Boot", "Java", "MySQL", "REST"],
      thumbnail: "/projects/retail360.jpg",
      caseStudy: {
        challenge:
          "Retail users need one clear mobile experience, backed by modular services, so core banking actions stay consistent.",
        architecture:
          "Built a Flutter client (BLoC, secure storage, typed networking) against Spring Boot services for dashboard and retail features.",
        highlights: [
          "Cross-platform mobile UI with a clear client structure",
          "Retail feature surface delivered through modular services",
          "Backend split so features can ship independently",
        ],
      },
    },
    {
      id: "banking-onboarding",
      title: "Digital Onboarding",
      summary:
        "Applicant onboarding — document capture, checklist review for ops, and handoff to the next step in the journey.",
      category: "FinTech",
      tech: ["Flutter", "Spring Boot", "Workflows", "REST", "MySQL"],
      thumbnail: "/projects/onboarding.jpg",
      caseStudy: {
        challenge:
          "Onboarding breaks when capture, documents, and ops approvals sit in separate tools with no shared status.",
        architecture:
          "Built flows from client capture to back-office review: profiles, document and checklist states, and review decisions.",
        highlights: [
          "Progress tracked against one shared status model",
          "Ops review with clear approve or refer-back actions",
          "Mobile capture aligned with backend services",
        ],
      },
    },
    {
      id: "onethrive",
      title: "OneThrive",
      summary:
        "AI-assisted employee engagement platform. Role: Technical Lead & Co-Founder — product, systems design, and delivery.",
      category: "Founding",
      tech: ["AI Automation", "Product Design", "Systems Design", "Workflows"],
      thumbnail: "/projects/onethrive.jpg",
      caseStudy: {
        challenge:
          "Engagement does not improve from a dashboard alone — recommendations, team routines, and follow-through have to connect.",
        architecture:
          "Product and engineering as co-founder: engagement workflows, stakeholder priorities, and AI-assisted features around recurring team routines.",
        highlights: [
          "Technical Lead & Co-Founder role covering product and engineering",
          "Workflows built around recurring team routines",
          "Roadmap, stakeholder communication, and delivery",
        ],
      },
    },
    {
      id: "geo-analytics",
      title: "Geospatial Threat Analytics",
      summary:
        "Interactive 3D globe views over historical incident data — spatial context beyond flat heatmaps, using Cesium and Pydeck.",
      category: "Analytics",
      tech: ["Python", "CesiumJS", "Pydeck", "Geospatial", "Jupyter"],
      githubUrl:
        "https://github.com/parthpatva/Global-Terrorism-Analytics-Trends-Tactics-and-Geospatial-Analysis",
      thumbnail: "/projects/geospatial.jpg",
      caseStudy: {
        challenge:
          "Large historical datasets are hard to read without spatial context and a clear visual hierarchy.",
        architecture:
          "Analyzed multi-decade public incident data and showed patterns on interactive 3D globe views.",
        highlights: [
          "Spatial views beyond flat 2D heatmaps",
          "Interactive 3D globe (Cesium / Pydeck)",
          "Breakdowns by region, period, and tactic",
        ],
      },
    },
    {
      id: "mpt-optimizer",
      title: "Indian Market Portfolio Optimizer",
      summary:
        "Portfolio construction for Indian equities using Modern Portfolio Theory and the Black–Litterman model.",
      category: "Analytics",
      tech: ["Python", "MPT", "Black–Litterman", "Quant", "Jupyter"],
      githubUrl:
        "https://github.com/parthpatva/indian-market-portfolio-optimization",
      thumbnail: "/projects/mpt.jpg",
      caseStudy: {
        challenge:
          "Allocation needs a clear risk-adjusted method — not an ad-hoc list of stocks.",
        architecture:
          "Built portfolio workflows that balance expected return and risk using classical models over selected NSE equities.",
        highlights: [
          "Risk-adjusted allocation with classical models",
          "Mean–variance optimization with Black–Litterman views",
          "Notebook-based, repeatable analysis",
        ],
      },
    },
    {
      id: "ai-glasses",
      title: "AI Assistive Vision",
      summary:
        "Computer-vision prototype using YOLO for object detection and assistive navigation experiments.",
      category: "AI / ML",
      tech: ["Python", "YOLO", "Computer Vision", "OpenCV"],
      githubUrl: "https://github.com/parthpatva/ai-glasses",
      thumbnail: "/projects/ai-glasses.jpg",
      caseStudy: {
        challenge:
          "Assistive vision needs detection fast enough to help while someone is moving — heavy models do not fit that constraint.",
        architecture:
          "Combined YOLO detection with live camera capture and navigation helpers in a lightweight prototype.",
        highlights: [
          "YOLO object detection from a live camera feed",
          "Assistive navigation prototype scenarios",
          "Code available on GitHub",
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
        "Build platform features for financial products — configuration, workflows, and back-office screens.",
        "Ship work across Spring Boot services, Angular UI, and event-driven integrations.",
        "Improve rule evaluation, approvals, and auditability in a multi-tenant setup.",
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
        "Led an AI-assisted employee engagement platform from product design through engineering delivery.",
        "Kept stakeholders aligned so roadmap choices matched business goals.",
        "Designed workflows and operating processes for the next stage of adoption.",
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
        "Founded a digital marketing agency focused on clear strategy and delivery for client brands.",
        "Handled client communication, creative direction, and project delivery end to end.",
        "Set up simple operating practices so projects stayed on schedule.",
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
        "Built analytics and UI/UX that made product data easier to explore and act on.",
        "Connected findings with clearer charts and interaction patterns.",
        "Worked across analytics and design so outputs stayed practical.",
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
      score: "7.9 CGPA",
    },
    {
      id: "nirmala",
      school: "Nirmala Memorial Foundation College of Commerce & Science",
      credential: "HSC — Class XII",
      level: "Higher secondary",
      endYear: 2021,
      score: "94%",
    },
    {
      id: "kapol",
      school: "Kapol Vidyanidhi International School",
      credential: "ICSE — Class X",
      level: "Secondary",
      board: "ICSE",
      location: "India",
      score: "92.83%",
    },
  ],
  skillGroups: [
    {
      id: "fintech",
      title: "FinTech & Banking Platforms",
      description: "Backend, web, and mobile work for financial products",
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
      description: "ML used in projects and product experiments",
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
      description: "From raw data to clear views for decisions",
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
      description: "How work gets designed and shipped",
      skills: [
        "Systems Design",
        "Product Design",
        "UI/UX",
        "Docker",
        "Stakeholder communication",
        "Delivery",
      ],
    },
  ],
  certifications: [
    {
      id: "google-genai",
      title: "Introduction to Generative AI",
      issuer: "Google Cloud",
      image: "/certificates/google-cloud-generative-ai.png",
      issued: "2025",
    },
    {
      id: "azure-ai",
      title: "Microsoft Azure AI Essentials Professional Certificate",
      issuer: "Microsoft · LinkedIn Learning",
      image: "/certificates/microsoft-azure-ai.jpg",
      issued: "Nov 2025",
    },
    {
      id: "udemy-ml",
      title: "Machine Learning A-Z: AI, Python & R + ChatGPT Prize [2025]",
      issuer: "Udemy",
      image: "/certificates/udemy-machine-learning.jpg",
      issued: "Nov 2025",
    },
    {
      id: "jpmorgan-quant",
      title: "Quantitative Research Job Simulation",
      issuer: "J.P. Morgan · Forage",
      image: "/certificates/jpmorgan-quant-research.jpg",
      issued: "Nov 2025",
    },
    {
      id: "deloitte-analytics",
      title: "Data Analytics Job Simulation",
      issuer: "Deloitte · Forage",
      image: "/certificates/deloitte-data-analytics.jpg",
      issued: "Nov 2025",
    },
    {
      id: "ibm-chatbot",
      title: "Build Your First Chatbot",
      issuer: "IBM SkillsBuild",
      image: "/certificates/ibm-first-chatbot.jpg",
      issued: "2025",
    },
    {
      id: "hackerrank-python",
      title: "Python (Basic)",
      issuer: "HackerRank",
      image: "/certificates/hackerrank-python-basic.jpg",
      issued: "Dec 2025",
    },
  ],
  contactBlurb: "For work or project questions, use the form below or email me.",
};
