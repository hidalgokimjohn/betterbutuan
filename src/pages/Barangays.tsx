import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { butuanBarangays, cityProfile } from '../data/butuan';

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

      <section className="border-b border-ed-rule bg-ed-paper-2 py-10 md:py-14">
        <Container>
          <Breadcrumbs
            className="mb-6"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Barangays', href: '/barangays' },
            ]}
          />
          <p className="eyebrow text-ed-navy">
            PSGC Subdivision · {cityProfile.barangayCount} Barangays
          </p>
          <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-ink">
            All 86 Barangays of Butuan City
          </h1>
          <p className="mt-4 max-w-[760px] text-lg leading-relaxed text-ed-ink-2 max-md:text-base">
            Butuan City is politically subdivided into{' '}
            <strong>{cityProfile.barangayCount} barangays</strong> spanning{' '}
            {cityProfile.landAreaSqKm}: {cityProfile.poblacionCount} Poblacion
            (Barangays 1–27) and {cityProfile.nonPoblacionCount} non-poblacion
            urban and rural barangays.
          </p>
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

        <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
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
              </tr>
            </thead>
            <tbody>
              {filtered.map((brgy, idx) => (
                <tr
                  key={`${brgy.name}-${brgy.poblacionNo ?? 'rural'}`}
                  className="border-b border-ed-rule transition-colors hover:bg-ed-paper-2/60"
                >
                  <td className="px-4 py-2.5 font-mono text-xs text-ed-ink-4">
                    {String(idx + 1).padStart(2, '0')}
                  </td>
                  <td className="px-4 py-2.5 font-display text-sm font-bold text-ed-ink">
                    {brgy.name}
                  </td>
                  <td className="px-4 py-2.5">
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
                  <td className="px-4 py-2.5 font-mono text-xs text-ed-ink-3">
                    {brgy.poblacionNo ? `Barangay ${brgy.poblacionNo}` : '—'}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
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
