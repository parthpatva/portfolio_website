const frames: Record<
  string,
  {
    kicker: string;
    line: string;
    beats: string[];
    kind: "rail" | "stack" | "field" | "curve" | "finder";
  }
> = {
  "trade-finance": {
    kicker: "Trade finance",
    line: "Configurable products, approvals, and an audit trail.",
    beats: ["Configure", "Enter", "Evaluate", "Approve"],
    kind: "rail",
  },
  retail360: {
    kicker: "Retail banking",
    line: "Accounts, payments, and applicant onboarding.",
    beats: ["Capture", "Checklist", "Review", "Handoff"],
    kind: "stack",
  },
  onethrive: {
    kicker: "Founding",
    line: "Routines, recommendations, and follow-through.",
    beats: ["Routine", "Recommend", "Follow up"],
    kind: "stack",
  },
  "geo-analytics": {
    kicker: "Geospatial",
    line: "Region, period, and tactic on a globe.",
    beats: ["Region", "Period", "Tactic"],
    kind: "field",
  },
  "mpt-optimizer": {
    kicker: "Portfolio",
    line: "Modern Portfolio Theory and Black–Litterman.",
    beats: ["Return", "Risk", "Views"],
    kind: "curve",
  },
  "ai-glasses": {
    kicker: "Vision",
    line: "Live detection for assistive navigation.",
    beats: ["Person", "Vehicle", "Crossing"],
    kind: "finder",
  },
};

export function ProjectStill({
  id,
  index,
}: {
  id: string;
  index: number;
}) {
  const frame = frames[id] ?? frames["trade-finance"];

  return (
    <div className={`project-still project-still--${frame.kind}`} aria-hidden>
      <span className="project-still__index">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="project-still__stage">
        {frame.kind === "rail" || frame.kind === "stack" ? (
          <ol>
            {frame.beats.map((beat, beatIndex) => (
              <li key={beat}>
                <span>{String(beatIndex + 1).padStart(2, "0")}</span>
                {beat}
              </li>
            ))}
          </ol>
        ) : null}
        {frame.kind === "curve" ? (
          <svg viewBox="0 0 360 180" fill="none">
            <path
              d="M18 150 C 80 146, 110 112, 156 86 C 206 56, 258 38, 342 28"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <circle cx="198" cy="62" r="4" fill="currentColor" />
          </svg>
        ) : null}
        {frame.kind === "field" ? <div className="project-still__globe" /> : null}
        {frame.kind === "finder" ? (
          <div className="project-still__finder">
            <span />
            <span />
            <span />
          </div>
        ) : null}
      </div>

      <div className="project-still__copy">
        <p className="project-still__kicker">{frame.kicker}</p>
        <p className="project-still__line">{frame.line}</p>
      </div>
    </div>
  );
}
