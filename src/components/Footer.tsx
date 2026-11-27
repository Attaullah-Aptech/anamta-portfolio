import { profile } from '../data/profile';
import { isReal } from '../lib/content';
import { useScroll } from '../hooks/useScroll';
import { ArrowUp } from './Icons';
import { Monogram } from './Monogram';
import { NAV_ITEMS } from './Navbar';
import { Socials } from './Socials';

export function Footer() {
  const name = isReal(profile.name) ? profile.name : 'Your Name';
  const title = isReal(profile.title) ? profile.title : '';
  return (
    <footer className="footer glass-band">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Monogram />
          <div>
            <p className="footer-name">{name}</p>
            {title && <p className="footer-title">{title}</p>}
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="footer-links">
            {NAV_ITEMS.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`}>{n.label}</a>
              </li>
            ))}
            <li>
              <a href={`${import.meta.env.BASE_URL}resume/`}>Resume</a>
            </li>
          </ul>
        </nav>
        <Socials />
      </div>
      <div className="container footer-base">
        <p>
          © {new Date().getFullYear()} {name}. All rights reserved.
        </p>
        <p className="mono">Designed &amp; built with React + TypeScript</p>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const { y } = useScroll();
  const show = y > 700;
  return (
    <a
      href="#top"
      className={`back-to-top${show ? ' is-shown' : ''}`}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
    >
      <ArrowUp />
    </a>
  );
}
