import { profile } from '../data/profile';
import { isReal } from '../lib/content';

/** Initials mark; falls back to a neutral deco diamond until initials are set. */
export function Monogram({ className = 'monogram' }: { className?: string }) {
  const initials = isReal(profile.initials) ? profile.initials : null;
  return (
    <span className={className} aria-hidden="true">
      {initials ?? <span className="monogram-diamond" />}
    </span>
  );
}
