import { profile } from '../data/profile';
import { isReal, isUrl } from '../lib/content';
import { Github, Linkedin, Mail } from './Icons';

/** Icon links for whichever social profiles have real URLs. */
export function Socials({ className = 'socials' }: { className?: string }) {
  const links = [
    isUrl(profile.github) && { href: profile.github, label: 'GitHub', Icon: Github },
    isUrl(profile.linkedin) && { href: profile.linkedin, label: 'LinkedIn', Icon: Linkedin },
    isReal(profile.email) && { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof Github }[];

  if (!links.length) return null;
  return (
    <ul className={className}>
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            className="icon-btn"
            href={href}
            aria-label={label}
            title={label}
            {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
