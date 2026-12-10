import { cn } from '../../lib/utils';

interface SectionHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  label?: React.ReactNode;
  index?: string;
  className?: string;
}

/**
 * Compact broadsheet-style section header: crisp eyebrow + title with minimal vertical height.
 */
export default function SectionHeader({
  title,
  description,
  label,
  index,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('mb-4 border-b border-ed-rule pb-3', className)}>
      {(index || label) && (
        <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ed-navy">
          {index && <span>{index}</span>}
          {index && label && <span className="text-ed-ink-4">·</span>}
          {label && <span className="text-ed-ink-3">{label}</span>}
        </div>
      )}
      <h2 className="mt-1 font-display text-xl font-bold leading-snug tracking-[-0.015em] text-ed-ink md:text-2xl">
        {title}
      </h2>
      {description && (
        <p className="mt-1 max-w-[680px] text-sm leading-relaxed text-ed-ink-2">
          {description}
        </p>
      )}
    </div>
  );
}
