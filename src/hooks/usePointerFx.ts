import { useEffect } from 'react';

/**
 * One delegated pointer listener for two effects:
 *  • `.fx-card`  — sets --mx/--my for a cursor-following glow, plus a subtle 3D tilt.
 *  • `.magnetic` — the element leans a few pixels toward the cursor.
 * Mouse only; disabled for prefers-reduced-motion.
 */
export function usePointerFx() {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    let card: HTMLElement | null = null;
    let mag: HTMLElement | null = null;

    const resetCard = () => {
      if (!card) return;
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
      card.classList.remove('is-lit');
      card = null;
    };
    const resetMag = () => {
      if (!mag) return;
      mag.style.removeProperty('--tx');
      mag.style.removeProperty('--ty');
      mag = null;
    };

    const onMove = (e: PointerEvent) => {
      const t = e.target as Element | null;

      const c = t?.closest<HTMLElement>('.fx-card') ?? null;
      if (c !== card) resetCard();
      if (c) {
        card = c;
        const r = c.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        c.style.setProperty('--mx', `${px * 100}%`);
        c.style.setProperty('--my', `${py * 100}%`);
        if (!c.classList.contains('no-tilt')) {
          c.style.setProperty('--rx', `${(0.5 - py) * 6}deg`);
          c.style.setProperty('--ry', `${(px - 0.5) * 6}deg`);
        }
        c.classList.add('is-lit');
      }

      const m = t?.closest<HTMLElement>('.magnetic') ?? null;
      if (m !== mag) resetMag();
      if (m) {
        mag = m;
        const r = m.getBoundingClientRect();
        m.style.setProperty('--tx', `${(e.clientX - (r.left + r.width / 2)) * 0.25}px`);
        m.style.setProperty('--ty', `${(e.clientY - (r.top + r.height / 2)) * 0.35}px`);
      }
    };

    const onLeave = () => {
      resetCard();
      resetMag();
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, []);
}
