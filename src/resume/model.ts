import { profile } from '../data/profile';
import type { Credential, TimelineEntry } from '../data/types';
import { isReal, isUrl, prettyUrl } from '../lib/content';

/**
 * One normalized resume model used by BOTH the printable HTML page and the PDF,
 * so the two always match. Empty sections are dropped; placeholders keep their
 * [brackets] so an unfinished resume is obvious, never silently "filled in".
 */

export interface ResumeContact {
  label: string;
  text: string;
  href?: string;
}

export interface ResumeEntry {
  heading: string;
  sub: string;
  date: string;
  bullets: string[];
}

export interface ResumeSection {
  title: string;
  kind: 'text' | 'skills' | 'entries' | 'list';
  text?: string;
  skills?: { category: string; items: string }[];
  entries?: ResumeEntry[];
  list?: string[];
}

export interface ResumeModel {
  name: string;
  title: string;
  contacts: ResumeContact[];
  sections: ResumeSection[];
}

const range = (e: TimelineEntry) => [e.start, e.end].filter(Boolean).join(' – ');

const timeline = (items: TimelineEntry[]): ResumeEntry[] =>
  items.map((e) => ({
    heading: e.title,
    sub: [e.org, isReal(e.location) ? e.location : ''].filter(Boolean).join(', '),
    date: range(e),
    bullets: (e.bullets ?? []).filter(Boolean),
  }));

const credentials = (items: Credential[]): ResumeEntry[] =>
  items.map((c) => ({
    heading: c.name,
    sub: c.issuer,
    date: c.date,
    bullets: isUrl(c.url) ? [`Credential: ${prettyUrl(c.url)}`] : [],
  }));

export function buildResume(): ResumeModel {
  const p = profile;

  const contacts: ResumeContact[] = [
    { label: 'Email', text: p.email, href: isReal(p.email) ? `mailto:${p.email}` : undefined },
    isReal(p.phone) ? { label: 'Phone', text: p.phone, href: `tel:${p.phone.replace(/[^\d+]/g, '')}` } : null,
    isReal(p.location) ? { label: 'Location', text: p.location } : null,
    isUrl(p.linkedin) ? { label: 'LinkedIn', text: prettyUrl(p.linkedin), href: p.linkedin } : null,
    isUrl(p.github) ? { label: 'GitHub', text: prettyUrl(p.github), href: p.github } : null,
    isUrl(p.website) ? { label: 'Portfolio', text: prettyUrl(p.website), href: p.website } : null,
  ].filter(Boolean) as ResumeContact[];

  const projects: ResumeEntry[] = p.projects.map((pr) => {
    const links = [
      isUrl(pr.github) ? `GitHub: ${prettyUrl(pr.github)}` : '',
      isUrl(pr.live) ? `Live: ${prettyUrl(pr.live)}` : '',
    ].filter(Boolean);
    return {
      heading: pr.name,
      sub: pr.tech.join(', '),
      date: pr.year ?? '',
      bullets: [pr.description, ...pr.features.slice(0, 3).map((f) => `Feature: ${f}`), `Role: ${pr.contribution}`, ...links].filter(Boolean),
    };
  });

  const sections: ResumeSection[] = [
    { title: 'Professional Summary', kind: 'text', text: p.summary },
    {
      title: 'Technical Skills',
      kind: 'skills',
      skills: p.skills
        .filter((g) => g.skills.length)
        .map((g) => ({ category: g.title, items: g.skills.map((s) => s.name).join(', ') })),
    },
    { title: 'Professional Experience', kind: 'entries', entries: timeline(p.experience) },
    { title: 'Internship Experience', kind: 'entries', entries: timeline(p.internships) },
    { title: 'Projects', kind: 'entries', entries: projects },
    { title: 'Education', kind: 'entries', entries: timeline(p.education) },
    { title: 'Certifications', kind: 'entries', entries: credentials(p.certifications) },
    { title: 'Courses & Training', kind: 'entries', entries: credentials(p.courses) },
    { title: 'Achievements', kind: 'list', list: p.achievements },
  ].filter(
    (s) =>
      (s.kind === 'text' && s.text) ||
      (s.kind === 'skills' && s.skills?.length) ||
      (s.kind === 'entries' && s.entries?.length) ||
      (s.kind === 'list' && s.list?.length),
  ) as ResumeSection[];

  return { name: p.name, title: p.title, contacts, sections };
}
