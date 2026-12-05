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
      "Five notes from the stack I work in — trade-finance platforms, applied AI, and the boring infrastructure that actually ships.",
    items: [
      {
        headline: "Banks keep pushing agentic workflows into ops",
        summary:
          "Trade-finance and KYC teams are piloting agents that draft maker-checker steps — not just chat answers. The constraint is still audit: who owns a wrong decision when the agent filled the form.",
        tags: ["FinTech", "AI"],
      },
      {
        headline: "Kafka is still the safe default for event-heavy products",
        summary:
          "Multi-tenant banking flows keep landing on Kafka or Kafka-compatible brokers. Schema discipline and consumer lag usually matter more than swapping the bus.",
        tags: ["Backend", "Kafka"],
      },
      {
        headline: "Flutter + thin native modules for regulated mobile",
        summary:
          "Banking apps are settling into a split: Flutter for product UI, native modules for device binding and secure storage. Fewer full rewrites, sharper edges.",
        tags: ["Mobile", "Flutter"],
      },
      {
        headline: "Java LTS upgrade talk is getting real again",
        summary:
          "Enterprise teams are lining up Spring / LTS moves before release freezes. Plan observability and dependency cleanup now — not during the cutover weekend.",
        tags: ["Java", "Spring"],
      },
      {
        headline: "Open models are good enough for internal triage",
        summary:
          "For summarization behind the firewall, mid-size open models clear the bar. The wins still come from evals and retrieval — not the logo on the model card.",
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
