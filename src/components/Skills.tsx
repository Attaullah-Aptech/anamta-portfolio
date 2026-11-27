import { profile } from '../data/profile';
import type { Level, SkillGroup } from '../data/types';
import { Code, Database, Layout, Server, Wrench } from './Icons';
import { SectionHeader } from './SectionHeader';
import { Txt } from './Txt';

const ICONS: Record<SkillGroup['id'], typeof Code> = {
  frontend: Layout,
  backend: Server,
  languages: Code,
  database: Database,
  tools: Wrench,
};

const LEVELS: Level[] = ['Beginner', 'Intermediate', 'Advanced'];

/** Only rendered when a genuine proficiency level is provided in profile.ts. */
function LevelMeter({ level }: { level: Level }) {
  const n = LEVELS.indexOf(level) + 1;
  return (
    <span className="level" role="img" aria-label={`Proficiency: ${level}`} title={level}>
      {LEVELS.map((_, i) => (
        <span key={i} className={i < n ? 'level-on' : undefined} />
      ))}
    </span>
  );
}

export function Skills() {
  const groups = profile.skills.filter((g) => g.skills.length > 0);
  return (
    <section id="skills" className="section section--alt" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader
          id="skills-title"
          index="02"
          eyebrow="Expertise"
          title="Tools of"
          accent="the craft."
          lead="The languages, frameworks and tools I use to take an idea from database schema to finished interface."
        />

        <div className="skills-grid">
          {groups.map((group, i) => {
            const Icon = ICONS[group.id];
            return (
              <article key={group.id} className="skill-card glass fx-card reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <header className="skill-card-head">
                  <span className="skill-icon">
                    <Icon size={20} />
                  </span>
                  <h3>{group.title}</h3>
                  <span className="mono skill-count" aria-label={`${group.skills.length} skills`}>
                    {String(group.skills.length).padStart(2, '0')}
                  </span>
                </header>
                <ul className="skill-list">
                  {group.skills.map((s) => (
                    <li key={s.name} className="skill">
                      <Txt value={s.name} />
                      {s.level && <LevelMeter level={s.level} />}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
