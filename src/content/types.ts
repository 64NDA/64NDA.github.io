export type Link = {
  label: string;
  href: string;
};

/**
 * Which side of the home-page timeline an entry sits on: "long" for long-term positions
 * (degrees, permanent jobs), "short" for short ones (internships). Set by hand per entry.
 */
export type Track = "long" | "short";

export type Experience = {
  organisation: string;
  role: string;
  location: string;
  start: string;
  end: string;
  kind: "industry" | "research";
  track: Track;
  /** Set to false to keep an entry for the resume but off the home-page timeline. */
  timeline?: boolean;
  /** Shorter name and role for the home-page timeline, where space is tight. Default: the full ones. */
  timelineLabel?: string;
  timelineDetail?: string;
  summary: string;
  highlights: string[];
  stack?: string[];
};

export type Education = {
  institution: string;
  qualification: string;
  location: string;
  start: string;
  end: string;
  track: Track;
  /** Set to false to keep an entry for the resume but off the home-page timeline. */
  timeline?: boolean;
  /** Shorter name and role for the home-page timeline, where space is tight. Default: the full ones. */
  timelineLabel?: string;
  timelineDetail?: string;
  detail?: string;
};

export type Publication = {
  title: string;
  venue: string;
  year: string;
  role: string;
  href: string;
  summary: string;
};

export type Metric = {
  value: string;
  label: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  period: string;
  status: "active" | "finished";
  role: string;
  /** Shown on the home page card and in the page's metadata. */
  summary: string;
  metrics: Metric[];
  stack: string[];
  links: Link[];
  /** Either a screenshot or the name of a diagram component rendered in its place. */
  cover: ProjectImage | { diagram: "owai" };
  problem: string;
  approach: string[];
  results: string[];
  gallery?: ProjectImage[];
};

export type OtherWork = {
  title: string;
  period: string;
  description: string;
};

export type SkillGroup = {
  name: string;
  items: string[];
};
