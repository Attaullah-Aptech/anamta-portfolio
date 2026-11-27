import { profile } from '../data/profile';
import { isReal } from './content';

/**
 * Generates and downloads the ATS-friendly PDF.
 * The PDF renderer is code-split and only fetched on first click.
 */
export async function downloadResumePdf(): Promise<void> {
  const { renderResumeBlob } = await import('../resume/ResumePdf');
  const blob = await renderResumeBlob();
  const base = isReal(profile.name) ? profile.name.trim().replace(/\s+/g, '_') : 'Resume';
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${base}_Resume.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
