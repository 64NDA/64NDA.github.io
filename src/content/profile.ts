import type { Education, Link, SkillGroup } from "./types";

export const site = {
  url: "https://64nda.github.io",
  repo: "https://github.com/64NDA/64NDA.github.io",
};

export const profile = {
  name: "Albert Zhou",
  role: "Student",
  email: "albertzhou64@gmail.com",
  headline: "Software engineering student at CMU.",
  intro: "",
  resumePdf: "/resume/Albert_Zhou_Resume.pdf",
  links: [
    { label: "GitHub", href: "https://github.com/64NDA" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/albert-zhou-3b8b57230" },
    { label: "Email", href: "mailto:albertzhou64@gmail.com" },
  ] satisfies Link[],
};

export const education: Education[] = [
  {
    institution: "Carnegie Mellon University",
    qualification: "Master of Software Engineering (MSE)",
    location: "Mountain View, CA",
    start: "Aug 2026",
    end: "Jan 2028",
    track: "long",
    timelineLabel: "Carnegie Mellon",
    timelineDetail: "MSE",
    detail: "Expected January 2028.",
  },
  {
    institution: "University of Warwick",
    qualification: "BSc Computer Science, First Class Honours",
    location: "Coventry, UK",
    start: "Sep 2023",
    end: "Jun 2026",
    track: "long",
    timelineLabel: "Warwick",
    timelineDetail: "BSc CS, First",
    detail:
      "Computer Architecture, Artificial Intelligence, Machine Learning, Computer Graphics, Algorithms, " +
      "Compiler Design, Operating Systems and Networks, Database Systems.",
  },
];

export const skills: SkillGroup[] = [
  {
    name: "Programming",
    items: ["Python", "TypeScript", "JavaScript", "C++", "C", "Java", "Haskell", "SQL"],
  },
  {
    name: "AI & ML",
    items: [
      "Agentic AI",
      "LLM integration",
      "RAG",
      "PyTorch",
      "TensorFlow",
      "Hugging Face",
      "YOLO / Ultralytics",
      "OCR",
      "Vector databases",
    ],
  },
  {
    name: "Cloud & DevOps",
    items: ["AWS (Lambda, EC2, S3, CloudWatch, IAM, Bedrock)", "Microsoft Azure", "CI/CD", "Git"],
  },
  {
    name: "Data & Web",
    items: ["PostgreSQL", "SQLite", "Node.js", "Express", "Streamlit"],
  },
  {
    name: "Systems",
    items: ["Linux", "DRAM-Bender (FPGA)", "Jetson Nano", "Arduino"],
  },
];

export const languages = "English (native), Mandarin (fluent)";
