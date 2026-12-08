export type Project = {
  slug: string;
  title: string;
  tagline: string;
  stack: string[];
  demoPath: string;
  githubUrl: string;
  sourceUrl: string;
  accent: string;
};

export const GITHUB_PROFILE = "https://github.com/adclintoncodes";

export const projects: Project[] = [
  {
    slug: "relay",
    title: "Relay",
    tagline:
      "Plan experiments, trace results, and build on what you find from a single research question.",
    stack: ["Python", "Flask", "RDKit", "LLMs"],
    demoPath: "/demos/relay",
    githubUrl: GITHUB_PROFILE,
    sourceUrl: "https://github.com/exalteddd/relay",
    accent: "#2563EB",
  },
  {
    slug: "collab-editor",
    title: "Real-Time Collaborative Editor",
    tagline:
      "Multiplayer writing with operational transformation, live presence, and conflict-free sync.",
    stack: ["TypeScript", "ProseMirror", "WebSockets", "Kafka"],
    demoPath: "/demos/collab-editor",
    githubUrl: GITHUB_PROFILE,
    sourceUrl:
      "https://github.com/adclintoncodes/Real-Time-Collaborative-Editor",
    accent: "#3D9B6A",
  },
  {
    slug: "crimson-mart",
    title: "Crimson Mart",
    tagline:
      "Campus marketplace for Harvard students to buy and sell textbooks, tech, and essentials nearby.",
    stack: ["Python", "Flask", "SQLite", "Bootstrap"],
    demoPath: "https://www.youtube.com/watch?v=wSZiEE3srA8",
    githubUrl: GITHUB_PROFILE,
    sourceUrl: "https://github.com/adclintoncodes/Crimson-Mart",
    accent: "#8B0000",
  },
  {
    slug: "expense-tracker",
    title: "Expense Tracker",
    tagline:
      "ML-powered spending tracker that auto-categorizes transactions and surfaces clear monthly insights.",
    stack: ["React", "FastAPI", "PostgreSQL", "scikit-learn"],
    demoPath: "/demos/expense-tracker",
    githubUrl: GITHUB_PROFILE,
    sourceUrl:
      "https://github.com/adclintoncodes/Expense-Tracker-with-ML-Categorization",
    accent: "#701A23",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
