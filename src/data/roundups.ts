export type RoundupKind = "news" | "paper";

export interface RoundupItem {
  headline: string;
  summary: string;
  /** Live article or paper URL — required so every note cites a source */
  url: string;
  /** Publisher / venue label shown next to the link */
  source: string;
  kind: RoundupKind;
  tags?: string[];
}

export interface RoundupEdition {
  /** ISO date for the Monday of that week (YYYY-MM-DD) */
  weekOf: string;
  title: string;
  intro: string;
  items: RoundupItem[];
}

/** Newest edition first. Curate from live news + papers each week, then redeploy. */
export const roundups: RoundupEdition[] = [
  {
    weekOf: "2026-12-01",
    title: "Week of Dec 1, 2026",
    intro:
      "Fresh links from this week’s FinTech, Spring/AI, and research stack — every note points at the original article or paper.",
    items: [
      {
        headline: "Spring AI Agent lands for type-safe agent graphs in Java",
        summary:
          "The Spring team opened Spring AI Agent (0.8.0) on Dec 3 — type-safe Agent<I,O> graphs, checkpointed runs, and A2A interoperability on Spring AI 2.1 / Boot 4.x. Worth reading if you ship Spring services that need durable agent workflows, not just ChatClient demos.",
        url: "https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/",
        source: "spring.io",
        kind: "news",
        tags: ["Spring", "AI", "Java"],
      },
      {
        headline: "Kakao Pay starts joint tests for AI agent payments",
        summary:
          "Kakao Pay, KFTC, and Korean financial firms signed a MoU (announced Dec 2) to co-test AI-agent payment flows — auth, approval, and shared specs. Real signal that agent-initiated payments are leaving the lab and hitting clearing rails.",
        url: "https://en.fnnews.com/news/202612021013038109",
        source: "Financial News",
        kind: "news",
        tags: ["FinTech", "Payments", "AI"],
      },
      {
        headline:
          "Paper: orchestration framework for financial agents (algo → agentic trading)",
        summary:
          "Columbia SecureFinAI Lab’s Dec 2025 arXiv paper maps planner, alpha, risk, portfolio, execution, and audit agents into one orchestration loop, with stock and BTC trading case studies. Useful reference architecture if you’re designing multi-agent finance systems.",
        url: "https://arxiv.org/abs/2512.02227",
        source: "arXiv",
        kind: "paper",
        tags: ["Research", "FinTech", "Agents"],
      },
      {
        headline: "Paper: agentic AI for financial crime compliance",
        summary:
          "Action-design research with a fintech + regulators on an agent system for onboarding, monitoring, investigation, and reporting — built for explainability and compliance-by-design. Relevant anytime KYC/AML workflows get an “agent” sticker.",
        url: "https://arxiv.org/abs/2509.13137",
        source: "arXiv",
        kind: "paper",
        tags: ["Research", "Compliance", "AI"],
      },
      {
        headline: "Kafka as the integration layer for modernization programs",
        summary:
          "The New Stack’s late-2025 piece restates why Kafka keeps winning bank modernization: durable event log, replay, and decoupling producers from consumers so you can add flows without rewriting the core. Still the practical backbone next to Spring services.",
        url: "https://thenewstack.io/how-kafka-simplifies-application-integration-and-modernization/",
        source: "The New Stack",
        kind: "news",
        tags: ["Kafka", "Backend"],
      },
      {
        headline: "Paper: AI roadmap for letter-of-credit document examination",
        summary:
          "Digital Business (2025) maps AI into LC examination with a hybrid human+AI model — discrepancy detection helps, full automation still fails trust and regulation. Closest research brief I’ve seen to day-to-day trade-finance ops reality.",
        url: "https://doi.org/10.1016/j.digbus.2025.100130",
        source: "Digital Business",
        kind: "paper",
        tags: ["Research", "Trade finance", "AI"],
      },
    ],
  },
];

export function getLatestRoundup(): RoundupEdition | undefined {
  return roundups[0];
}

export function formatWeekLabel(weekOf: string): string {
  const date = new Date(`${weekOf}T12:00:00Z`);
  return date.toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
