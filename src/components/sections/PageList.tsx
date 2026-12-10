import { Link, useNavigate } from 'react-router';
import { ArrowRight } from 'lucide-react';
import type { Subcategory } from '../../data/yamlLoader';
import { handleRowClick, handleRowKeyDown } from '../../lib/tableRow';

interface PageListProps {
  pages: Subcategory[];
  layout?: 'list' | 'grid';
  /** Base path for links; pages render as static rows when omitted. */
  basePath?: string;
  /** Mono label shown as category column when provided. */
  eyebrow?: string;
}

export default function PageList({
  pages,
  basePath,
  eyebrow,
}: PageListProps) {
  const navigate = useNavigate();

  return (
    <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
      <table className="w-full min-w-[600px] border-collapse text-left">
        <thead>
          <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
            {eyebrow && (
              <th className="w-40 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                Category
              </th>
            )}
            <th className="w-[32%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
              Topic / Guide
            </th>
            <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
              Description
            </th>
            {basePath && (
              <th className="w-24 px-4 py-3 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                Open
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {pages.map((page, i) => {
            const href = basePath && page.slug ? `${basePath}/${page.slug}` : null;
            return (
              <tr
                key={page.slug ?? i}
                role={href ? 'link' : undefined}
                tabIndex={href ? 0 : undefined}
                onClick={href ? e => handleRowClick(e, () => navigate(href)) : undefined}
                onKeyDown={href ? e => handleRowKeyDown(e, () => navigate(href)) : undefined}
                className={`border-b border-ed-rule transition-colors hover:bg-ed-paper-2/80${
                  href ? ' cursor-pointer' : ''
                }`}
              >
              {eyebrow && (
                <td className="px-4 py-3.5 align-top font-mono text-[11px] font-semibold text-ed-navy">
                  {eyebrow}
                </td>
              )}
              <td className="px-4 py-3.5 align-top">
                {basePath && page.slug ? (
                  <Link
                    to={`${basePath}/${page.slug}`}
                    className="font-display text-base font-bold text-ed-ink no-underline hover:text-ed-navy hover:underline"
                  >
                    {page.name}
                  </Link>
                ) : (
                  <span className="font-display text-base font-bold text-ed-ink">
                    {page.name}
                  </span>
                )}
              </td>
              <td className="px-4 py-3.5 align-top text-sm leading-relaxed text-ed-ink-2">
                {page.description || '—'}
              </td>
              {basePath && (
                <td data-cell="action" className="px-4 py-3.5 align-top text-right">
                  {href ? (
                    <Link
                      to={href}
                      className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-xs font-semibold text-ed-navy no-underline hover:underline"
                    >
                      Open
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <span className="text-ed-ink-4">—</span>
                  )}
                </td>
              )}
            </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
