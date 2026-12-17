export type ProjectCategory = 'all' | 'flagship' | 'ai-systems' | 'research' | 'hackathons' | 'solo';
export type ProjectTier = 'flagship' | 'more' | 'archive';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  /** Which part of the image to keep in view when cropped, e.g. 'top' or 'left top'. */
  position?: string;
}

export interface ProjectBenchmark {
  label: string;
  value: string;
  context?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  context: string;
  tier: ProjectTier;
  statusNote?: string;
  repoStatus?: string;
  oneLiner: string;
  description: string;
  categories: Exclude<ProjectCategory, 'all' | 'flagship'>[];
  diagramType:
    | 'drillwise'
    | 'paykavach'
    | 'inboxiq'
    | 'navcore'
    | 'certifypro'
    | 'sentinel'
    | 'smartresource'
    | 'anumaan'
    | 'campusconnect'
    | 'byherside';
  /**
   * YouTube demo link (watch, youtu.be or embed URL). When set, the project card
   * shows a "Play video" hover state and opens the video in a lightbox.
   */
  video?: string;
  /** Real product screenshots (served from /public/projects). First one is the cover. */
  screenshots?: ProjectScreenshot[];
  highlights: string[];
  deterministicNote?: string;
  knownLimits: string;
  benchmarks?: ProjectBenchmark[];
  stack: string[];
  links: ProjectLink[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  details: string[];
}

export interface TopHighlightItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  detail: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  focus: string;
  summary: string;
  artifact: string;
}

export interface AchievementItem {
  title: string;
  category: 'Winner' | 'Podium & Qualifier' | 'Open Source & Selection' | 'First Hackathon';
  detail: string;
}
