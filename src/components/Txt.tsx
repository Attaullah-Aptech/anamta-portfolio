import type { ElementType, ReactNode } from 'react';
import { cx, isPlaceholder } from '../lib/content';

interface TxtProps {
  value: string;
  as?: ElementType;
  className?: string;
  children?: ReactNode;
}

/**
 * Renders a content string. Placeholders ([like this]) get a dashed "draft"
 * treatment so they are impossible to mistake for real, published content.
 */
export function Txt({ value, as: Tag = 'span', className }: TxtProps) {
  const ph = isPlaceholder(value);
  return (
    <Tag
      className={cx(className, ph && 'ph')}
      title={ph ? 'Placeholder — replace in src/data/profile.ts' : undefined}
    >
      {ph ? value.slice(1, -1) : value}
    </Tag>
  );
}
