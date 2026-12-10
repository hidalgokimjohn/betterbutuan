import { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import {
  cityProfile,
  ordinancesList,
  type OrdinanceRecord,
} from '../data/butuan';
import {
  handleRowClick,
  handleRowKeyDown,
  openExternal,
} from '../lib/tableRow';

const CATEGORIES: Array<'All' | OrdinanceRecord['category']> = [
  'All',
  'Appropriations',
  'Social Protection',
  'Codified Local Law',
];

export default function Ordinances() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ordinancesList.filter(ord => {
      const matchesCat =
        selectedCategory === 'All' || ord.category === selectedCategory;
      const matchesQuery =
        !q ||
        ord.title.toLowerCase().includes(q) ||
        ord.number.toLowerCase().includes(q) ||
        ord.summary.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <>
      <SEO
        title="Ordinances & Resolutions"
        description={`City ordinances, codified local laws, and 17th Sangguniang Panlungsod legislative records for ${cityProfile.name}.`}
      />

      <section className="border-b border-ed-rule bg-ed-paper-2 py-5 md:py-7">
        <Container>
          <Breadcrumbs
            className="mb-3"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Ordinances & Resolutions', href: '/ordinances' },
            ]}
          />
          <p className="eyebrow text-[11px] text-ed-navy">{cityProfile.spNumber}</p>
          <h1 className="mt-1.5 font-display text-[clamp(24px,3.2vw,34px)] font-bold leading-[1.08] tracking-[-0.02em] text-ed-ink">
            City Ordinances &amp; Local Codes
          </h1>
        </Container>
      </section>

      <Section>
        <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map(category => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  selectedCategory === category
                    ? 'border-ed-navy bg-ed-navy text-white'
                    : 'border-ed-rule-strong bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ed-ink-4" />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search ordinances or codes…"
              aria-label="Search ordinances"
              className="w-full border border-ed-rule-strong bg-ed-paper py-2 pr-4 pl-10 text-sm text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:outline-none"
            />
          </div>
        </div>

        <p className="mb-3 font-mono text-xs text-ed-ink-4">
          Showing {filtered.length} of {ordinancesList.length} records
        </p>

        <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                <th className="w-40 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Reference / Year
                </th>
                <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Ordinance / Local Code &amp; Summary
                </th>
                <th className="w-40 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Category
                </th>
                <th className="w-32 px-4 py-3 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Archive
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(ord => (
                <tr
                  key={ord.title}
                  role="link"
                  tabIndex={0}
                  onClick={e => handleRowClick(e, () => openExternal(ord.url))}
                  onKeyDown={e =>
                    handleRowKeyDown(e, () => openExternal(ord.url))
                  }
                  className="cursor-pointer border-b border-ed-rule transition-colors hover:bg-ed-paper-2/80"
                >
                  <td className="px-4 py-3.5 align-top font-mono text-xs">
                    <div className="font-semibold text-ed-ink">{ord.number}</div>
                    <div className="mt-0.5 text-[11px] text-ed-ink-4">
                      {ord.year} · {ord.term}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <p className="font-display text-base font-bold leading-snug text-ed-ink">
                      {ord.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ed-ink-2">
                      {ord.summary}
                    </p>
                  </td>
                  <td data-label="Category" className="px-4 py-3.5 align-top">
                    <span className="inline-block border border-ed-rule bg-ed-paper-2 px-2 py-0.5 font-mono text-[11px] font-semibold text-ed-navy">
                      {ord.category}
                    </span>
                  </td>
                  <td data-cell="action" className="px-4 py-3.5 align-top text-right">
                    <a
                      href={ord.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-xs font-semibold text-ed-navy no-underline hover:underline"
                    >
                      SP Portal
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-8 text-center text-sm text-ed-ink-2"
                  >
                    No ordinances match &ldquo;{query}&rdquo;.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-8 border border-ed-rule bg-ed-paper-2 p-6">
          <h3 className="font-display text-lg font-bold text-ed-ink">
            Looking for a specific ordinance number or resolution?
          </h3>
          <p className="mt-2 max-w-[700px] text-sm leading-relaxed text-ed-ink-2">
            Browse the full searchable database of 16th and 17th Sangguniang
            Panlungsod ordinances, resolutions, and committee hearing updates
            directly on{' '}
            <a
              href={cityProfile.spWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ed-navy underline"
            >
              sp.butuan.gov.ph
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
