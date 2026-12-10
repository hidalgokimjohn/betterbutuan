import { Link, useNavigate } from 'react-router';
import * as LucideIcons from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import { handleRowClick, handleRowKeyDown } from '../../lib/tableRow';

export interface CategoryGridItem {
  category: string;
  slug: string;
  description: string;
  icon: string;
}

const getIcon = (name: string) => {
  const IconComponent = LucideIcons[
    name as keyof typeof LucideIcons
  ] as React.ComponentType<{ className?: string }>;
  return IconComponent ? <IconComponent className="h-4 w-4 text-ed-navy" /> : null;
};

export default function CategoryGrid({
  categories,
  basePath,
}: {
  categories: CategoryGridItem[];
  basePath: string;
}) {
  const navigate = useNavigate();

  return (
    <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
            <th className="w-[30%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
              Topic
            </th>
            <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
              Description
            </th>
            <th className="w-24 px-4 py-3 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
              Open
            </th>
          </tr>
        </thead>
        <tbody>
          {categories.map(category => {
            const href = `${basePath}/${category.slug}`;
            return (
              <tr
                key={category.slug}
                role="link"
                tabIndex={0}
                onClick={e => handleRowClick(e, () => navigate(href))}
                onKeyDown={e => handleRowKeyDown(e, () => navigate(href))}
                className="cursor-pointer border-b border-ed-rule transition-colors hover:bg-ed-paper-2/80"
              >
              <td className="px-4 py-3.5 align-top">
                <Link
                  to={`${basePath}/${category.slug}`}
                  className="inline-flex items-center gap-2.5 font-display text-base font-bold text-ed-ink no-underline hover:text-ed-navy hover:underline"
                >
                  <span className="shrink-0">{getIcon(category.icon)}</span>
                  <span>{category.category}</span>
                </Link>
              </td>
              <td className="px-4 py-3.5 align-top text-sm leading-relaxed text-ed-ink-2">
                {category.description}
              </td>
              <td data-cell="action" className="px-4 py-3.5 align-top text-right">
                <Link
                  to={href}
                  className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-xs font-semibold text-ed-navy no-underline hover:underline"
                >
                  Open
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </td>
            </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
