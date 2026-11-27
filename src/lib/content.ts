import type { ProjectCategory } from '../data/types';

/** A string wrapped in [brackets] is a placeholder awaiting real content. */
export const isPlaceholder = (value?: string | null): boolean =>
  !!value && /^\[.*\]$/s.test(value.trim());

/** True when a value is present and is real (non-placeholder) content. */
export const isReal = (value?: string | null): value is string =>
  !!value && value.trim() !== '' && !isPlaceholder(value);

/** True for a usable absolute URL. */
export const isUrl = (value?: string | null): value is string =>
  isReal(value) && /^(https?:|mailto:)/i.test(value);

/** Strip protocol and trailing slash for display. */
export const prettyUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');

export const categoryLabels: Record<ProjectCategory | 'all', string> = {
  all: 'All Projects',
  web: 'Web Development',
  react: 'React',
  aspnet: 'ASP.NET Core',
  php: 'PHP & Laravel',
  frontend: 'Frontend',
  backend: 'Backend',
};

export const cx = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(' ');
