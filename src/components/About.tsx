import { profile } from '../data/profile';
import { SectionHeader } from './SectionHeader';
import { Txt } from './Txt';

const BLOCKS = [
  { key: 'background', label: 'Background' },
  { key: 'interests', label: 'Technical Interests' },
  { key: 'philosophy', label: 'Philosophy' },
  { key: 'goals', label: 'Career Goals' },
] as const;

export function About() {
  const { about, facts } = profile;
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader
          id="about-title"
          index="01"
          eyebrow="About"
          title="Solving real problems,"
          accent="one line at a time."
        />

        <div className="about-grid">
          <div className="about-lead reveal">
            <span className="quote-mark" aria-hidden="true">
              &ldquo;
            </span>
            <Txt as="p" value={about.intro} className="about-intro" />
            {facts.length > 0 && (
              <dl className="facts glass">
                {facts.map((f) => (
                  <div key={f.label} className="fact">
                    <dt>{f.label}</dt>
                    <Txt as="dd" value={f.value} />
                  </div>
                ))}
              </dl>
            )}
          </div>

          <dl className="about-blocks">
            {BLOCKS.map(({ key, label }, i) => (
              <div key={key} className="about-block glass fx-card no-tilt reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <dt>
                  <span className="mono">0{i + 1}</span>
                  {label}
                </dt>
                <Txt as="dd" value={about[key]} />
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
