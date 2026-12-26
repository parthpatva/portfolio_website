"use client";

type Star = { name: string; x: number; y: number };

type Chart = {
  id: string;
  title: string;
  place: "tl" | "tr" | "bl" | "br";
  stars: Star[];
  lines: [number, number][];
};

const CHARTS: Chart[] = [
  {
    id: "fintech",
    title: "FinTech",
    place: "tl",
    stars: [
      { name: "Java 21", x: 42, y: 18 },
      { name: "Spring Boot", x: 78, y: 8 },
      { name: "Kafka", x: 92, y: 26 },
      { name: "Angular", x: 58, y: 38 },
      { name: "NestJS", x: 88, y: 46 },
      { name: "MySQL", x: 46, y: 58 },
      { name: "Redis", x: 74, y: 66 },
      { name: "Flutter", x: 94, y: 56 },
      { name: "REST APIs", x: 58, y: 78 },
      { name: "Workflow systems", x: 98, y: 94 },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [0, 3],
      [1, 4],
      [3, 4],
      [3, 5],
      [4, 6],
      [4, 7],
      [5, 8],
      [6, 8],
      [6, 9],
      [7, 9],
    ],
  },
  {
    id: "ai",
    title: "AI / ML",
    place: "tr",
    stars: [
      { name: "Python", x: 8, y: 16 },
      { name: "Machine Learning", x: 28, y: 8 },
      { name: "Deep Learning", x: 22, y: 30 },
      { name: "Computer Vision", x: 4, y: 40 },
      { name: "NLP", x: 42, y: 52 },
      { name: "YOLO", x: 18, y: 58 },
      { name: "Generative AI", x: 8, y: 74 },
      { name: "Predictive Modeling", x: 30, y: 86 },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [0, 3],
      [1, 4],
      [2, 4],
      [4, 5],
      [3, 6],
      [4, 6],
      [6, 7],
      [5, 7],
    ],
  },
  {
    id: "data",
    title: "Data",
    place: "bl",
    stars: [
      { name: "SQL", x: 38, y: 16 },
      { name: "PostgreSQL", x: 78, y: 10 },
      { name: "Power BI", x: 94, y: 32 },
      { name: "Data Visualization", x: 72, y: 50 },
      { name: "Quant analysis", x: 90, y: 64 },
      { name: "Geospatial analytics", x: 96, y: 86 },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [0, 3],
      [1, 4],
      [3, 4],
      [3, 5],
      [4, 5],
    ],
  },
  {
    id: "delivery",
    title: "Delivery",
    place: "br",
    stars: [
      { name: "Systems Design", x: 6, y: 16 },
      { name: "Product Design", x: 28, y: 10 },
      { name: "UI/UX", x: 14, y: 36 },
      { name: "Docker", x: 4, y: 52 },
      { name: "Delivery", x: 32, y: 56 },
      { name: "Stakeholder communication", x: 8, y: 84 },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [0, 3],
      [0, 4],
      [1, 4],
      [2, 4],
      [3, 5],
      [4, 5],
    ],
  },
];

function Constellation({ chart }: { chart: Chart }) {
  return (
    <figure className={`skill-chart skill-chart--${chart.place}`}>
      <svg
        className="skill-chart__lines"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        {chart.lines.map(([from, to]) => {
          const a = chart.stars[from];
          const b = chart.stars[to];
          return (
            <line
              key={`${chart.id}-${from}-${to}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>
      <figcaption className="skill-chart__title">{chart.title}</figcaption>
      <ul>
        {chart.stars.map((star) => (
          <li
            key={star.name}
            style={{ left: `${star.x}%`, top: `${star.y}%` }}
          >
            <span className="skill-cosmos__mark" aria-hidden />
            {star.name}
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function SkillCosmos() {
  return (
    <>
      <div className="skill-cosmos" aria-hidden>
        {CHARTS.map((chart) => (
          <Constellation key={chart.id} chart={chart} />
        ))}
      </div>

      <div className="skill-cosmos__band" aria-label="Skills">
        {CHARTS.map((chart) => (
          <Constellation key={chart.id} chart={chart} />
        ))}
      </div>
    </>
  );
}
