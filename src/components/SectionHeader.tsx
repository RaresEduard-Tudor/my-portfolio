interface SectionHeaderProps {
  index: string;
  title: string;
  meta: string;
}

export default function SectionHeader({
  index,
  title,
  meta,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t-[1.5px] border-[var(--rule-strong)] pt-3 pb-10">
      <h2 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--ink)]">
        <span className="text-[var(--signal)]">{index}</span>
        <span aria-hidden="true" className="mx-2 text-[var(--ink-3)]">
          —
        </span>
        {title}
      </h2>
      <p className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--ink-3)]">
        {meta}
      </p>
    </div>
  );
}
