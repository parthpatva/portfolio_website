export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "twitter" | "email";
}

export interface NavLink {
  label: string;
  href: string;
}

export type ProjectCategory = "AI Platforms" | "Founding" | "Analytics";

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
  availability: string;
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
  availability: "Open to AI/ML, Data Science & Analytics roles",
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
  projectFilters: ["All", "AI Platforms", "Founding", "Analytics"],
  projects: [
    {
      id: "onethrive",
      title: "OneThrive",
      summary:
        "AI-driven employee engagement platform shaped as Technical Lead and Co-Founder — aligning product design with stakeholder goals.",
      category: "AI Platforms",
      tech: ["AI Automation", "Product Design", "Systems Design", "Workflows"],
      thumbnail: "/projects/onethrive.svg",
      caseStudy: {
        challenge:
          "Teams needed engagement experiences that felt personal while staying operationally scalable for growing organizations.",
        architecture:
          "Led platform development end-to-end: product design, stakeholder communication, and scalable workflow architecture to support growth.",
        highlights: [
          "AI-driven engagement experiences for teams and organizations",
          "Stakeholder-aligned product design and communication",
          "Scalable workflows built for operational efficiency",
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
    {
      id: "gochanakya",
      title: "GoChanakya",
      summary:
        "Data analytics and UI/UX development work bridging insights with usable product interfaces.",
      category: "Analytics",
      tech: ["Data Analytics", "UI/UX", "SQL", "Visualization"],
      thumbnail: "/projects/gochanakya.svg",
      caseStudy: {
        challenge:
          "Analytical insight only creates value when it is easy to interpret and act on inside the product experience.",
        architecture:
          "Contributed as Data Analytics & UI/UX Developer — connecting analysis, visualization, and interface design.",
        highlights: [
          "Analytics paired with practical UI/UX craft",
          "Clearer translation of data into product decisions",
          "Cross-functional collaboration across insight and design",
        ],
      },
    },
    {
      id: "ai-systems",
      title: "Applied AI Systems",
      summary:
        "Hands-on work across machine learning, NLP, computer vision, generative AI, and chatbot development.",
      category: "AI Platforms",
      tech: [
        "Python",
        "Machine Learning",
        "NLP",
        "Computer Vision",
        "Generative AI",
      ],
      thumbnail: "/projects/ai-systems.svg",
      caseStudy: {
        challenge:
          "Real-world problems demand models and automation that are usable — not just theoretically sound.",
        architecture:
          "Applied ML, deep learning, NLP, computer vision, and generative AI techniques to build intelligent, practical systems.",
        highlights: [
          "Predictive modeling and AI-driven automation",
          "Chatbot and generative AI application experience",
          "Focus on insights that solve concrete problems",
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
    "I'm currently seeking opportunities in AI/ML, Data Science, or Analytics. Prefer email for introductions — happy to talk about roles, collaborations, or product ideas.",
};
