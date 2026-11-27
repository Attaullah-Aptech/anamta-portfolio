import type { ReactNode } from 'react';
import { profile } from '../data/profile';
import type { Credential, TimelineEntry } from '../data/types';
import { isReal, isUrl } from '../lib/content';
import { ArrowUpRight, Award, BookOpen, Briefcase, GraduationCap, Sparkle } from './Icons';
import { SectionHeader } from './SectionHeader';
import { Txt } from './Txt';

interface Group {
  key: string;
  title: string;
  Icon: typeof Briefcase;
  items: ReactNode[];
}

function EntryItem({ e }: { e: TimelineEntry }) {
  return (
    <>
      <p className="tl-date mono">
        {e.start && (
          <>
            <Txt value={e.start} /> —{' '}
          </>
        )}
        <Txt value={e.end} />
      </p>
      <h4 className="tl-title">
        <Txt value={e.title} />
      </h4>
      <p className="tl-org">
        <Txt value={e.org} />
        {isReal(e.location) && <span className="tl-loc"> · {e.location}</span>}
      </p>
      {e.bullets && e.bullets.length > 0 && (
        <ul className="tl-bullets">
          {e.bullets.map((b, i) => (
            <li key={i}>
              <Txt value={b} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function CredentialItem({ c }: { c: Credential }) {
  return (
    <>
      <p className="tl-date mono">
        <Txt value={c.date} />
      </p>
      <h4 className="tl-title">
        <Txt value={c.name} />
      </h4>
      <p className="tl-org">
        <Txt value={c.issuer} />
      </p>
      {isUrl(c.url) && (
        <a className="text-link" href={c.url} target="_blank" rel="noopener noreferrer">
          View credential <ArrowUpRight size={14} />
        </a>
      )}
    </>
  );
}

export function Journey() {
  const p = profile;
  const hasWork = p.experience.length + p.internships.length > 0;

  const groups: Group[] = [
    { key: 'exp', title: 'Professional Experience', Icon: Briefcase, items: p.experience.map((e, i) => <EntryItem key={i} e={e} />) },
    { key: 'int', title: 'Internship Experience', Icon: Briefcase, items: p.internships.map((e, i) => <EntryItem key={i} e={e} />) },
    { key: 'edu', title: 'Education', Icon: GraduationCap, items: p.education.map((e, i) => <EntryItem key={i} e={e} />) },
    { key: 'cert', title: 'Certifications', Icon: Award, items: p.certifications.map((c, i) => <CredentialItem key={i} c={c} />) },
    { key: 'course', title: 'Courses & Training', Icon: BookOpen, items: p.courses.map((c, i) => <CredentialItem key={i} c={c} />) },
    {
      key: 'ach',
      title: 'Achievements',
      Icon: Sparkle,
      items: p.achievements.map((a, i) => (
        <p key={i} className="tl-title tl-title--plain">
          <Txt value={a} />
        </p>
      )),
    },
  ].filter((g) => g.items.length > 0);

  return (
    <section id="journey" className="section section--alt" aria-labelledby="journey-title">
      <div className="container">
        <SectionHeader
          id="journey-title"
          index="04"
          eyebrow="Journey"
          title="Experience &"
          accent="education."
          lead={
            hasWork
              ? 'Where I have worked, studied and continued to learn.'
              : 'My practical experience so far comes through the projects above. Here is my education and continued learning.'
          }
        />

        <div className="timeline">
          {groups.map(({ key, title, Icon, items }) => (
            <section key={key} className="tl-group" aria-label={title}>
              <h3 className="tl-group-title reveal">
                <span className="tl-group-icon glass">
                  <Icon size={18} />
                </span>
                {title}
              </h3>
              <ol className="tl-list">
                {items.map((item, i) => (
                  <li key={i} className="tl-item reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                    <span className="tl-node" aria-hidden="true" />
                    <div className="tl-card glass fx-card no-tilt">{item}</div>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
