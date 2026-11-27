/**
 * Content model for the portfolio and resume.
 * Any string wrapped in [square brackets] is treated as a PLACEHOLDER:
 * it renders with a dashed "draft" style on the site.
 */

export type Level = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Skill {
  name: string;
  /** Only set this if you want a proficiency indicator shown. Leave undefined otherwise. */
  level?: Level;
}

export interface SkillGroup {
  id: 'frontend' | 'backend' | 'languages' | 'database' | 'tools';
  title: string;
  skills: Skill[];
}

export type ProjectCategory = 'web' | 'react' | 'aspnet' | 'php' | 'frontend' | 'backend';

export interface Project {
  id: string;
  name: string;
  summary: string;
  description: string;
  categories: ProjectCategory[];
  tech: string[];
  features: string[];
  contribution: string;
  /** Path under /public, e.g. "/projects/my-app.webp". Leave empty for a styled placeholder. */
  image?: string;
  /** Optional short muted loop, e.g. "/projects/my-app.mp4". Plays in the card; `image` is its poster. */
  video?: string;
  github?: string;
  live?: string;
  year?: string;
}

export interface TimelineEntry {
  title: string;
  org: string;
  start: string;
  end: string;
  location?: string;
  bullets?: string[];
  url?: string;
}

export interface Credential {
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface Profile {
  name: string;
  /** Used for the monogram/avatar placeholder, e.g. "AK". */
  initials: string;
  title: string;
  headline: string;
  heroStatement: string;
  available: boolean;
  availabilityText: string;
  photo?: string;

  email: string;
  phone?: string;
  location?: string;
  github?: string;
  linkedin?: string;
  website?: string;

  /** Short summary used on the resume and in SEO meta description. */
  summary: string;
  about: {
    intro: string;
    background: string;
    interests: string;
    philosophy: string;
    goals: string;
  };
  /** Small facts shown beside the About text (only real facts!). */
  facts: { label: string; value: string }[];
  /** Set to true once the skills list has been reviewed and confirmed. */
  skillsConfirmed?: boolean;
  skills: SkillGroup[];
  projects: Project[];

  experience: TimelineEntry[];
  internships: TimelineEntry[];
  education: TimelineEntry[];
  certifications: Credential[];
  courses: Credential[];
  achievements: string[];
}
