import { useEffect, useRef } from 'react';

const INTERACTIVE = 'a, button, [role="button"], label, select, summary, .filter';
const TEXT = 'input:not([type="checkbox"]):not([type="radio"]), textarea';

/**
 * Custom cursor: a gold dot, a trailing glass ring that grows over links and
 * buttons (and shows "View" over project images), a sparkle trail and a click
 * ripple. Only enabled for a real mouse and when motion is allowed.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const canvas = trailRef.current;
    const ctx = canvas?.getContext('2d');
    if (!fine || reduced || !dot || !ring || !canvas || !ctx) return;

    const root = document.documentElement;
    root.classList.add('has-cursor');

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...pos };
    let last = { ...pos };
    let visible = false;
    let raf = 0;

    type Spark = { x: number; y: number; vx: number; vy: number; life: number; r: number };
    const sparks: Spark[] = [];
    type Ripple = { x: number; y: number; t: number };
    const ripples: Ripple[] = [];

    let gold = getComputedStyle(root).getPropertyValue('--accent').trim() || '#c6a15b';
    const themeObs = new MutationObserver(() => {
      gold = getComputedStyle(root).getPropertyValue('--accent').trim() || '#c6a15b';
    });
    themeObs.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    const setState = (target: Element | null) => {
      const el = target instanceof Element ? target : null;
      const isText = !!el?.closest(TEXT);
      const isView = !!el?.closest('[data-cursor="view"]');
      const isHover = !isText && !!el?.closest(INTERACTIVE);
      ring.classList.toggle('is-hover', isHover && !isView);
      ring.classList.toggle('is-view', isView);
      ring.classList.toggle('is-text', isText);
      dot.classList.toggle('is-hidden', isText || isView);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!visible) {
        visible = true;
        ringPos.x = pos.x;
        ringPos.y = pos.y;
        last = { ...pos };
        root.classList.add('cursor-visible');
      }
      setState(e.target as Element);

      const dist = Math.hypot(pos.x - last.x, pos.y - last.y);
      const n = Math.min(3, Math.floor(dist / 9));
      for (let i = 0; i < n; i++) {
        sparks.push({
          x: pos.x + (Math.random() - 0.5) * 6,
          y: pos.y + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8 + 0.25,
          life: 1,
          r: 0.8 + Math.random() * 1.8,
        });
      }
      if (sparks.length > 140) sparks.splice(0, sparks.length - 140);
      last = { ...pos };
    };

    const onDown = () => {
      ring.classList.add('is-down');
      ripples.push({ x: pos.x, y: pos.y, t: 0 });
    };
    const onUp = () => ring.classList.remove('is-down');
    const onLeave = () => {
      visible = false;
      root.classList.remove('cursor-visible');
    };

    const drawStar = (x: number, y: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y - r * 2.2);
      ctx.quadraticCurveTo(x, y, x + r * 2.2, y);
      ctx.quadraticCurveTo(x, y, x, y + r * 2.2);
      ctx.quadraticCurveTo(x, y, x - r * 2.2, y);
      ctx.quadraticCurveTo(x, y, x, y - r * 2.2);
      ctx.fill();
    };

    const tick = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.18;
      ringPos.y += (pos.y - ringPos.y) * 0.18;
      dot.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.fillStyle = gold;
      ctx.strokeStyle = gold;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.028;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.life * 0.9;
        drawStar(s.x, s.y, s.r * s.life);
      }
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.t += 0.04;
        if (r.t >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = (1 - r.t) * 0.7;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 6 + r.t * 38, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('resize', resize);
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      themeObs.disconnect();
      root.classList.remove('has-cursor', 'cursor-visible');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', resize);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <canvas ref={trailRef} className="cursor-trail" />
      <div ref={ringRef} className="cursor-ring">
        <span className="cursor-label">View</span>
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}
