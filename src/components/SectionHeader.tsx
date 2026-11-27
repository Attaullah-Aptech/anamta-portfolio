interface Props {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
  lead?: string;
  id: string;
}

export function SectionHeader({ index, eyebrow, title, accent, lead, id }: Props) {
  return (
    <header className="section-head reveal">
      <p className="eyebrow">
        <span className="eyebrow-index">{index}</span>
        <span className="eyebrow-rule" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="section-title">
        {title} {accent && <em>{accent}</em>}
      </h2>
      {lead && <p className="section-lead">{lead}</p>}
    </header>
  );
}
