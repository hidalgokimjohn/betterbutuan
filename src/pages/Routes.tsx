import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Building2,
  Bus,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  MapPin,
  Navigation,
  Plane,
  Repeat,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import Butuan3DRouteMap from '../components/routes/Butuan3DRouteMap';
import {
  planCommute,
  popularCommuterTrips,
  pujRoutes,
  routeStops,
  stopById,
  type RouteStop,
} from '../data/pujRoutes';
import { handleRowClick, handleRowKeyDown } from '../lib/tableRow';

const FIRST_TIMER_GUIDES = [
  {
    id: 'airport',
    icon: Plane,
    tag: 'Airport',
    title: 'Bancasi Airport → City Proper',
    tip: 'Flag down R1 or R2 on the highway for Robinsons, SM, Gaisano, or City Hall.',
    actionLabel: 'Plot Trip',
    from: 'bancasi-airport',
    to: 'city-hall',
  },
  {
    id: 'cityhall',
    icon: Building2,
    tag: 'City Hall',
    title: 'Going to City Hall, BIR, or Doongan',
    tip: 'Catch R2, R4, R5, or R7 along J.P. Rosales Ave, then say “City Hall, lugar lang!”',
    actionLabel: 'Plot Trip',
    from: 'robinsons',
    to: 'city-hall',
  },
  {
    id: 'campus',
    icon: GraduationCap,
    tag: 'Schools',
    title: 'CSU Ampayon, FSUU, SJIT & ANHS',
    tip: 'Ride R3, R4, R5, or R14 for CSU Ampayon; R1, R2, R4, or R5 for downtown schools.',
    actionLabel: 'Plot Trip',
    from: 'robinsons',
    to: 'csu',
  },
  {
    id: 'hospital',
    icon: HeartPulse,
    tag: 'Hospitals',
    title: 'BMC, Butuan Doctors’ & MJ Santos',
    tip: 'BMC: R3/R4/R5/R14 · Butuan Doctors’: R1/R2/R3/R14 · MJ Santos: R1/R4/R5/R7.',
    actionLabel: 'Plot Trip',
    from: 'sm-butuan',
    to: 'bmc',
  },
  {
    id: 'malls',
    icon: ShoppingBag,
    tag: 'Malls & Market',
    title: 'SM, Robinsons, Gaisano & Langihan',
    tip: 'Gaisano connects 6 routes (easiest transfer hub). Langihan Market: R2, R4, or R5.',
    actionLabel: 'Plot Trip',
    from: 'city-hall',
    to: 'langihan-market',
  },
  {
    id: 'bus',
    icon: Bus,
    tag: 'Terminals',
    title: 'Langihan & Robinsons Bus Terminals',
    tip: 'Langihan Terminal: R2/R4/R5 · Robinsons Terminal: R1/R2/R3/R14.',
    actionLabel: 'Plot Trip',
    from: 'langihan-terminal',
    to: 'sm-butuan',
  },
];

export default function Routes() {
  const [fromId, setFromId] = useState<string>('');
  const [toId, setToId] = useState<string>('');
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null);
  const [selectedStop, setSelectedStop] = useState<RouteStop | null>(null);
  const [refTab, setRefTab] = useState<'first-timer' | 'all-routes'>('first-timer');

  const tripPlan = useMemo(() => {
    if (!fromId || !toId) return null;
    return planCommute(fromId, toId);
  }, [fromId, toId]);

  const activeRouteIds = useMemo(() => {
    if (selectedRouteId) return [selectedRouteId];
    if (tripPlan) {
      if (tripPlan.direct.length > 0) {
        return tripPlan.direct.map(d => d.route.id);
      }
      if (tripPlan.transfers.length > 0) {
        return [
          tripPlan.transfers[0].firstRoute.id,
          tripPlan.transfers[0].secondRoute.id,
        ];
      }
    }
    return pujRoutes.map(r => r.id);
  }, [selectedRouteId, tripPlan]);

  const transferStopId = useMemo(() => {
    if (
      !selectedRouteId &&
      tripPlan &&
      tripPlan.direct.length === 0 &&
      tripPlan.transfers.length > 0
    ) {
      return tripPlan.transfers[0].transferStop.id;
    }
    return null;
  }, [selectedRouteId, tripPlan]);

  const sortedStops = useMemo(() => {
    const popular = routeStops.filter(s => s.popular);
    const others = routeStops
      .filter(s => !s.popular)
      .sort((a, b) => a.name.localeCompare(b.name));
    return { popular, others };
  }, []);

  const selectedStopRoutes = useMemo(() => {
    if (!selectedStop) return [];
    return pujRoutes.filter(r => r.stops.includes(selectedStop.id));
  }, [selectedStop]);

  const applyQuickTrip = (from: string, to: string, scrollToPlanner = false) => {
    setSelectedRouteId(null);
    setFromId(from);
    setToId(to);
    const dest = stopById.get(to);
    if (dest) setSelectedStop(dest);
    if (scrollToPlanner) {
      document
        .getElementById('commuter-planner')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const swapTrip = () => {
    setFromId(toId);
    setToId(fromId);
  };

  const clearTrip = () => {
    setFromId('');
    setToId('');
    setSelectedRouteId(null);
  };

  return (
    <>
      <SEO
        title="Lugar lang! — Butuan City Commuter Route Map"
        description="Lugar lang! — Interactive Butuan City multicab (PUJ) commuter guide & 2D/3D route map based on City Ordinance No. 7194-2024 (LPTRP, October 2026 update)."
      />

      {/* Compact Band Navy Commuter Header */}
      <section className="relative overflow-hidden bg-ed-navy-2 py-5 text-white md:py-7">
        <img
          src={`${import.meta.env.BASE_URL}images/tourism/magsaysay-bridge.jpg`}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center opacity-30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08286e]/95 via-[#0a44bd]/85 to-[#0a44bd]/50"
        />
        <img
          src={`${import.meta.env.BASE_URL}images/logos/butuan-city-seal-lg.png`}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-[6%] hidden h-[170px] w-[170px] -translate-y-1/2 select-none object-contain opacity-[0.20] md:block lg:right-[11%] lg:h-[200px] lg:w-[200px] xl:right-[13%]"
        />
        <Container className="relative z-10">
          <Breadcrumbs
            className="mb-3 text-white/80 [&_a]:text-white/85 [&_span]:text-white"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Lugar lang!', href: '/routes' },
            ]}
          />
          <div className="max-w-[720px]">
            <p className="eyebrow text-[11px] text-white/75">
              Butuan Commuter Guide · Ordinance No. 7194-2024 (Oct 2026)
            </p>
            <h1 className="mt-1.5 font-display text-[clamp(26px,3.6vw,38px)] font-bold italic leading-[1.06] tracking-[-0.02em] text-white">
              Lugar lang!
            </h1>
            <p className="mt-1.5 text-sm text-white/85">
              First time in Butuan? Pick your start and destination to see which
              multicab (<strong>R1–R7 &amp; R14</strong>) to ride.
            </p>
          </div>
        </Container>
      </section>

      {/* Commuter Trip Planner + Interactive Map Immediately Visible */}
      <Section id="commuter-planner" className="py-5 md:py-7">
        {/* Compact Trip Planner Bar */}
        <div className="border border-ed-rule-strong bg-ed-paper-2 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="eyebrow flex items-center gap-1.5 text-[11px] text-ed-navy">
              <Navigation className="h-3.5 w-3.5" />
              Where are you going?
            </span>
            {(fromId || toId || selectedRouteId) && (
              <button
                type="button"
                onClick={clearTrip}
                className="inline-flex items-center gap-1 text-xs font-semibold text-ed-navy underline"
              >
                <X className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-end">
            <div>
              <label
                htmlFor="trip-from"
                className="font-mono text-[10px] uppercase tracking-wider text-ed-ink-4"
              >
                From
              </label>
              <select
                id="trip-from"
                value={fromId}
                onChange={e => {
                  setSelectedRouteId(null);
                  setFromId(e.target.value);
                }}
                className="mt-1 w-full border border-ed-rule-strong bg-white px-3 py-2 text-sm font-medium text-ed-ink focus:border-ed-navy focus:outline-none"
              >
                <option value="">Choose starting place…</option>
                <optgroup label="Major Places">
                  {sortedStops.popular.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Other Stops">
                  {sortedStops.others.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            <button
              type="button"
              onClick={swapTrip}
              aria-label="Swap origin and destination"
              title="Swap origin and destination"
              className="inline-flex h-9 items-center justify-center border border-ed-rule-strong bg-white px-2.5 text-ed-ink hover:border-ed-navy hover:text-ed-navy"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </button>

            <div>
              <label
                htmlFor="trip-to"
                className="font-mono text-[10px] uppercase tracking-wider text-ed-ink-4"
              >
                To
              </label>
              <select
                id="trip-to"
                value={toId}
                onChange={e => {
                  setSelectedRouteId(null);
                  setToId(e.target.value);
                }}
                className="mt-1 w-full border border-ed-rule-strong bg-white px-3 py-2 text-sm font-medium text-ed-ink focus:border-ed-navy focus:outline-none"
              >
                <option value="">Choose destination…</option>
                <optgroup label="Major Places">
                  {sortedStops.popular.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Other Stops">
                  {sortedStops.others.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>
          </div>

          {/* Popular Commuter Quick-Trips */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-ed-ink-4">
              <Sparkles className="h-3 w-3 text-ed-navy" />
              Try:
            </span>
            {popularCommuterTrips.map(t => (
              <button
                key={t.label}
                type="button"
                onClick={() => applyQuickTrip(t.from, t.to)}
                className={`border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                  fromId === t.from && toId === t.to
                    ? 'border-ed-navy bg-ed-navy text-white'
                    : 'border-ed-rule-strong bg-white text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Live Trip Result Table */}
          {tripPlan && (
            <div className="mt-4 border-t border-ed-rule pt-3">
              {tripPlan.direct.length > 0 ? (
                <div className="space-y-2">
                  <p className="text-xs font-bold text-ed-ink">
                    1-ride trip from{' '}
                    <span className="text-ed-navy">{tripPlan.from.shortName}</span>{' '}
                    to{' '}
                    <span className="text-ed-navy">{tripPlan.to.shortName}</span>:
                  </p>
                  <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-white">
                    <table className="w-full min-w-[560px] border-collapse text-left">
                      <thead>
                        <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                          <th className="w-20 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink">
                            Route
                          </th>
                          <th className="px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink">
                            Stops Along the Way
                          </th>
                          <th className="w-44 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink">
                            Drop-off Cue
                          </th>
                          <th className="w-24 px-3 py-2 text-right font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink">
                            Map
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {tripPlan.direct.map(opt => {
                          const isFocused = selectedRouteId === opt.route.id;
                          return (
                            <tr
                              key={opt.route.id}
                              role="button"
                              tabIndex={0}
                              onClick={e =>
                                handleRowClick(e, () =>
                                  setSelectedRouteId(
                                    isFocused ? null : opt.route.id
                                  )
                                )
                              }
                              onKeyDown={e =>
                                handleRowKeyDown(e, () =>
                                  setSelectedRouteId(
                                    isFocused ? null : opt.route.id
                                  )
                                )
                              }
                              className="cursor-pointer border-b border-ed-rule transition-colors hover:bg-ed-paper-2/80"
                            >
                              <td className="px-3 py-2 align-top">
                                <span
                                  className="inline-block px-2 py-0.5 font-mono text-xs font-extrabold text-white"
                                  style={{ backgroundColor: opt.route.color }}
                                >
                                  {opt.route.code}
                                </span>
                              </td>
                              <td data-stack-label="Stops" className="px-3 py-2 align-top text-xs text-ed-ink-2">
                                {opt.stopSegment.map(s => s.shortName).join(' → ')}
                              </td>
                              <td data-label="Drop-off" className="px-3 py-2 align-top text-xs italic text-ed-ink-3">
                                “Lugar lang, {tripPlan.to.shortName}!”
                              </td>
                              <td data-cell="action" className="px-3 py-2 align-top text-right">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSelectedRouteId(
                                      isFocused ? null : opt.route.id
                                    )
                                  }
                                  className={`border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                                    isFocused
                                      ? 'border-ed-navy bg-ed-navy text-white'
                                      : 'border-ed-navy bg-white text-ed-navy hover:bg-ed-navy hover:text-white'
                                  }`}
                                >
                                  {isFocused ? 'Shown ✓' : 'Focus'}
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : tripPlan.transfers.length > 0 ? (
                <div className="space-y-2">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-ed-ink">
                    <Repeat className="h-3.5 w-3.5 text-ed-navy" />
                    2-ride transfer options:
                  </p>
                  <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-white">
                    <table className="w-full min-w-[560px] border-collapse text-left">
                      <thead>
                        <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                          <th className="w-20 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink">
                            1st
                          </th>
                          <th className="w-36 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink">
                            Transfer At
                          </th>
                          <th className="w-20 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink">
                            2nd
                          </th>
                          <th className="px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink">
                            Steps
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {tripPlan.transfers.map((tr, i) => (
                          <tr
                            key={i}
                            role="button"
                            tabIndex={0}
                            onClick={e =>
                              handleRowClick(e, () => {
                                setSelectedRouteId(null);
                                setSelectedStop(tr.transferStop);
                              })
                            }
                            onKeyDown={e =>
                              handleRowKeyDown(e, () => {
                                setSelectedRouteId(null);
                                setSelectedStop(tr.transferStop);
                              })
                            }
                            className="cursor-pointer border-b border-ed-rule transition-colors hover:bg-ed-paper-2/80"
                          >
                            <td data-label="1st Ride" className="px-3 py-2">
                              <span
                                className="inline-block px-2 py-0.5 font-mono text-xs font-extrabold text-white"
                                style={{ backgroundColor: tr.firstRoute.color }}
                              >
                                {tr.firstRoute.code}
                              </span>
                            </td>
                            <td data-label="Transfer At" className="px-3 py-2">
                              <span className="inline-block bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900">
                                {tr.transferStop.shortName}
                              </span>
                            </td>
                            <td data-label="2nd Ride" className="px-3 py-2">
                              <span
                                className="inline-block px-2 py-0.5 font-mono text-xs font-extrabold text-white"
                                style={{ backgroundColor: tr.secondRoute.color }}
                              >
                                {tr.secondRoute.code}
                              </span>
                            </td>
                            <td data-stack-label="Steps" className="px-3 py-2 text-xs text-ed-ink-2">
                              Ride <strong>{tr.firstRoute.code}</strong> → get
                              off at <strong>{tr.transferStop.shortName}</strong>{' '}
                              → switch to <strong>{tr.secondRoute.code}</strong>.
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-ed-ink-2">
                  No direct PUJ route found. Transfer via{' '}
                  <strong>Gaisano</strong> or <strong>City Hall</strong>, or
                  take a motorela/tricycle.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Route Filter Pills */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedRouteId(null)}
            className={`border px-2.5 py-1 font-mono text-xs font-bold transition-colors ${
              selectedRouteId === null
                ? 'border-ed-navy bg-ed-navy text-white'
                : 'border-ed-rule-strong bg-ed-paper text-ed-ink-2 hover:border-ed-navy'
            }`}
          >
            All 8
          </button>
          {pujRoutes.map(r => {
            const active = selectedRouteId === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedRouteId(active ? null : r.id)}
                className="inline-flex items-center gap-1 border px-2.5 py-1 font-mono text-xs font-bold transition-all"
                style={{
                  borderColor: r.color,
                  backgroundColor: active ? r.color : '#FFFFFF',
                  color: active ? '#FFFFFF' : r.color,
                }}
              >
                <Bus className="h-3 w-3" />
                {r.code}
              </button>
            );
          })}
        </div>

        {/* Interactive 2D/3D Map + Compact Sidebar */}
        <div className="mt-3.5 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
          <Butuan3DRouteMap
            activeRouteIds={activeRouteIds}
            selectedStopId={selectedStop?.id ?? null}
            fromStopId={fromId || null}
            toStopId={toId || null}
            transferStopId={transferStopId}
            onSelectStop={stop => setSelectedStop(stop)}
          />

          <aside className="space-y-3">
            {selectedStop ? (
              <div className="border-t-4 border-r border-b border-l border-ed-rule border-t-ed-navy bg-ed-paper p-4">
                <div className="flex items-start justify-between gap-2">
                  <span className="eyebrow text-[10px] text-ed-navy">
                    Selected Place
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedStop(null)}
                    aria-label="Close stop panel"
                    className="text-ed-ink-4 hover:text-ed-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <h2 className="mt-1 font-display text-lg font-bold text-ed-ink">
                  {selectedStop.name}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-ed-ink-2">
                  {selectedStop.description}
                </p>

                <div className="mt-3 border-t border-ed-rule pt-2.5">
                  <p className="font-mono text-[10px] uppercase text-ed-ink-4">
                    Routes Passing ({selectedStopRoutes.length})
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {selectedStopRoutes.map(r => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setSelectedRouteId(r.id)}
                        className="px-2 py-0.5 font-mono text-[11px] font-bold text-white"
                        style={{ backgroundColor: r.color }}
                      >
                        {r.code}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-ed-rule pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRouteId(null);
                      setFromId(selectedStop.id);
                    }}
                    className="border border-ed-navy bg-ed-paper px-2.5 py-1.5 text-xs font-semibold text-ed-navy hover:bg-ed-navy hover:text-white"
                  >
                    Start Here
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRouteId(null);
                      setToId(selectedStop.id);
                    }}
                    className="border border-ed-navy bg-ed-navy px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-ed-navy-ink"
                  >
                    Go Here
                  </button>
                </div>
              </div>
            ) : (
              <div className="border-t-4 border-r border-b border-l border-ed-rule border-t-ed-navy bg-ed-paper p-4">
                <span className="eyebrow flex items-center gap-1.5 text-[10px] text-ed-navy">
                  <MapPin className="h-3.5 w-3.5" />
                  Quick Commuter Tips
                </span>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-ed-ink-2">
                  <li>
                    <strong>Windshield code:</strong> Check{' '}
                    <strong className="font-mono text-ed-ink">R1–R14</strong>{' '}
                    before boarding.
                  </li>
                  <li>
                    <strong>Getting off:</strong> Say{' '}
                    <em>“Lugar lang, kuya!”</em> near your stop.
                  </li>
                  <li>
                    <strong>Best hubs:</strong> <strong>Gaisano</strong>,{' '}
                    <strong>City Hall</strong> &amp; <strong>Ampayon</strong>.
                  </li>
                </ul>
              </div>
            )}

            {/* Quick Major Hubs */}
            <div className="border border-ed-rule bg-ed-paper p-4">
              <span className="font-mono text-[10px] uppercase tracking-wider text-ed-ink-4">
                Major Stops
              </span>
              <div className="mt-2 flex flex-wrap gap-1">
                {sortedStops.popular.map(stop => (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => setSelectedStop(stop)}
                    className={`border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                      selectedStop?.id === stop.id
                        ? 'border-ed-navy bg-ed-navy text-white'
                        : 'border-ed-rule bg-ed-paper-2 text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                    }`}
                  >
                    {stop.shortName}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {/* Tabbed Reference Tables: First-Timer Trips vs All 8 Routes */}
      <Section tone="tint">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-ed-rule pb-3">
          <div className="inline-flex border border-ed-rule-strong bg-ed-paper p-0.5">
            <button
              type="button"
              onClick={() => setRefTab('first-timer')}
              className={`px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                refTab === 'first-timer'
                  ? 'bg-ed-navy text-white'
                  : 'text-ed-ink-2 hover:text-ed-navy'
              }`}
            >
              First Time in Butuan? (6 Common Trips)
            </button>
            <button
              type="button"
              onClick={() => setRefTab('all-routes')}
              className={`px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                refTab === 'all-routes'
                  ? 'bg-ed-navy text-white'
                  : 'text-ed-ink-2 hover:text-ed-navy'
              }`}
            >
              All 8 Official Routes (LPTRP)
            </button>
          </div>
          <span className="font-mono text-[11px] text-ed-ink-4">
            Ordinance No. 7194-2024 · Oct 2026
          </span>
        </div>

        {refTab === 'first-timer' ? (
          <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                  <th className="w-[30%] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Common Trip
                  </th>
                  <th className="px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Quick Tip
                  </th>
                  <th className="w-28 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Map
                  </th>
                </tr>
              </thead>
              <tbody>
                {FIRST_TIMER_GUIDES.map(item => {
                  const Icon = item.icon;
                  const active = fromId === item.from && toId === item.to;
                  return (
                    <tr
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      onClick={e =>
                        handleRowClick(e, () =>
                          applyQuickTrip(item.from, item.to, true)
                        )
                      }
                      onKeyDown={e =>
                        handleRowKeyDown(e, () =>
                          applyQuickTrip(item.from, item.to, true)
                        )
                      }
                      className={`cursor-pointer border-b border-ed-rule transition-colors ${
                        active ? 'bg-ed-navy-tint/50' : 'hover:bg-ed-paper-2/80'
                      }`}
                    >
                      <td className="px-4 py-2.5 align-top">
                        <div className="flex items-center gap-2">
                          <Icon className="h-3.5 w-3.5 shrink-0 text-ed-navy" />
                          <span className="font-display text-sm font-bold text-ed-ink">
                            {item.title}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-2.5 align-top text-xs text-ed-ink-2">
                        {item.tip}
                      </td>
                      <td data-cell="action" className="px-4 py-2.5 align-top text-right">
                        <button
                          type="button"
                          onClick={() => applyQuickTrip(item.from, item.to, true)}
                          className={`inline-flex items-center gap-1 whitespace-nowrap border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                            active
                              ? 'border-ed-navy bg-ed-navy text-white'
                              : 'border-ed-navy bg-ed-paper text-ed-navy hover:bg-ed-navy hover:text-white'
                          }`}
                        >
                          {item.actionLabel}
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                  <th className="w-20 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Code
                  </th>
                  <th className="w-[24%] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Route
                  </th>
                  <th className="px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Corridor
                  </th>
                  <th className="w-20 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Stops
                  </th>
                  <th className="w-28 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Map
                  </th>
                </tr>
              </thead>
              <tbody>
                {pujRoutes.map(route => {
                  const active = selectedRouteId === route.id;
                  const toggleRoute = () => {
                    setSelectedRouteId(active ? null : route.id);
                    document
                      .getElementById('commuter-planner')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  };
                  return (
                    <tr
                      key={route.id}
                      role="button"
                      tabIndex={0}
                      onClick={e => handleRowClick(e, toggleRoute)}
                      onKeyDown={e => handleRowKeyDown(e, toggleRoute)}
                      className={`cursor-pointer border-b border-ed-rule transition-colors ${
                        active ? 'bg-ed-navy-tint/50' : 'hover:bg-ed-paper-2/80'
                      }`}
                    >
                      <td className="px-4 py-2.5 align-top">
                        <span
                          className="inline-block px-2 py-0.5 font-mono text-xs font-extrabold text-white"
                          style={{ backgroundColor: route.color }}
                        >
                          {route.code}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 align-top font-display text-sm font-bold text-ed-ink">
                        {route.name}
                      </td>
                      <td data-stack-label="Corridor" className="px-4 py-2.5 align-top text-xs text-ed-ink-2">
                        {route.corridorSummary}
                      </td>
                      <td data-label="Stops" className="px-4 py-2.5 align-top text-right font-mono text-xs text-ed-ink-3">
                        {route.stops.length}
                      </td>
                      <td data-cell="action" className="px-4 py-2.5 align-top text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedRouteId(active ? null : route.id);
                            document
                              .getElementById('commuter-planner')
                              ?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className={`inline-flex items-center gap-1 whitespace-nowrap border px-2 py-1 font-mono text-[11px] font-semibold transition-colors ${
                            active
                              ? 'border-ed-navy bg-ed-navy text-white'
                              : 'border-ed-navy bg-ed-paper text-ed-navy hover:bg-ed-navy hover:text-white'
                          }`}
                        >
                          {active ? 'Shown ✓' : 'Show →'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <p className="mt-4 font-mono text-[11px] text-ed-ink-4">
          Source: City Ordinance No. 7194-2024 (LPTRP Oct 2026) · Adapted from{' '}
          <a
            href="https://the-river-news.live"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-ed-navy underline"
          >
            The River – Agusan Press
            <ExternalLink className="h-3 w-3" />
          </a>
          . Schematic not to scale.
        </p>
      </Section>
    </>
  );
}
