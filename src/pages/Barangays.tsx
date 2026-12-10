import { useEffect, useMemo, useState } from 'react';
import { ArrowUpDown, MapPin, Search } from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import ButuanBarangayMap from '../components/barangays/ButuanBarangayMap';
import { cityProfile } from '../data/butuan';
import { handleRowClick, handleRowKeyDown } from '../lib/tableRow';
import type {
  BarangayGeoCollection,
  BarangayStat,
  BarangayStatsDataset,
  ChoroplethMetric,
} from '../types/barangayStats';

type FilterType = 'All' | 'Poblacion (Urban)' | 'Non-Poblacion';
type SortKey = 'name' | 'pop2024' | 'voters2025' | 'growth';

function formatCandidateShort(raw: string): string {
  return raw
    .replace(/\s*\([^)]+\)\s*$/, '')
    .split(',')
    .map(part =>
      part
        .trim()
        .toLowerCase()
        .replace(/\b\w/g, c => c.toUpperCase())
    )
    .join(', ');
}

function getPartyTag(raw: string): string {
  const m = raw.match(/\(([^)]+)\)\s*$/);
  return m ? m[1] : '';
}

export default function Barangays() {
  const [geo, setGeo] = useState<BarangayGeoCollection | null>(null);
  const [dataset, setDataset] = useState<BarangayStatsDataset | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedSlug, setSelectedSlug] = useState<string | null>('libertad');
  const [flyRequest, setFlyRequest] = useState<{
    slug: string;
    nonce: number;
  } | null>(null);
  const [metric, setMetric] = useState<ChoroplethMetric>('pop2024');
  const [bottomTab, setBottomTab] = useState<'barangays' | 'election2025'>(
    'barangays'
  );
  const [filter, setFilter] = useState<FilterType>('All');
  const [sortBy, setSortBy] = useState<SortKey>('pop2024');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const base = import.meta.env.BASE_URL;
    Promise.all([
      fetch(`${base}data/butuan-barangays-geo.json`).then(r => {
        if (!r.ok) throw new Error('Unable to load barangay boundaries.');
        return r.json() as Promise<BarangayGeoCollection>;
      }),
      fetch(`${base}data/butuan-barangays-stats.json`).then(r => {
        if (!r.ok) throw new Error('Unable to load barangay statistics.');
        return r.json() as Promise<BarangayStatsDataset>;
      }),
    ])
      .then(([g, s]) => {
        setGeo(g);
        setDataset(s);
      })
      .catch(err =>
        setError(err instanceof Error ? err.message : 'Failed to load data.')
      )
      .finally(() => setLoading(false));
  }, []);

  const statsBySlug = useMemo(() => {
    const map = new Map<string, BarangayStat>();
    if (!dataset) return map;
    for (const b of dataset.barangays) {
      map.set(b.slug, b);
    }
    return map;
  }, [dataset]);

  const filtered = useMemo(() => {
    if (!dataset) return [];
    const q = query.trim().toLowerCase();
    const list = dataset.barangays.filter(b => {
      const matchesType = filter === 'All' || b.classification === filter;
      const matchesQuery =
        !q ||
        b.name.toLowerCase().includes(q) ||
        (b.poblacionNo && `barangay ${b.poblacionNo}`.includes(q)) ||
        b.votingCenters.some(vc => vc.toLowerCase().includes(q));
      return matchesType && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'pop2024') return b.pop2024 - a.pop2024;
      if (sortBy === 'voters2025')
        return b.registeredVoters2025 - a.registeredVoters2025;
      if (sortBy === 'growth')
        return b.growth2020to2024Pct - a.growth2020to2024Pct;
      return a.name.localeCompare(b.name);
    });
  }, [dataset, filter, query, sortBy]);

  const mayorTotalCity = useMemo(() => {
    if (!dataset) return 0;
    return dataset.cityElection2025.mayor.reduce((a, b) => a + b.votes, 0);
  }, [dataset]);

  const focusBarangayOnMap = (slug: string) => {
    setSelectedSlug(slug);
    setFlyRequest({ slug, nonce: Date.now() });
    document
      .getElementById('barangay-map-section')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <SEO
        title="86 Barangays Map, PSA Population & May 2025 Election Data"
        description={`Interactive barangay boundary map of ${cityProfile.name} with official PSA 2024 population (385,530), COMELEC 2025 registered voters (220,694), and May 12, 2025 election results across all 86 barangays.`}
      />

      {/* Compact Banner */}
      <section className="border-b border-ed-rule bg-ed-paper-2 py-5 md:py-7">
        <Container>
          <Breadcrumbs
            className="mb-3"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Barangays & Map', href: '/barangays' },
            ]}
          />
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow text-[11px] text-ed-navy">
                PSA 2024 POPCEN · COMELEC May 2025 NLE · 86 Barangays
              </p>
              <h1 className="mt-1.5 font-display text-[clamp(24px,3.2vw,34px)] font-bold leading-[1.08] tracking-[-0.02em] text-ed-ink">
                Butuan City Barangays &amp; Election Map
              </h1>
            </div>

            <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div className="border border-ed-rule bg-ed-paper px-3 py-1.5">
                <dt className="font-mono text-[10px] uppercase text-ed-ink-4">
                  PSA 2024 Pop
                </dt>
                <dd className="font-display text-base font-bold text-ed-ink">
                  {(dataset?.meta.pop2024Total ?? 385530).toLocaleString()}
                </dd>
              </div>
              <div className="border border-ed-rule bg-ed-paper px-3 py-1.5">
                <dt className="font-mono text-[10px] uppercase text-ed-ink-4">
                  2025 Voters
                </dt>
                <dd className="font-display text-base font-bold text-ed-navy">
                  {(
                    dataset?.meta.registeredVoters2025 ?? 220694
                  ).toLocaleString()}
                </dd>
              </div>
              <div className="border border-ed-rule bg-ed-paper px-3 py-1.5">
                <dt className="font-mono text-[10px] uppercase text-ed-ink-4">
                  2025 Turnout
                </dt>
                <dd className="font-display text-base font-bold text-ed-ink">
                  {dataset?.meta.officialTurnoutPct2025 ?? 81.9}%
                </dd>
              </div>
              <div className="border border-ed-rule bg-ed-paper px-3 py-1.5">
                <dt className="font-mono text-[10px] uppercase text-ed-ink-4">
                  Precincts
                </dt>
                <dd className="font-display text-base font-bold text-ed-ink">
                  {dataset?.meta.clusteredPrecincts2025 ?? 273}
                </dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      {/* Interactive Map + Inspector */}
      <Section id="barangay-map-section" className="py-5 md:py-7">
        {loading && (
          <div className="border border-ed-rule bg-ed-paper-2 p-8 text-center text-sm text-ed-ink-2">
            Loading 86 Butuan City barangay boundaries, PSA census &amp; COMELEC
            2025 election data…
          </div>
        )}

        {error && (
          <div className="border border-ed-red bg-ed-paper p-6 text-sm text-ed-red-ink">
            {error}
          </div>
        )}

        {!loading && !error && geo && dataset && (
          <ButuanBarangayMap
            geo={geo}
            statsBySlug={statsBySlug}
            allBarangays={dataset.barangays}
            selectedSlug={selectedSlug}
            flyRequest={flyRequest}
            onSelect={setSelectedSlug}
            metric={metric}
            onMetricChange={setMetric}
          />
        )}
      </Section>

      {/* Tabbed Directory & City-Wide May 2025 Results */}
      {!loading && !error && dataset && (
        <Section tone="tint" className="py-6 md:py-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-ed-rule pb-3">
            <div className="inline-flex border border-ed-rule-strong bg-ed-paper p-0.5">
              <button
                type="button"
                onClick={() => setBottomTab('barangays')}
                className={`px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  bottomTab === 'barangays'
                    ? 'bg-ed-navy text-white'
                    : 'text-ed-ink-2 hover:text-ed-navy'
                }`}
              >
                All 86 Barangays ({dataset.barangays.length})
              </button>
              <button
                type="button"
                onClick={() => setBottomTab('election2025')}
                className={`px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  bottomTab === 'election2025'
                    ? 'bg-ed-navy text-white'
                    : 'text-ed-ink-2 hover:text-ed-navy'
                }`}
              >
                May 2025 City-Wide Results
              </button>
            </div>
            <span className="font-mono text-[11px] text-ed-ink-4">
              Click any barangay row to inspect it on the map above
            </span>
          </div>

          {bottomTab === 'barangays' ? (
            <>
              <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      ['All', `All (${dataset.meta.barangayCount})`],
                      [
                        'Poblacion (Urban)',
                        `Poblacion 1–27 (${dataset.meta.poblacionCount})`,
                      ],
                      [
                        'Non-Poblacion',
                        `Non-Poblacion (${dataset.meta.nonPoblacionCount})`,
                      ],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setFilter(value)}
                      className={`border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                        filter === value
                          ? 'border-ed-navy bg-ed-navy text-white'
                          : 'border-ed-rule-strong bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 border border-ed-rule-strong bg-ed-paper px-2.5 py-1.5 text-xs text-ed-ink-2">
                    <ArrowUpDown className="h-3.5 w-3.5 text-ed-navy" />
                    <span className="sr-only">Sort barangays</span>
                    <select
                      value={sortBy}
                      onChange={e => setSortBy(e.target.value as SortKey)}
                      className="bg-transparent font-mono text-xs font-semibold text-ed-ink focus:outline-none"
                    >
                      <option value="pop2024">Sort: PSA 2024 Pop</option>
                      <option value="voters2025">Sort: 2025 Voters</option>
                      <option value="growth">Sort: Pop Growth</option>
                      <option value="name">Sort: A–Z</option>
                    </select>
                  </label>

                  <div className="relative w-full sm:w-64">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ed-ink-4" />
                    <input
                      type="search"
                      value={query}
                      onChange={e => setQuery(e.target.value)}
                      placeholder="Search barangay or school…"
                      aria-label="Search barangays"
                      className="w-full border border-ed-rule-strong bg-ed-paper py-1.5 pr-3 pl-9 text-sm text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
                <table className="w-full min-w-[740px] border-collapse text-left">
                  <thead>
                    <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                      <th className="px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                        Barangay
                      </th>
                      <th className="w-32 px-3 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                        PSA 2024 Pop
                      </th>
                      <th className="w-24 px-3 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                        ’20–’24
                      </th>
                      <th className="w-32 px-3 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                        2025 Voters
                      </th>
                      <th className="w-48 px-3 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                        May 2025 Mayor Leader
                      </th>
                      <th className="w-24 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                        Inspect
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(brgy => {
                      const isSelected = selectedSlug === brgy.slug;
                      const isFortun = /FORTUN/i.test(brgy.mayorWinner);
                      const winShare = isFortun
                        ? brgy.fortunSharePct
                        : brgy.plazaSharePct;

                      return (
                        <tr
                          key={brgy.slug}
                          role="button"
                          tabIndex={0}
                          onClick={e =>
                            handleRowClick(e, () =>
                              focusBarangayOnMap(brgy.slug)
                            )
                          }
                          onKeyDown={e =>
                            handleRowKeyDown(e, () =>
                              focusBarangayOnMap(brgy.slug)
                            )
                          }
                          className={`cursor-pointer border-b border-ed-rule transition-colors ${
                            isSelected
                              ? 'bg-ed-navy-tint/60'
                              : 'hover:bg-ed-paper-2/80'
                          }`}
                        >
                          <td className="px-4 py-2.5">
                            <span className="font-display text-sm font-bold text-ed-ink">
                              {brgy.name}
                            </span>
                            <span className="ml-2 font-mono text-[10px] text-ed-ink-4">
                              {brgy.poblacionNo
                                ? `Brgy. ${brgy.poblacionNo}`
                                : `${brgy.areaKm2.toFixed(1)} km²`}
                            </span>
                          </td>
                          <td
                            data-label="PSA 2024 Pop"
                            className="px-3 py-2.5 text-right font-mono text-xs font-bold text-ed-ink"
                          >
                            {brgy.pop2024.toLocaleString()}
                          </td>
                          <td
                            data-label="2020–2024"
                            className={`px-3 py-2.5 text-right font-mono text-xs font-semibold ${
                              brgy.growth2020to2024Pct >= 0
                                ? 'text-emerald-700'
                                : 'text-orange-700'
                            }`}
                          >
                            {brgy.growth2020to2024Pct >= 0 ? '+' : ''}
                            {brgy.growth2020to2024Pct}%
                          </td>
                          <td
                            data-label="2025 Voters"
                            className="px-3 py-2.5 text-right font-mono text-xs font-semibold text-ed-navy"
                          >
                            {brgy.registeredVoters2025.toLocaleString()}
                          </td>
                          <td
                            data-label="May '25 Mayor"
                            className="px-3 py-2.5 text-xs"
                          >
                            <span
                              className={`inline-block border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                                isFortun
                                  ? 'border-ed-navy/30 bg-ed-navy-tint text-ed-navy'
                                  : 'border-amber-400/50 bg-amber-50 text-amber-900'
                              }`}
                            >
                              {isFortun ? 'Fortun' : 'Plaza'} {winShare}%
                            </span>
                          </td>
                          <td
                            data-cell="action"
                            className="px-4 py-2.5 text-right"
                          >
                            <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-ed-navy">
                              <MapPin className="h-3 w-3" />
                              {isSelected ? 'Selected' : 'Map'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                    {filtered.length === 0 && (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-4 py-8 text-center text-sm text-ed-ink-2"
                        >
                          No barangays match &ldquo;{query}&rdquo;.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="space-y-6">
              {/* Executive & Congressional Races */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <div>
                  <h3 className="mb-2 font-display text-lg font-bold text-ed-ink">
                    City Mayor (May 12, 2025)
                  </h3>
                  <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                          <th className="px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                            Candidate
                          </th>
                          <th className="w-24 px-3 py-2 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                            Votes
                          </th>
                          <th className="w-20 px-4 py-2 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                            Share
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {dataset.cityElection2025.mayor.map((c, i) => {
                          const pct =
                            mayorTotalCity > 0
                              ? (c.votes / mayorTotalCity) * 100
                              : 0;
                          return (
                            <tr key={c.name} className="border-b border-ed-rule">
                              <td className="px-4 py-2.5 text-sm font-semibold text-ed-ink">
                                {formatCandidateShort(c.name)}{' '}
                                <span className="font-mono text-[10px] font-normal text-ed-ink-4">
                                  ({getPartyTag(c.name)})
                                </span>
                                {i === 0 && (
                                  <span className="ml-2 bg-ed-navy px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                    ELECTED
                                  </span>
                                )}
                              </td>
                              <td
                                data-label="Votes"
                                className="px-3 py-2.5 text-right font-mono text-xs font-bold text-ed-ink"
                              >
                                {c.votes.toLocaleString()}
                              </td>
                              <td
                                data-label="Share"
                                className="px-4 py-2.5 text-right font-mono text-xs text-ed-ink-2"
                              >
                                {pct.toFixed(1)}%
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 font-display text-lg font-bold text-ed-ink">
                    Vice Mayor &amp; House Representative
                  </h3>
                  <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                          <th className="w-32 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                            Position
                          </th>
                          <th className="px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                            Elected Official
                          </th>
                          <th className="w-28 px-4 py-2 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                            Votes
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {dataset.cityElection2025.viceMayor.map(c => (
                          <tr key={c.name} className="border-b border-ed-rule">
                            <td className="px-4 py-2.5 font-mono text-xs font-semibold text-ed-navy">
                              Vice Mayor
                            </td>
                            <td className="px-3 py-2.5 text-sm font-semibold text-ed-ink">
                              {formatCandidateShort(c.name)}{' '}
                              <span className="font-mono text-[10px] font-normal text-ed-ink-4">
                                ({getPartyTag(c.name)})
                              </span>
                            </td>
                            <td
                              data-label="Votes"
                              className="px-4 py-2.5 text-right font-mono text-xs font-bold text-ed-ink"
                            >
                              {c.votes.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                        {dataset.cityElection2025.representative.map(c => (
                          <tr key={c.name} className="border-b border-ed-rule">
                            <td className="px-4 py-2.5 font-mono text-xs font-semibold text-ed-navy">
                              Representative
                            </td>
                            <td className="px-3 py-2.5 text-sm font-semibold text-ed-ink">
                              {formatCandidateShort(c.name)}{' '}
                              <span className="font-mono text-[10px] font-normal text-ed-ink-4">
                                ({getPartyTag(c.name)})
                              </span>
                            </td>
                            <td
                              data-label="Votes"
                              className="px-4 py-2.5 text-right font-mono text-xs font-bold text-ed-ink"
                            >
                              {c.votes.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Top 12 City Councilors */}
              <div>
                <h3 className="mb-2 font-display text-lg font-bold text-ed-ink">
                  17th Sangguniang Panlungsod — Top 12 Elected Councilors
                </h3>
                <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                        <th className="w-16 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                          Rank
                        </th>
                        <th className="px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                          Councilor
                        </th>
                        <th className="w-28 px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                          Party
                        </th>
                        <th className="w-32 px-4 py-2 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                          Total Votes
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {dataset.cityElection2025.councilorsTop12.map((c, idx) => (
                        <tr key={c.name} className="border-b border-ed-rule">
                          <td
                            data-cell="hide-mobile"
                            className="px-4 py-2 font-mono text-xs text-ed-ink-4"
                          >
                            #{idx + 1}
                          </td>
                          <td className="px-3 py-2 text-sm font-semibold text-ed-ink">
                            <span className="mr-1.5 font-mono text-xs text-ed-ink-4 md:hidden">
                              #{idx + 1}
                            </span>
                            {formatCandidateShort(c.name)}
                          </td>
                          <td
                            data-label="Party"
                            className="px-3 py-2 font-mono text-xs text-ed-navy"
                          >
                            {getPartyTag(c.name)}
                          </td>
                          <td
                            data-label="Votes"
                            className="px-4 py-2 text-right font-mono text-xs font-bold text-ed-ink"
                          >
                            {c.votes.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Sources Footer */}
          <p className="mt-5 font-mono text-[11px] leading-relaxed text-ed-ink-4">
            <strong>Official Data Sources:</strong> {dataset.meta.sources.boundaries} ·{' '}
            {dataset.meta.sources.population} · {dataset.meta.sources.voters} ·{' '}
            {dataset.meta.sources.electionResults}.
          </p>
        </Section>
      )}
    </>
  );
}
