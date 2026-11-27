import { useEffect, useMemo, useRef, useState } from 'react';
import { profile } from '../data/profile';
import type { Project, ProjectCategory } from '../data/types';
import { useReveal } from '../hooks/useReveal';
import { categoryLabels, isPlaceholder, isUrl } from '../lib/content';
import { ArrowUpRight, Close, ExternalLink, Github } from './Icons';
import { SectionHeader } from './SectionHeader';
import { Txt } from './Txt';

const FILTERS: (ProjectCategory | 'all')[] = ['all', 'web', 'react', 'php', 'aspnet', 'frontend', 'backend'];

/** Resolves a /public path or absolute URL; returns '' for anything else. */
const asset = (src?: string) => {
  const s = src?.trim();
  if (!s) return '';
  if (s.startsWith('/')) return `${import.meta.env.BASE_URL}${s.slice(1)}`;
  return /^https?:/i.test(s) ? s : '';
};

/** Looping muted video, real screenshot, or an animated browser-mockup placeholder. */
function Thumb({ project, index }: { project: Project; index: number }) {
  const video = asset(project.video);
  const img = asset(project.image);
  if (video) {
    return (
      <video
        className="thumb-img"
        src={video}
        poster={img || undefined}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={`Preview video of ${project.name}`}
      />
    );
  }
  if (img) {
    return (
      <img
        className="thumb-img"
        src={img}
        alt={`Screenshot of ${project.name}`}
        loading="lazy"
        decoding="async"
        width={800}
        height={500}
      />
    );
  }
  return (
    <div className="thumb-ph" aria-hidden="true">
      <div className="mock glass">
        <div className="mock-bar">
          <span className="mock-dots"><i /><i /><i /></span>
          <span className="mock-url mono">{project.id}.dev</span>
        </div>
        <div className="mock-page">
          <span className="mock-hero" />
          <span className="mock-line" />
          <span className="mock-line mock-line--short" />
          <span className="mock-cards"><i /><i /><i /></span>
        </div>
      </div>
      <span className="thumb-num">{String(index + 1).padStart(2, '0')}</span>
      <span className="thumb-label mono">Screenshot placeholder</span>
    </div>
  );
}

function ProjectLinks({ project, compact = false }: { project: Project; compact?: boolean }) {
  const gh = isUrl(project.github);
  const live = isUrl(project.live);
  return (
    <div className="project-links">
      {gh ? (
        <a className={compact ? 'icon-btn' : 'btn btn-small btn-outline'} href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} source code on GitHub`}>
          <Github size={16} />
          {!compact && <span>Source Code</span>}
        </a>
      ) : (
        !compact && <span className="link-pending">GitHub link pending</span>
      )}
      {live && (
        <a className={compact ? 'icon-btn' : 'btn btn-small btn-primary'} href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} live demo`}>
          <ExternalLink size={16} />
          {!compact && <span>Live Demo</span>}
        </a>
      )}
    </div>
  );
}

function ProjectModal({ project, index, onClose }: { project: Project | null; index: number; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (project && !dlg.open) {
      dlg.showModal();
      document.body.classList.add('no-scroll');
    }
    if (!project && dlg.open) dlg.close();
  }, [project]);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    const handleClose = () => {
      document.body.classList.remove('no-scroll');
      onClose();
    };
    dlg.addEventListener('close', handleClose);
    return () => dlg.removeEventListener('close', handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      className="modal glass"
      aria-labelledby="modal-title"
      onClick={(e) => e.target === ref.current && ref.current?.close()}
    >
      {project && (
        <div className="modal-body">
          <button type="button" className="icon-btn modal-close" onClick={() => ref.current?.close()} aria-label="Close project details">
            <Close />
          </button>
          <div className="modal-media">
            <Thumb project={project} index={index} />
          </div>
          <div className="modal-content">
            <p className="eyebrow">
              <span className="eyebrow-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="eyebrow-rule" aria-hidden="true" />
              {project.categories.map((c) => categoryLabels[c]).join(' · ')}
              {project.year && <> · <Txt value={project.year} /></>}
            </p>
            <h3 id="modal-title" className="modal-title">
              <Txt value={project.name} />
            </h3>
            <Txt as="p" value={project.description} className="modal-desc" />

            <div className="modal-cols">
              <div>
                <h4 className="mini-head">Key Features</h4>
                <ul className="feature-list">
                  {project.features.map((f, i) => (
                    <li key={i}>
                      <Txt value={f} />
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mini-head">My Contribution</h4>
                <Txt as="p" value={project.contribution} />
                <h4 className="mini-head">Built With</h4>
                <ul className="tags">
                  {project.tech.map((t, i) => (
                    <li key={i} className="tag">
                      <Txt value={t} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <ProjectLinks project={project} />
          </div>
        </div>
      )}
    </dialog>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | 'all'>('all');
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const { projects } = profile;

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: projects.length };
    for (const p of projects) for (const cat of p.categories) c[cat] = (c[cat] ?? 0) + 1;
    return c;
  }, [projects]);

  const visible = projects
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => filter === 'all' || p.categories.includes(filter));

  useReveal([filter]);

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeader
          id="projects-title"
          index="03"
          eyebrow="Selected Work"
          title="Projects with"
          accent="purpose."
          lead="A selection of things I have designed and built. Open any project for the full story: the problem, the features and my role."
        />

        <div className="filters reveal" role="group" aria-label="Filter projects by category">
          {FILTERS.filter((f) => f === 'all' || counts[f]).map((f) => (
            <button
              key={f}
              type="button"
              className="filter"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {categoryLabels[f]}
              <span className="filter-count">{counts[f] ?? 0}</span>
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        </p>

        {visible.length === 0 ? (
          <p className="empty-state">No projects in this category yet.</p>
        ) : (
          <ul className="projects-grid">
            {visible.map(({ p, i }, n) => (
              <li key={p.id} className="project-card glass fx-card reveal" style={{ transitionDelay: `${n * 70}ms` }}>
                <button type="button" className="project-media" data-cursor="view" onClick={() => setOpenIdx(i)} aria-label={`View details: ${isPlaceholder(p.name) ? `project ${i + 1}` : p.name}`}>
                  <Thumb project={p} index={i} />
                  <span className="project-media-cta" aria-hidden="true">
                    View details <ArrowUpRight size={16} />
                  </span>
                </button>
                <div className="project-body">
                  <p className="project-meta mono">
                    {p.categories.map((c) => categoryLabels[c]).join(' · ')}
                  </p>
                  <h3 className="project-title">
                    <Txt value={p.name} />
                  </h3>
                  <Txt as="p" value={p.summary} className="project-summary" />
                  <ul className="tags">
                    {p.tech.slice(0, 5).map((t, k) => (
                      <li key={k} className="tag">
                        <Txt value={t} />
                      </li>
                    ))}
                  </ul>
                  <div className="project-foot">
                    <button type="button" className="text-link" onClick={() => setOpenIdx(i)}>
                      Case details <ArrowUpRight size={15} />
                    </button>
                    <ProjectLinks project={p} compact />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <ProjectModal
        project={openIdx === null ? null : projects[openIdx]}
        index={openIdx ?? 0}
        onClose={() => setOpenIdx(null)}
      />
    </section>
  );
}
