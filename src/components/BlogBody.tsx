import type { ReactNode } from "react";

/** Renders markdown-lite: ## headings, paragraphs, - lists. */
export function BlogBody({ body }: { body: string }) {
  const blocks = body.trim().split(/\n\n+/);
  const nodes: ReactNode[] = [];

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i].trim();
    if (!block) continue;

    if (block.startsWith("## ")) {
      nodes.push(
        <h2
          key={i}
          className="type-feature mt-10 text-foreground first:mt-0"
        >
          {block.slice(3).trim()}
        </h2>,
      );
      continue;
    }

    const lines = block.split("\n");
    if (lines.every((line) => line.trim().startsWith("- "))) {
      nodes.push(
        <ul key={i} className="mt-4 list-none space-y-2">
          {lines.map((line, j) => (
            <li
              key={j}
              className="type-body text-foreground before:mr-2 before:text-accent before:content-['–']"
            >
              {line.trim().slice(2)}
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    nodes.push(
      <p key={i} className="type-body mt-4 text-muted first:mt-0">
        {block.replace(/\n/g, " ")}
      </p>,
    );
  }

  return <div className="blog-prose max-w-none">{nodes}</div>;
}
