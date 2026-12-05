export interface RoundupItem {
  headline: string;
  summary: string;
  url?: string;
  tags?: string[];
}

export interface RoundupEdition {
  /** ISO date for the Monday of that week (YYYY-MM-DD) */
  weekOf: string;
  title: string;
  intro: string;
  items: RoundupItem[];
}

/** Newest edition first. Edit this file each week and redeploy. */
export const roundups: RoundupEdition[] = [
  {
    weekOf: "2026-12-01",
    title: "Week of Dec 1, 2026",
    intro:
      "A short pass over what stood out in FinTech platforms, applied AI, and the backend stack I work with day to day.",
    items: [
      {
        headline: "Banks keep pushing agentic workflows into ops",
        summary:
          "More trade-finance and KYC teams are piloting agents that draft maker-checker steps instead of only answering chat. The hard part is still audit trails and who owns a wrong decision.",
        tags: ["FinTech", "AI"],
      },
      {
        headline: "Kafka remains the default for event-heavy products",
        summary:
          "New case studies still land on Kafka (or Kafka-compatible) for multi-tenant banking flows. Schema discipline and consumer lag matter more than picking another broker.",
        tags: ["Backend", "Kafka"],
      },
      {
        headline: "Flutter + native modules for regulated mobile",
        summary:
          "Teams shipping banking apps are splitting: Flutter for product UI, thin native modules for device binding and secure storage. Fewer full rewrites, more hybrid edges.",
        tags: ["Mobile", "Flutter"],
      },
      {
        headline: "Spring Boot 4 / Java LTS chatter for enterprise upgrades",
        summary:
          "Upgrade talk is heating up around supported LTS lines. Worth planning dependency and observability work before the deadline, not during a release freeze.",
        tags: ["Java", "Spring"],
      },
      {
        headline: "Open models keep closing the gap for internal tools",
        summary:
          "For summarization and triage inside a company firewall, mid-size open models are often good enough. Production wins still come from evals and retrieval, not the logo on the model card.",
        tags: ["AI/ML"],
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
