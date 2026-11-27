import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import { isReal } from '../lib/content';

/** Every distinct, real skill name in the order it appears in profile.ts. */
export const allSkills = (): string[] => {
  const seen = new Set<string>();
  for (const g of profile.skills) for (const s of g.skills) if (isReal(s.name)) seen.add(s.name);
  return [...seen];
};

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** "> building with Laravel_" — types and deletes each skill in turn. */
const SKILLS = allSkills();

export function TechTyper() {
  const words = SKILLS;
  const [i, setI] = useState(0);
  const [len, setLen] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return;
    if (reducedMotion()) {
      setLen(words[i].length);
      const t = setTimeout(() => setI((n) => (n + 1) % words.length), 2200);
      return () => clearTimeout(t);
    }
    const word = words[i];
    let delay = deleting ? 45 : 95;
    if (!deleting && len === word.length) delay = 1500;
    if (deleting && len === 0) delay = 300;
    const t = setTimeout(() => {
      if (!deleting && len === word.length) setDeleting(true);
      else if (deleting && len === 0) {
        setDeleting(false);
        setI((n) => (n + 1) % words.length);
      } else setLen((l) => l + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(t);
  }, [i, len, deleting, words]);

  if (!words.length) return null;
  return (
    <p className="hero-typer mono" aria-label={`Technologies: ${words.join(', ')}`}>
      <span className="typer-prompt" aria-hidden="true">&gt;</span>
      <span aria-hidden="true">building with</span>
      <span className="typer-word" aria-hidden="true">
        {words[i].slice(0, len)}
      </span>
      <span className="typer-caret" aria-hidden="true" />
    </p>
  );
}

function CountUp({ to, start }: { to: number; start: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (reducedMotion()) return setN(to);
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 1400);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, start]);
  return <>{n}</>;
}

/** Animated counters — all derived from real data in profile.ts. */
export function HeroStats() {
  const [start, setStart] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setStart(true), 1000);
    return () => clearTimeout(t);
  }, []);

  const stats = [
    { label: 'Projects Built', value: profile.projects.length },
    { label: 'Technologies', value: allSkills().length },
    { label: 'Certifications', value: profile.certifications.length },
  ].filter((s) => s.value > 0);

  if (!stats.length) return null;
  return (
    <dl className="hero-stats">
      {stats.map((s) => (
        <div key={s.label} className="hero-stat glass fx-card no-tilt">
          <dd>
            <CountUp to={s.value} start={start} />
            <span className="stat-plus">+</span>
          </dd>
          <dt>{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}

/** Tech badges that slowly orbit the portrait. */
export function OrbitBadges() {
  const items = allSkills().slice(0, 6);
  if (!items.length) return null;
  return (
    <div className="orbit" aria-hidden="true">
      <div className="orbit-ring" />
      <div className="orbit-track">
        {items.map((name, i) => (
          <span
            key={name}
            className="orbit-badge"
            style={{ ['--a' as string]: `${(360 / items.length) * i}deg` }}
          >
            <span className="orbit-badge-inner glass">{name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Infinite scrolling strip of every skill. */
export function TechMarquee() {
  const items = allSkills();
  if (!items.length) return null;
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((s) => (
        <li key={s}>
          <span className="marquee-star" aria-hidden="true">✦</span>
          {s}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" role="region" aria-label="Technologies I work with">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
