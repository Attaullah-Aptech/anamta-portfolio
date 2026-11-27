import { useState } from 'react';
import { ArrowLeft, Download, Printer, Spinner } from '../components/Icons';
import { Txt } from '../components/Txt';
import { downloadResumePdf } from '../lib/resumePdf';
import { buildResume, type ResumeEntry } from './model';

function Entry({ e }: { e: ResumeEntry }) {
  return (
    <article className="cv-entry">
      <div className="cv-entry-head">
        <h3>
          <Txt value={e.heading} />
        </h3>
        {e.date && <span className="cv-date">{e.date}</span>}
      </div>
      {e.sub && <p className="cv-sub">{e.sub}</p>}
      {e.bullets.length > 0 && (
        <ul>
          {e.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

/** Print-friendly, ATS-friendly HTML resume. "Print" produces a text-based PDF too. */
export function ResumePage() {
  const r = buildResume();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const download = async () => {
    setBusy(true);
    setError('');
    try {
      await downloadResumePdf();
    } catch (err) {
      console.error(err);
      setError('PDF generation failed in this browser. Use Print → "Save as PDF" instead; it produces the same selectable-text resume.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="cv-toolbar no-print" role="toolbar" aria-label="Resume actions">
        <a className="cv-btn" href={import.meta.env.BASE_URL}>
          <ArrowLeft size={16} /> Portfolio
        </a>
        <div className="cv-toolbar-actions">
          <button type="button" className="cv-btn" onClick={() => window.print()}>
            <Printer size={16} /> Print
          </button>
          <button type="button" className="cv-btn cv-btn-primary" onClick={download} disabled={busy} aria-busy={busy}>
            {busy ? <Spinner /> : <Download size={16} />} {busy ? 'Preparing…' : 'Download PDF'}
          </button>
        </div>
      </div>
      {error && (
        <p className="cv-error no-print" role="alert">
          {error}
        </p>
      )}

      <main className="cv-sheet">
        <header className="cv-header">
          <h1>
            <Txt value={r.name} />
          </h1>
          <p className="cv-title">
            <Txt value={r.title} />
          </p>
          <ul className="cv-contacts">
            {r.contacts.map((c) => (
              <li key={c.label}>
                <span className="cv-contact-label">{c.label}: </span>
                {c.href ? <a href={c.href}>{c.text}</a> : <Txt value={c.text} />}
              </li>
            ))}
          </ul>
        </header>

        {r.sections.map((sec) => (
          <section key={sec.title} className="cv-section">
            <h2>{sec.title}</h2>
            {sec.kind === 'text' && <Txt as="p" value={sec.text ?? ''} />}
            {sec.kind === 'skills' && (
              <dl className="cv-skills">
                {sec.skills?.map((k) => (
                  <div key={k.category}>
                    <dt>{k.category}:</dt> <dd>{k.items}</dd>
                  </div>
                ))}
              </dl>
            )}
            {sec.kind === 'entries' && sec.entries?.map((e, i) => <Entry key={i} e={e} />)}
            {sec.kind === 'list' && (
              <ul>
                {sec.list?.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </main>
    </>
  );
}
