import { Fragment, useEffect, useRef } from 'react';
import { profile } from '../data/profile';
import { isReal } from '../lib/content';
import { HeroStats, OrbitBadges, TechTyper } from './HeroExtras';
import { ArrowUpRight } from './Icons';
import { Monogram } from './Monogram';
import { ResumeButton } from './ResumeButton';
import { Socials } from './Socials';
import { Txt } from './Txt';

const WORD_DELAY = 70;
const WORD_START = 180;

/** Splits the headline so the clause after "Through" gets the italic gold serif accent. */
function Headline({ text }: { text: string }) {
  const marker = 'through ';
  const idx = text.toLowerCase().lastIndexOf(marker);
  const head = idx === -1 ? text : text.slice(0, idx + marker.length);
  const tail = idx === -1 ? '' : text.slice(idx + marker.length);
  const words = head.split(' ').filter(Boolean);

  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="word" style={{ animationDelay: `${WORD_START + i * WORD_DELAY}ms` }}>
            {w}
          </span>{' '}
        </Fragment>
      ))}
      {tail && (
        <em className="word" style={{ animationDelay: `${WORD_START + words.length * WORD_DELAY}ms` }}>
          {tail}
        </em>
      )}
    </>
  );
}

const HERO_VIDEO = `${import.meta.env.BASE_URL}projects/video/video.mp4`;

/** Decorative looping background video. Stays on its first frame for prefers-reduced-motion. */
function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    v.play().catch(() => {
      /* autoplay blocked — the overlay and first frame still look fine */
    });
    // Pause while the hero is off-screen to save battery and CPU.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className="hero-video" aria-hidden="true">
      <video ref={ref} src={HERO_VIDEO} muted loop playsInline preload="auto" tabIndex={-1} />
      <span className="hero-video-overlay" />
    </div>
  );
}

export function Hero() {
  const hasPhoto = isReal(profile.photo);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <HeroVideo />
      <div className="container hero-grid">
        <div className="hero-copy">
          {profile.available && (
            <p className="status-pill enter" style={{ animationDelay: '60ms' }}>
              <span className="status-dot" aria-hidden="true" />
              {profile.availabilityText}
            </p>
          )}

          <p className="hero-kicker enter" style={{ animationDelay: '120ms' }}>
            <Txt value={profile.name} className="hero-name" />
            <span className="hero-sep" aria-hidden="true">
              /
            </span>
            <Txt value={profile.title} />
          </p>

          <h1 id="hero-title" className="hero-title">
            <Headline text={profile.headline} />
          </h1>

          <div className="enter" style={{ animationDelay: '620ms' }}>
            <TechTyper />
          </div>

          <div className="enter" style={{ animationDelay: '700ms' }}>
            <Txt as="p" value={profile.heroStatement} className="hero-statement" />
          </div>

          <div className="hero-ctas enter" style={{ animationDelay: '820ms' }}>
            <a href="#projects" className="btn btn-primary magnetic">
              <span>View My Projects</span>
              <ArrowUpRight />
            </a>
            <ResumeButton />
          </div>

          <div className="enter" style={{ animationDelay: '940ms' }}>
            <Socials />
          </div>

          <div className="enter" style={{ animationDelay: '1060ms' }}>
            <HeroStats />
          </div>
        </div>

        <figure className="portrait enter-portrait">
          <OrbitBadges />
          <div className="portrait-frame glass">
            {hasPhoto ? (
              <img
                src={profile.photo}
                alt={isReal(profile.name) ? `Portrait of ${profile.name}` : 'Profile portrait'}
                width={480}
                height={600}
                fetchPriority="high"
              />
            ) : (
              <div className="portrait-placeholder" role="img" aria-label="Profile photo placeholder">
                <Monogram className="portrait-monogram" />
                <span className="portrait-note">Profile photo placeholder</span>
              </div>
            )}
            <span className="corner corner-tl" aria-hidden="true" />
            <span className="corner corner-tr" aria-hidden="true" />
            <span className="corner corner-bl" aria-hidden="true" />
            <span className="corner corner-br" aria-hidden="true" />
          </div>
          <figcaption className="portrait-caption" aria-hidden="true">
            <span className="mono">Portfolio</span>
            <span className="portrait-line" />
            <span className="mono">{new Date().getFullYear()}</span>
          </figcaption>
        </figure>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About section">
        <span className="scroll-cue-line" aria-hidden="true" />
        <span className="mono">Scroll</span>
      </a>
    </section>
  );
}
