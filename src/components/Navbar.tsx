import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import { cx, isReal } from '../lib/content';
import { useActiveSection, useScroll } from '../hooks/useScroll';
import type { Theme } from '../hooks/useTheme';
import { Close, Menu, Moon, Sun } from './Icons';
import { Monogram } from './Monogram';

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];
const IDS = NAV_ITEMS.map((n) => n.id);

interface Props {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: Props) {
  const { scrolled, progress } = useScroll();
  const active = useActiveSection(IDS);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener('change', close);
    return () => mq.removeEventListener('change', close);
  }, []);

  const brand = isReal(profile.name) ? profile.name : 'Portfolio';
  const ThemeIcon = theme === 'dark' ? Sun : Moon;

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <header className={cx('nav', scrolled && 'nav--scrolled', open && 'nav--open')}>
        <nav className="nav-inner container" aria-label="Primary">
          <a href="#top" className="brand" onClick={() => setOpen(false)}>
            <Monogram />
            <span className="brand-name">{brand}</span>
          </a>

          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={cx('nav-link', active === item.id && 'is-active')}
                  aria-current={active === item.id ? 'true' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              <ThemeIcon />
            </button>
            <a className="btn btn-small btn-outline nav-resume" href={`${import.meta.env.BASE_URL}resume/`}>
              Resume
            </a>
            <button
              type="button"
              className="icon-btn nav-toggle"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <Close /> : <Menu />}
            </button>
          </div>
        </nav>

        <div id="mobile-menu" className="mobile-menu" hidden={!open}>
          <ul>
            {NAV_ITEMS.map((item, i) => (
              <li key={item.id} style={{ animationDelay: `${60 + i * 40}ms` }}>
                <a href={`#${item.id}`} onClick={() => setOpen(false)}>
                  <span className="mobile-index">0{i + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
            <li style={{ animationDelay: `${60 + NAV_ITEMS.length * 40}ms` }}>
              <a href={`${import.meta.env.BASE_URL}resume/`}>
                <span className="mobile-index">CV</span>
                Resume
              </a>
            </li>
          </ul>
        </div>
      </header>
    </>
  );
}
