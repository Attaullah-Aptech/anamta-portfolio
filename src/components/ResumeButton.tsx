import { useState } from 'react';
import { downloadResumePdf } from '../lib/resumePdf';
import { cx } from '../lib/content';
import { Download, Spinner } from './Icons';

/** Generates the PDF on demand, with a loading state and graceful fallback. */
export function ResumeButton({ className, label = 'Download My Resume' }: { className?: string; label?: string }) {
  const [state, setState] = useState<'idle' | 'busy' | 'error'>('idle');

  const onClick = async () => {
    setState('busy');
    try {
      await downloadResumePdf();
      setState('idle');
    } catch (err) {
      console.warn('PDF generation failed, opening printable resume instead.', err);
      setState('error');
      window.location.href = `${import.meta.env.BASE_URL}resume/`;
    }
  };

  return (
    <button
      type="button"
      className={cx('btn btn-ghost', className)}
      onClick={onClick}
      disabled={state === 'busy'}
      aria-busy={state === 'busy'}
    >
      {state === 'busy' ? <Spinner /> : <Download />}
      <span>{state === 'busy' ? 'Preparing PDF…' : label}</span>
    </button>
  );
}
