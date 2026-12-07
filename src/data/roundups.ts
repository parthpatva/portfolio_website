export type RoundupKind = "news" | "paper";

export interface RoundupItem {
  headline: string;
  summary: string;
  /** Why this matters to me as an engineer — not tied to a specific project */
  whyMe: string;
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

/**
 * Publishing a new week:
 * 1. Prepend a RoundupEdition (newest first). weekOf = that Monday (YYYY-MM-DD).
 * 2. Tag stories so they land on rails (Security / AI / Agents / DevTools / else).
 * 3. Commit + deploy. Timeline + ?week= scale as the archive grows — no layout rewrite.
 */
export const roundups: RoundupEdition[] = [
  {
    weekOf: "2026-12-01",
    title: "Week of Dec 1, 2026",
    intro:
      "Top stories from this week’s broader tech feed — crypto, AI tooling, systems, space data, and weird hardware — each with a live source link. Not project briefings; just what a working engineer should know.",
    items: [
      {
        headline:
          "Anthropic and OpenAI: AI labs found weaknesses in some internet cryptography",
        summary:
          "On Dec 5 both labs said unreleased models independently found mathematical weaknesses in cryptography that protects the internet. Not an immediate public break, and NIST post-quantum standards are unaffected — but both companies are accelerating their own migrations into H1 2027.",
        whyMe:
          "I ship TLS-facing apps and SSH into boxes daily. When frontier labs and governments talk about classical crypto weakening, I need the primary statement — not Twitter summaries.",
        url: "https://www.anthropic.com/news/joint-statement-cryptography",
        source: "Anthropic",
        kind: "news",
        tags: ["Security", "Crypto", "AI"],
      },
      {
        headline: "Yes, P-256 is probably cooked — reading the rumor carefully",
        summary:
          "int08h’s Dec 4 write-up stitches the NSA advisory, Chrome’s P-256 CA distrust timeline, and cryptographer chatter into one timeline. No public attack paper yet; consensus is treat P-256 as weaker than the 128-bit story we assumed.",
        whyMe:
          "Helps me separate “AI broke encryption” headlines from what actually changes for certificates, JWT signing, and key rotation plans.",
        url: "https://www.int08h.com/post/how-cooked-are-your-keys/",
        source: "int08h",
        kind: "news",
        tags: ["Security", "ECC"],
      },
      {
        headline: "OpenSSH adds composite ML-DSA 87 / ECDSA P-384 keys",
        summary:
          "Damien Miller landed ssh-mldsa87-p384 (and certs) in openssh-portable on Dec 5, based on the IETF composite-sigs draft. Not enabled by default yet — waiting on interop testing.",
        whyMe:
          "SSH is how I work. Post-quantum / hybrid host keys will show up in configs eventually; better to track the commits early.",
        url: "https://github.com/openssh/openssh-portable/commit/fc6f265302adcbf88c5b4273e9cc9f4e5f81ab94",
        source: "OpenSSH",
        kind: "news",
        tags: ["SSH", "Security"],
      },
      {
        headline: "MAI Transcribe 2.5: faster multilingual speech recognition",
        summary:
          "Microsoft AI’s Dec 3 release: 65 languages, stronger diarization, up to 10k keyword biases, ~1 hour of audio in under 6 seconds, $0.10/hour. Available via Foundry, OpenRouter, Labs, and Vercel.",
        whyMe:
          "Speech → text is a building block for meeting notes, support tooling, and accessibility. Useful benchmark for when I evaluate STT APIs.",
        url: "https://microsoft.ai/news/mai-transcribe-2-5/",
        source: "Microsoft AI",
        kind: "news",
        tags: ["AI", "Speech"],
      },
      {
        headline: "The bitter lesson for agent memory — search the raw log",
        summary:
          "Hatchery’s Dec 2 essay argues most agent memory systems guess too early what to keep. Their alternative: an immutable event log + FTS5/SQL tools so the agent searches when it knows the question — and they claim SOTA on major memory benches.",
        whyMe:
          "I build and use coding agents. Memory design keeps showing up; this is a sharp counter to vector-RAG-everything.",
        url: "https://hatchery.build/blog/the-bitter-lesson-for-agent-memory",
        source: "Hatchery",
        kind: "news",
        tags: ["Agents", "AI"],
      },
      {
        headline: "Mistral Vibe: coding agent aimed at large codebases",
        summary:
          "Mistral’s Vibe product (and 2.0 terminal agent) pushes multi-file edits, remote/async agents, and EU-hosted models for “chonky” repos. HN debate: context scale vs reasoning quality vs Claude Code.",
        whyMe:
          "Another data point in the coding-agent race I already live in — useful for comparing harnesses, not for picking a bank stack.",
        url: "https://mistral.ai/products/vibe/",
        source: "Mistral",
        kind: "news",
        tags: ["DevTools", "AI"],
      },
      {
        headline: "Copilot code review can flag dependency vulns and licenses",
        summary:
          "GitHub’s Dec 3 changelog: Copilot PR review (preview) checks new/updated packages against the Advisory Database and a built-in license allowlist. Off by default; burns AI credits.",
        whyMe:
          "Dependency hygiene is part of every merge. Anything that catches CVEs in the PR itself is worth knowing about.",
        url: "https://github.blog/changelog/2026-12-03-copilot-code-review-dependency-scans/",
        source: "GitHub",
        kind: "news",
        tags: ["DevTools", "Security"],
      },
      {
        headline: "I gave Claude a $100 drone and some instructions",
        summary:
          "Oleks Gorpynich wired a Ryze Tello to Claude with a safety harness (Depth Anything V2 + collision guard). ~9s per step mostly waiting on the model — a neat proof that agents + physical loops are bottlenecked on latency.",
        whyMe:
          "Pure curiosity: agent harnesses outside the IDE. Reminds me that tool permissioning and latency matter as much as the model.",
        url: "https://oleksgorpynich.com/blog/claude-drone",
        source: "oleksgorpynich.com",
        kind: "news",
        tags: ["Agents", "Hardware"],
      },
      {
        headline: "Gaia DR4: ESA’s two-billion-star map of the Milky Way",
        summary:
          "Dec 2 data release: ~2B stars with positions/motions, 400+ TB of new info from 66 months of observations, plus exoplanet candidates and dormant black-hole companions. Biggest Gaia dump yet.",
        whyMe:
          "Not “my stack” — just the kind of large open dataset that keeps me interested in science computing and visualization.",
        url: "https://www.esa.int/articles/about-us/directorates/science/gaia/gaia-unveils-two-billion-star-map-of-our-galaxy-and-beyond",
        source: "ESA",
        kind: "news",
        tags: ["Space", "Data"],
      },
      {
        headline: "Linux 7.3 on a stock 4 MB Macintosh Plus",
        summary:
          "ActionRetro’s Nugget Linux boots mainline Linux 7.3.5 on a 1986 Mac Plus (68000, no MMU, 4 MB RAM) from 800K floppies — shell, optional networking, and a tiny desktop.",
        whyMe:
          "Systems craft for its own sake. Constraint-driven engineering is fun, and it recalibrates how I think about “resource limits.”",
        url: "https://github.com/ActionRetro/nugget-linux",
        source: "GitHub",
        kind: "news",
        tags: ["Systems", "Linux"],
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

/** Compact chip label for the archive rail. */
export function formatWeekShort(weekOf: string): string {
  const date = new Date(`${weekOf}T12:00:00Z`);
  return date.toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
