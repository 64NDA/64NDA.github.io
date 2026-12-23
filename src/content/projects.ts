import { site } from "./profile";
import type { OtherWork, Project } from "./types";

// Order here is the order on the home page. Card and page data only: each project's long-form
// text is its write-up, src/content/projects/<slug>/writeup.md.
export const projects: Project[] = [
  {
    slug: "owai",
    title: "OWAI",
    tagline: "AI coaching from raw Overwatch gameplay footage",
    period: "Sep 2025 – Jun 2026",
    status: "finished",
    role: "Final-year dissertation",
    summary:
      "Computer vision turns match footage into a timeline of game events. A retrieval-augmented LLM then " +
      "coaches the player on what actually happened in that match.",
    metrics: [
      { value: "87%", label: "of player ratings preferred it over a baseline LLM" },
      { value: "4.8/5", label: "average rating in user testing" },
      { value: "First", label: "class mark for the dissertation" },
    ],
    stack: ["Python", "YOLO (Ultralytics)", "OCR", "RAG", "FAISS", "LLM APIs", "Streamlit"],
    links: [{ label: "Source on GitHub", href: "https://github.com/64NDA/OWAI" }],
    cover: {
      src: "/projects/owai-splash.webp",
      alt: "OWAI app: analysis settings beside an Overwatch match video, with a detected event captioned on screen.",
    },
  },
  {
    slug: "nba-match-predictor",
    title: "NBA Match Predictor",
    tagline: "Win probabilities from who's actually playing tonight",
    period: "Jul 2024 – Sep 2026",
    status: "active",
    role: "Personal project",
    summary:
      "Player impact ratings from 423k on-court stints, combined with a learned model of the official injury report " +
      "and Elo. It beats an Elo baseline over four seasons and serves daily predictions in a Streamlit app.",
    metrics: [
      { value: "67.1%", label: "accuracy over four walk-forward seasons" },
      { value: "64.8%", label: "Elo baseline over the same games" },
      { value: "423k", label: "on-court stints behind the player ratings" },
    ],
    stack: ["Python", "pandas", "scikit-learn", "LightGBM", "nba_api", "Streamlit", "Plotly", "pytest"],
    links: [{ label: "Source on GitHub", href: "https://github.com/64NDA/NBA_Match_Predictor" }],
    cover: {
      src: "/projects/nba-matchup.webp",
      alt: "Matchup explorer: Boston at the LA Lakers, with a 57% win chance for Boston, a predicted 111–109 score and Elo history.",
    },
    gallery: [
      {
        src: "/projects/nba-track-record.webp",
        alt: "Track record page: per-season out-of-sample accuracy and log-loss for v3, v2, Elo and home-team baselines.",
        caption: "Track record: every season predicted by a model trained only on earlier seasons.",
      },
    ],
  },
  {
    slug: "website",
    title: "This website",
    tagline: "Resume, projects and notes from one source of data",
    period: "Dec 2026 – now",
    status: "active",
    role: "Personal project",
    summary:
      "A static Next.js site on GitHub Pages. Experience, education and projects are typed data in the repo, " +
      "and every page is generated from them; writing will come from Obsidian through reviewed pull requests.",
    metrics: [],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zod", "GitHub Actions", "Figma"],
    links: [{ label: "Source on GitHub", href: site.repo }],
  },
];

export const otherWork: OtherWork[] = [
  {
    title: "Traffic Flow Predictor",
    period: "Feb – Apr 2025",
    description:
      "Led a university team building a traffic-flow simulator and desktop application for a four-way junction, " +
      "run with agile practices.",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
