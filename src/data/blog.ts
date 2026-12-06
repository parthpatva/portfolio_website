export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  publishedAt: string; // ISO date YYYY-MM-DD
  tags: string[];
  /** Markdown-lite: paragraphs, ## headings, - list items */
  body: string;
}

/** Newest first. Add a post, redeploy — no CMS required. */
export const posts: BlogPost[] = [
  {
    slug: "building-fintech-platforms-that-operations-teams-trust",
    title: "Building FinTech platforms that operations teams actually trust",
    description:
      "What I learned shipping multi-tenant trade-finance and lending platforms — auditability, workflows, and why “move fast” fails in regulated product surfaces.",
    publishedAt: "2026-12-01",
    tags: ["FinTech", "Platforms", "Trade Finance"],
    body: `FinTech software is judged twice: once by product, and again by operations, risk, and audit. If either side cannot explain what happened in a transaction, the platform does not get trust — no matter how polished the UI looks.

## What “trust” means in practice

In lending and trade finance, trust is less about brand and more about reconstructability. Can a maker–checker trail show who approved what? Can a reconciliation job explain a mismatch without opening a spreadsheet archaeology session? Can a support engineer answer a bank partner without reverse-engineering Kafka topics?

Those are engineering problems as much as process problems.

## Multi-tenant without shortcuts

Shared platforms fail quietly when tenant boundaries are informal. I treat isolation as a first-class contract: data scoping, configuration, and operational tooling all need the same hard edges. Soft filters that “usually work” become the incident report later.

## Workflows over hero features

The features that stick are often dull on a roadmap: status machines, document checks, exception queues, and clear ownership of stuck cases. Spring Boot services, careful APIs, and Flutter or Angular clients only matter if they make those workflows boringly reliable.

## Takeaway

If you are building FinTech in Mumbai or anywhere else, optimize for the person who will be on a bridge call at 11pm — not only for the demo. Trust compounds when the system can narrate itself.`,
  },
  {
    slug: "spring-boot-services-for-product-and-ops",
    title: "Spring Boot services that product and ops can both live with",
    description:
      "Practical Spring Boot habits for FinTech backends: clear service boundaries, observability, and APIs that stay stable when the UI and mobile clients evolve.",
    publishedAt: "2026-11-18",
    tags: ["Spring Boot", "Java", "Backend"],
    body: `Most Spring Boot services start clean and get expensive later — not because Java is slow, but because boundaries blur. Controllers grow business rules. Shared libraries become dumping grounds. Ops cannot tell a retryable failure from a poison message.

## Boundaries that survive contact with reality

I prefer services organized around a business capability, not around a database table. Public APIs stay narrow. Internal modules can be blunt. When Angular, Flutter, and partner integrations all hit the same surface, stability beats cleverness.

## Contracts first

OpenAPI-ish clarity (even if informal) saves weeks. Version what partners depend on. Prefer additive changes. Document error shapes so clients do not invent three different parsers for the same 400.

## Observability is a feature

Structured logs, correlation IDs, and metrics on queue lag or workflow age are not “nice to have” in trade finance. They are how you prove the system behaved. Wire them early while the surface area is still small.

## Kafka and async without mystery

Async pipelines need explicit ownership: who produces, who consumes, what happens on poison. Spring Boot makes consumers easy to write; the hard part is making failures explainable to ops.

## Takeaway

A good Spring Boot backend is one product and operations can reason about under pressure. That is the bar I design against.`,
  },
  {
    slug: "applied-ai-ml-without-the-demo-tax",
    title: "Applied AI/ML without the demo tax",
    description:
      "How I think about shipping AI/ML features into real products — evaluation, fallbacks, and keeping models useful for FinTech and internal tooling.",
    publishedAt: "2026-11-04",
    tags: ["AI/ML", "Product", "Engineering"],
    body: `AI demos are easy. Production AI is a product surface with failure modes: wrong answers, latency spikes, silent drift, and users who stop trusting suggestions after one bad day.

## Start from a job, not a model

I begin with the decision or draft a human already makes — document classification, exception triage, search over internal knowledge — then ask where a model reduces toil without inventing authority. In FinTech especially, the model should assist; the system of record and approvals stay explicit.

## Evaluation beats vibes

If you cannot measure offline quality and online usefulness, you are shipping a lottery. Keep a small golden set. Track precision where false positives hurt. Log samples (carefully) so regressions are visible after a prompt or model swap.

## Fallbacks are the product

When the model is down or uncertain, the UI must still complete the workflow. That means deterministic paths, clear “AI suggested / human confirmed” labels, and no dead ends that only work when the GPU is happy.

## Keep the stack honest

Python for experimentation is fine. Serving and policy often live closer to the existing Spring Boot and platform APIs. The integration layer — auth, audit, rate limits — is where most “AI projects” actually fail.

## Takeaway

Applied AI/ML earns a place in a portfolio when it survives contact with ops and users. That is the standard I hold my own work to.`,
  },
];

export function getAllPosts(): BlogPost[] {
  return [...posts].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
}

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getLatestPosts(n = 3): BlogPost[] {
  return getAllPosts().slice(0, n);
}

export function formatPostDate(isoDate: string): string {
  const date = new Date(`${isoDate}T12:00:00`);
  return date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function estimateReadingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
