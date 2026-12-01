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

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  school: string;
  credential: string;
  period: string;
}

export interface PortfolioData {
  name: string;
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
  skills: SkillCategory[];
  education: EducationItem[];
  certifications: string[];
  contactBlurb: string;
}

export const portfolio: PortfolioData = {
  name: "Parth Patva",
  role: "Engineer @ Veefin Solutions",
  location: "Mumbai Metropolitan Region",
  email: "parthpatva29@gmail.com",
  resumeUrl: "/resume.pdf",
  focusLine: "AI systems · Machine Learning · FinTech",
  headline: "Building AI for FinTech — turning complex data into intelligent systems.",
  bio: [
    "I'm a B.Tech graduate in Artificial Intelligence and Machine Learning from Dwarkadas J. Sanghvi College of Engineering, with hands-on experience in data analytics, predictive modeling, and AI-driven automation.",
    "As Co-Founder of OneThrive I blend technology and strategy to design engagement platforms; previously I founded ShoutMedia and led campus initiatives that strengthened communication, collaboration, and execution.",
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
      id: "retail360",
      title: "Retail 360 Banking Platform",
      summary:
        "Full-stack retail banking experience — Flutter mobile client with a Spring Boot services layer for accounts, onboarding, and day-to-day banking flows.",
      category: "FinTech",
      tech: ["Flutter", "Dart", "Spring Boot", "Java", "MySQL", "REST"],
      thumbnail: "/projects/retail360.svg",
      caseStudy: {
        challenge:
          "Modern retail banking needs a reliable mobile experience backed by secure, modular services — without exposing sensitive product internals.",
        architecture:
          "Shipped a Flutter app (BLoC, secure storage, typed networking) against a Spring Boot platform for core retail banking capabilities, with local profiles for safe development.",
        highlights: [
          "Cross-platform mobile banking UI with production-minded architecture",
          "Backend services for retail banking workflows and integrations",
          "Verified locally: Flutter dependencies resolve; backend package builds cleanly",
        ],
      },
    },
    {
      id: "event-lab",
      title: "FinTech Event Simulation Lab",
      summary:
        "Local developer console for crafting and validating integration test events across payments and trade-finance style workflows.",
      category: "FinTech",
      tech: ["Node.js", "Express", "Developer Tooling", "API Testing"],
      thumbnail: "/projects/event-lab.svg",
      caseStudy: {
        challenge:
          "Manual integration testing is slow and error-prone when payloads must stay consistent across many scenarios.",
        architecture:
          "Built a small UI + server that generates scenario-based event payloads, keeps secrets on the server side, and lets engineers inspect requests before send.",
        highlights: [
          "Scenario-driven event drafting with live payload preview",
          "Safer local testing without putting credentials in the browser",
          "Speeds up validation of FinTech workflow edge cases",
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
      thumbnail: "/projects/onethrive.svg",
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
      id: "ai-glasses",
      title: "AI Assistive Vision",
      summary:
        "Computer-vision prototype using YOLO models for real-time object awareness and navigation assistance.",
      category: "AI / ML",
      tech: ["Python", "YOLO", "Computer Vision", "OpenCV"],
      githubUrl: "https://github.com/parthpatva/ai-glasses",
      thumbnail: "/projects/ai-glasses.svg",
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
    {
      id: "geo-analytics",
      title: "Geospatial Threat Analytics",
      summary:
        "3D globe analytics over historical incident data — replacing flat heatmaps with Cesium/Pydeck spatial storytelling.",
      category: "Analytics",
      tech: ["Python", "CesiumJS", "Pydeck", "Geospatial", "Jupyter"],
      githubUrl:
        "https://github.com/parthpatva/Global-Terrorism-Analytics-Trends-Tactics-and-Geospatial-Analysis",
      thumbnail: "/projects/geo-analytics.svg",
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
      thumbnail: "/projects/mpt.svg",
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
      id: "stat-arb",
      title: "Pairs Trading Engine",
      summary:
        "Statistical arbitrage research system for correlated NSE pairs using rolling cointegration and z-score signals.",
      category: "Analytics",
      tech: ["Python", "Cointegration", "Z-Score", "Pairs Trading", "Jupyter"],
      githubUrl: "https://github.com/parthpatva/indian-market-stat-arb",
      thumbnail: "/projects/pairs.svg",
      caseStudy: {
        challenge:
          "Mean-reversion opportunities only matter when signals are statistically grounded and easy to inspect.",
        architecture:
          "Built a pairs-trading research workflow with rolling cointegration checks and z-score entry/exit framing for highly correlated Indian equities.",
        highlights: [
          "Research-grade pairs trading signals",
          "Transparent statistical assumptions",
          "Focused on Indian market pair dynamics",
        ],
      },
    },
    {
      id: "sherlock-lstm",
      title: "SherlockPredict LSTM",
      summary:
        "Next-word prediction with LSTM networks trained on classic Sherlock Holmes literature.",
      category: "AI / ML",
      tech: ["Python", "LSTM", "Deep Learning", "NLP", "Keras/TensorFlow"],
      githubUrl:
        "https://github.com/parthpatva/SherlockPredict-LSTM-Next-Word-Prediction",
      thumbnail: "/projects/lstm.svg",
      caseStudy: {
        challenge:
          "Sequence models need careful tokenization and training design before they feel useful in interactive prediction.",
        architecture:
          "Trained an LSTM next-word model on public-domain Holmes text to demonstrate sequential language modeling end-to-end.",
        highlights: [
          "End-to-end NLP deep-learning pipeline",
          "Classic literature as a clean training corpus",
          "Clear demonstration of sequence prediction",
        ],
      },
    },
    {
      id: "langchain-labs",
      title: "LangChain Mini Projects",
      summary:
        "Compact LangChain experiments exploring practical LLM application patterns.",
      category: "AI / ML",
      tech: ["Python", "LangChain", "LLMs", "Jupyter"],
      githubUrl: "https://github.com/parthpatva/Langchain-Miniprojects",
      thumbnail: "/projects/langchain.svg",
      caseStudy: {
        challenge:
          "LLM ideas move fast — small, focused labs are the best way to learn composition patterns that actually ship.",
        architecture:
          "A set of mini LangChain projects used to practice prompting, chaining, and tool-oriented LLM workflows.",
        highlights: [
          "Hands-on LLM application patterns",
          "Composable chain experiments",
          "Fast iteration notebook format",
        ],
      },
    },
    {
      id: "blinkit-dashboard",
      title: "Commerce Analytics Dashboard",
      summary:
        "Power BI dashboard focused on commerce KPIs — clear views for performance, trends, and operational metrics.",
      category: "Analytics",
      tech: ["Power BI", "Data Modeling", "DAX", "Visualization"],
      githubUrl: "https://github.com/parthpatva/blinkit-dashboard",
      thumbnail: "/projects/dashboard.svg",
      caseStudy: {
        challenge:
          "Raw commerce data rarely answers questions until it is modeled into decision-ready visuals.",
        architecture:
          "Designed a Power BI report that surfaces key commerce metrics with clean visual hierarchy and filterable views.",
        highlights: [
          "Business-facing KPI storytelling",
          "Structured metric modeling in Power BI",
          "Portfolio-ready analytics craft",
        ],
      },
    },
    {
      id: "credit-dashboard",
      title: "Credit Card Financial Dashboard",
      summary:
        "Interactive Power BI dashboard for credit-card financial performance and customer insights.",
      category: "Analytics",
      tech: ["Power BI", "Finance Analytics", "Visualization"],
      githubUrl:
        "https://github.com/parthpatva/Credit_card_financial-dashboard",
      thumbnail: "/projects/pulse.svg",
      caseStudy: {
        challenge:
          "Financial stakeholders need concise views of portfolio health without drowning in spreadsheets.",
        architecture:
          "Built a Power BI dashboard that organizes credit-card metrics into readable financial and customer lenses.",
        highlights: [
          "Finance-oriented dashboard design",
          "Clear segmentation of key metrics",
          "Emphasis on readability over chart clutter",
        ],
      },
    },
    {
      id: "shoutmedia",
      title: "ShoutMedia",
      summary:
        "Digital marketing agency founded to help brands grow through strategy, creative delivery, and client-focused execution.",
      category: "Founding",
      tech: ["Digital Strategy", "Client Delivery", "Brand Systems"],
      thumbnail: "/projects/shoutmedia.svg",
      caseStudy: {
        challenge:
          "Early-stage brands needed a partner who could own strategy and delivery without bloated agency overhead.",
        architecture:
          "Built ShoutMedia as a lean digital marketing practice — combining strategy, creative direction, and hands-on client communication.",
        highlights: [
          "Founded and operated a digital marketing agency",
          "End-to-end client engagement and delivery ownership",
          "Strategy-led creative execution for growth-focused brands",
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
        "Building AI capabilities for FinTech products at Veefin Solutions.",
        "Applying systems design across data-aware and automation-oriented workflows.",
        "Collaborating on intelligent features that turn complex financial data into usable outcomes.",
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
  skills: [
    {
      id: "ai",
      title: "AI & Machine Learning",
      description: "Models and automation that turn complexity into insight.",
      skills: [
        "Machine Learning",
        "Deep Learning",
        "NLP",
        "Computer Vision",
        "Generative AI",
        "Chatbot Development",
      ],
    },
    {
      id: "data",
      title: "Data & Analytics",
      description: "From raw tables to decisions people can act on.",
      skills: [
        "Python",
        "SQL",
        "PostgreSQL",
        "Power BI",
        "Data Visualization",
        "Predictive Modeling",
      ],
    },
    {
      id: "systems",
      title: "Systems & Delivery",
      description: "Practical infrastructure for shipping reliable work.",
      skills: [
        "Systems Design",
        "Docker",
        "Product Design",
        "Workflow Architecture",
        "UI/UX",
        "Stakeholder Communication",
      ],
    },
    {
      id: "strengths",
      title: "Core Strengths",
      description: "How I show up beyond the tool stack.",
      skills: [
        "Analytical Thinking",
        "Problem Solving",
        "Leadership",
        "Applied AI Translation",
        "Cross-team Collaboration",
        "Execution Ownership",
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
  certifications: [
    "Deloitte Australia — Data Analytics Job Simulation",
    "Build Your First Chatbot",
    "Machine Learning A-Z: AI, Python & R + ChatGPT Prize [2025]",
    "Python Basic",
    "J.P. Morgan — Quantitative Research Job Simulation",
    "Generative AI",
    "Google AI/ML Virtual Internship",
  ],
  contactBlurb:
    "Not open to hiring right now. Prefer email for collaborations, product ideas, or interesting AI problems.",
};
