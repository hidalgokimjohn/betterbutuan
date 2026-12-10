import { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { butuanBarangays, cityProfile } from '../data/butuan';
import {
  handleRowClick,
  handleRowKeyDown,
  openExternal,
} from '../lib/tableRow';

type FilterType = 'All' | 'Poblacion (Urban)' | 'Non-Poblacion';

export default function Barangays() {
  const [filter, setFilter] = useState<FilterType>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return butuanBarangays.filter(b => {
      const matchesType = filter === 'All' || b.classification === filter;
      const matchesQuery =
        !q ||
        b.name.toLowerCase().includes(q) ||
        (b.poblacionNo && `barangay ${b.poblacionNo}`.includes(q));
      return matchesType && matchesQuery;
    });
  }, [filter, query]);

  return (
    <>
      <SEO
        title="86 Barangays of Butuan City"
        description={`Complete searchable directory of all ${cityProfile.barangayCount} barangays of ${cityProfile.name} (${cityProfile.poblacionCount} Poblacion and ${cityProfile.nonPoblacionCount} Non-Poblacion barangays).`}
      />

      <section className="border-b border-ed-rule bg-ed-paper-2 py-5 md:py-7">
        <Container>
          <Breadcrumbs
            className="mb-3"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Barangays', href: '/barangays' },
            ]}
          />
          <p className="eyebrow text-[11px] text-ed-navy">
            {cityProfile.barangayCount} Barangays · {cityProfile.poblacionCount}{' '}
            Poblacion · {cityProfile.nonPoblacionCount} Non-Poblacion
          </p>
          <h1 className="mt-1.5 font-display text-[clamp(24px,3.2vw,34px)] font-bold leading-[1.08] tracking-[-0.02em] text-ed-ink">
            All 86 Barangays of Butuan City
          </h1>
        </Container>
      </section>

      <Section>
        <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['All', `All (${butuanBarangays.length})`],
                ['Poblacion (Urban)', `Poblacion 1–27 (${cityProfile.poblacionCount})`],
                ['Non-Poblacion', `Non-Poblacion (${cityProfile.nonPoblacionCount})`],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                className={`border px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                  filter === value
                    ? 'border-ed-navy bg-ed-navy text-white'
                    : 'border-ed-rule-strong bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ed-ink-4" />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search barangay name or no.…"
              aria-label="Search barangays"
              className="w-full border border-ed-rule-strong bg-ed-paper py-2 pr-4 pl-10 text-sm text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:outline-none"
            />
          </div>
        </div>

        <p className="mb-3 font-mono text-xs text-ed-ink-4">
          Showing {filtered.length} of {butuanBarangays.length} barangays
        </p>

        <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[540px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                <th className="w-16 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  #
                </th>
                <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Barangay Name
                </th>
                <th className="w-48 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Classification
                </th>
                <th className="w-40 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Poblacion No.
                </th>
                <th className="w-24 px-4 py-3 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Map
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((brgy, idx) => {
                const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `Barangay ${brgy.name}, Butuan City, Agusan del Norte`
                )}`;
                return (
                <tr
                  key={`${brgy.name}-${brgy.poblacionNo ?? 'rural'}`}
                  role="link"
                  tabIndex={0}
                  onClick={e => handleRowClick(e, () => openExternal(mapUrl))}
                  onKeyDown={e =>
                    handleRowKeyDown(e, () => openExternal(mapUrl))
                  }
                  className="cursor-pointer border-b border-ed-rule transition-colors hover:bg-ed-paper-2/80"
                >
                  <td data-cell="hide-mobile" className="px-4 py-2.5 font-mono text-xs text-ed-ink-4">
                    {String(idx + 1).padStart(2, '0')}
                  </td>
                  <td className="px-4 py-2.5 font-display text-sm font-bold text-ed-ink">
                    {brgy.name}
                  </td>
                  <td data-label="Classification" className="px-4 py-2.5">
                    <span
                      className={`inline-block border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                        brgy.poblacionNo
                          ? 'border-ed-navy/30 bg-ed-navy-tint text-ed-navy'
                          : 'border-ed-rule bg-ed-paper-2 text-ed-ink-2'
                      }`}
                    >
                      {brgy.classification}
                    </span>
                  </td>
                  <td data-label="Poblacion No." className="px-4 py-2.5 font-mono text-xs text-ed-ink-3">
                    {brgy.poblacionNo ? `Barangay ${brgy.poblacionNo}` : '—'}
                  </td>
                  <td data-cell="action" className="px-4 py-2.5 text-right">
                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-xs font-semibold text-ed-navy no-underline hover:underline"
                    >
                      Map
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </td>
                </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-sm text-ed-ink-2"
                  >
                    No barangays match &ldquo;{query}&rdquo;.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
