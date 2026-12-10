import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Bus,
  ExternalLink,
  MapPin,
  Navigation,
  Repeat,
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
  type RouteStop,
} from '../data/pujRoutes';

export default function Routes() {
  const [fromId, setFromId] = useState<string>('');
  const [toId, setToId] = useState<string>('');
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null);
  const [selectedStop, setSelectedStop] = useState<RouteStop | null>(null);

  const tripPlan = useMemo(() => {
    if (!fromId || !toId) return null;
    return planCommute(fromId, toId);
  }, [fromId, toId]);

  // Decide which route(s) light up on the 3D map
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
    if (!selectedRouteId && tripPlan && tripPlan.direct.length === 0 && tripPlan.transfers.length > 0) {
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

  const applyQuickTrip = (from: string, to: string) => {
    setSelectedRouteId(null);
    setFromId(from);
    setToId(to);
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
        title="3D Butuan City PUJ (Multicab) Route Map & Commuter Planner"
        description="Interactive 3D Butuan City PUJ (Multicab) commuter route map based on City Ordinance No. 7194-2024 (LPTRP, October 2026 update). Plan direct and transfer rides across R1–R7 and R14."
      />

      {/* Flat Band Navy Commuter Header */}
      <section className="relative overflow-hidden bg-ed-navy-2 py-10 text-white md:py-14">
        <img
          src={`${import.meta.env.BASE_URL}images/logos/butuan-city-seal-lg.png`}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-[6%] hidden h-[340px] w-[340px] -translate-y-1/2 select-none object-contain opacity-[0.13] brightness-0 invert md:block lg:right-[11%] lg:h-[400px] lg:w-[400px] xl:right-[13%]"
        />
        <Container className="relative z-10">
          <Breadcrumbs
            className="mb-5 text-white/80 [&_a]:text-white/85 [&_span]:text-white"
            items={[
              { label: 'Home', href: '/' },
              { label: 'PUJ Commuter Routes (3D)', href: '/routes' },
            ]}
          />
          <div className="max-w-[820px]">
            <p className="eyebrow text-white/80">
              City Ordinance No. 7194-2024 (LPTRP) · October 2026 Update
            </p>
            <h1 className="mt-3 font-display text-[clamp(30px,5vw,54px)] font-bold leading-[1.04] tracking-[-0.02em] text-white">
              Butuan City 3D PUJ Route Map
            </h1>
            <p className="mt-4 max-w-[720px] text-base leading-relaxed text-white/85 md:text-lg">
              Interactive 3D commuter map for all 8 Butuan City multicab (PUJ)
              routes—<strong>R1 through R7 &amp; R14</strong>. Pick where you’re
              coming from and where you’re going to see which multicab to ride
              or where to transfer.
            </p>
          </div>
        </Container>
      </section>

      {/* Commuter Trip Planner + 3D Map Workspace */}
      <Section className="py-8 md:py-10">
        {/* Trip Planner Controls */}
        <div className="border border-ed-rule-strong bg-ed-paper-2 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="eyebrow flex items-center gap-1.5 text-ed-navy">
              <Navigation className="h-3.5 w-3.5" />
              Commuter Trip Planner — Which Multicab Should I Ride?
            </span>
            {(fromId || toId || selectedRouteId) && (
              <button
                type="button"
                onClick={clearTrip}
                className="inline-flex items-center gap-1 text-xs font-semibold text-ed-navy underline"
              >
                <X className="h-3.5 w-3.5" />
                Show all 8 routes
              </button>
            )}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-end">
            <div>
              <label
                htmlFor="trip-from"
                className="eyebrow block text-[10px] text-ed-ink-4"
              >
                From (Origin)
              </label>
              <select
                id="trip-from"
                value={fromId}
                onChange={e => {
                  setSelectedRouteId(null);
                  setFromId(e.target.value);
                }}
                className="mt-1 w-full border border-ed-rule-strong bg-white px-3 py-2.5 text-sm font-medium text-ed-ink focus:border-ed-navy focus:outline-none"
              >
                <option value="">Select starting landmark or stop…</option>
                <optgroup label="Major Places in Butuan City">
                  {sortedStops.popular.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Other Stops & Barangays">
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
              className="inline-flex h-10 items-center justify-center border border-ed-rule-strong bg-white px-3 text-ed-ink hover:border-ed-navy hover:text-ed-navy"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </button>

            <div>
              <label
                htmlFor="trip-to"
                className="eyebrow block text-[10px] text-ed-ink-4"
              >
                To (Destination)
              </label>
              <select
                id="trip-to"
                value={toId}
                onChange={e => {
                  setSelectedRouteId(null);
                  setToId(e.target.value);
                }}
                className="mt-1 w-full border border-ed-rule-strong bg-white px-3 py-2.5 text-sm font-medium text-ed-ink focus:border-ed-navy focus:outline-none"
              >
                <option value="">Select destination landmark…</option>
                <optgroup label="Major Places in Butuan City">
                  {sortedStops.popular.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Other Stops & Barangays">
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
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-ed-ink-4">
              <Sparkles className="h-3 w-3 text-ed-navy" />
              Popular trips:
            </span>
            {popularCommuterTrips.map(t => (
              <button
                key={t.label}
                type="button"
                onClick={() => applyQuickTrip(t.from, t.to)}
                className={`border px-2.5 py-1 text-xs font-medium transition-colors ${
                  fromId === t.from && toId === t.to
                    ? 'border-ed-navy bg-ed-navy text-white'
                    : 'border-ed-rule-strong bg-white text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Live Trip Planner Result Banner */}
          {tripPlan && (
            <div className="mt-5 border-t border-ed-rule pt-4">
              {tripPlan.direct.length > 0 ? (
                <div className="space-y-3">
                  <p className="text-sm font-bold text-ed-ink">
                    Direct 1-Ride Multicab{tripPlan.direct.length > 1 ? 's' : ''}{' '}
                    from{' '}
                    <span className="text-ed-navy">{tripPlan.from.shortName}</span>{' '}
                    to{' '}
                    <span className="text-ed-navy">{tripPlan.to.shortName}</span>:
                  </p>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {tripPlan.direct.map(opt => (
                      <button
                        key={opt.route.id}
                        type="button"
                        onClick={() =>
                          setSelectedRouteId(
                            selectedRouteId === opt.route.id ? null : opt.route.id
                          )
                        }
                        className="flex flex-col border border-ed-rule-strong bg-white p-3.5 text-left transition-colors hover:border-ed-navy"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 font-display text-base font-bold text-ed-ink">
                            <span
                              className="px-2 py-0.5 font-mono text-xs font-extrabold text-white"
                              style={{ backgroundColor: opt.route.color }}
                            >
                              {opt.route.code}
                            </span>
                            {opt.route.name.replace(/^R\d+\s*·\s*/, '')}
                          </span>
                          <span className="font-mono text-[10px] font-semibold text-ed-sage">
                            1 RIDE
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-ed-ink-2">
                          {opt.stopSegment.map(s => s.shortName).join(' → ')}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : tripPlan.transfers.length > 0 ? (
                <div className="space-y-3">
                  <p className="flex items-center gap-2 text-sm font-bold text-ed-ink">
                    <Repeat className="h-4 w-4 text-ed-navy" />
                    No single direct multicab — recommended 1-Transfer Commute:
                  </p>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {tripPlan.transfers.map((tr, i) => (
                      <div
                        key={i}
                        className="border border-ed-rule-strong bg-white p-3.5 text-xs"
                      >
                        <div className="flex flex-wrap items-center gap-1.5 font-bold text-ed-ink">
                          <span>1. Ride</span>
                          <span
                            className="px-2 py-0.5 font-mono text-white"
                            style={{ backgroundColor: tr.firstRoute.color }}
                          >
                            {tr.firstRoute.code}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-ed-ink-4" />
                          <span>Transfer at</span>
                          <span className="bg-amber-100 px-1.5 py-0.5 text-amber-900">
                            {tr.transferStop.shortName}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-ed-ink-4" />
                          <span>2. Ride</span>
                          <span
                            className="px-2 py-0.5 font-mono text-white"
                            style={{ backgroundColor: tr.secondRoute.color }}
                          >
                            {tr.secondRoute.code}
                          </span>
                        </div>
                        <p className="mt-1.5 text-ed-ink-2">
                          From <strong>{tripPlan.from.shortName}</strong> to{' '}
                          <strong>{tr.transferStop.name}</strong>, then switch to{' '}
                          <strong>{tr.secondRoute.code}</strong> going to{' '}
                          <strong>{tripPlan.to.shortName}</strong>.
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-ed-ink-2">
                  No direct or single-transfer PUJ path found between those two
                  stops. Consider transferring via <strong>Gaisano</strong> or{' '}
                  <strong>City Hall</strong>, or connecting via tricycle/taxi.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Route Filter Pills */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedRouteId(null)}
            className={`border px-3 py-1.5 font-mono text-xs font-bold transition-colors ${
              selectedRouteId === null
                ? 'border-ed-navy bg-ed-navy text-white'
                : 'border-ed-rule-strong bg-ed-paper text-ed-ink-2 hover:border-ed-navy'
            }`}
          >
            All 8 Routes
          </button>
          {pujRoutes.map(r => {
            const active = selectedRouteId === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedRouteId(active ? null : r.id)}
                className="inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-xs font-bold transition-all"
                style={{
                  borderColor: r.color,
                  backgroundColor: active ? r.color : '#FFFFFF',
                  color: active ? '#FFFFFF' : r.color,
                }}
              >
                <Bus className="h-3.5 w-3.5" />
                {r.code}
              </button>
            );
          })}
        </div>

        {/* Main 3D Map + Selected Stop Side Card */}
        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <Butuan3DRouteMap
            activeRouteIds={activeRouteIds}
            selectedStopId={selectedStop?.id ?? null}
            fromStopId={fromId || null}
            toStopId={toId || null}
            transferStopId={transferStopId}
            onSelectStop={stop => setSelectedStop(stop)}
          />

          {/* Right Panel: Selected Stop Details OR Quick Guide */}
          <aside className="space-y-4">
            {selectedStop ? (
              <div className="border-t-4 border-r border-b border-l border-ed-rule border-t-ed-navy bg-ed-paper p-5">
                <div className="flex items-start justify-between gap-2">
                  <span className="eyebrow text-[10px] text-ed-navy">
                    Selected Landmark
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
                <h2 className="mt-1.5 font-display text-xl font-bold text-ed-ink">
                  {selectedStop.name}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-ed-ink-2">
                  {selectedStop.description}
                </p>

                <div className="mt-4 border-t border-ed-rule pt-3">
                  <p className="eyebrow text-[10px] text-ed-ink-4">
                    PUJ Routes Serving This Stop ({selectedStopRoutes.length})
                  </p>
                  <div className="mt-2 space-y-2">
                    {selectedStopRoutes.map(r => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setSelectedRouteId(r.id)}
                        className="flex w-full items-center gap-2 border border-ed-rule bg-ed-paper-2 p-2 text-left text-xs hover:border-ed-navy"
                      >
                        <span
                          className="shrink-0 px-2 py-0.5 font-mono text-[11px] font-bold text-white"
                          style={{ backgroundColor: r.color }}
                        >
                          {r.code}
                        </span>
                        <span className="truncate font-medium text-ed-ink">
                          {r.name.replace(/^R\d+\s*·\s*/, '')}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-ed-rule pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRouteId(null);
                      setFromId(selectedStop.id);
                    }}
                    className="border border-ed-navy bg-ed-paper px-3 py-2 text-xs font-semibold text-ed-navy hover:bg-ed-navy hover:text-white"
                  >
                    Set as Start
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRouteId(null);
                      setToId(selectedStop.id);
                    }}
                    className="border border-ed-navy bg-ed-navy px-3 py-2 text-xs font-semibold text-white hover:bg-ed-navy-ink"
                  >
                    Go Here
                  </button>
                </div>
              </div>
            ) : (
              <div className="border border-ed-rule bg-ed-paper-2 p-5">
                <span className="eyebrow flex items-center gap-1.5 text-[10px] text-ed-navy">
                  <MapPin className="h-3.5 w-3.5" />
                  How to Use the 3D Map
                </span>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ed-ink-2">
                  <li>
                    • <strong>Click any 3D building or stop</strong> to see
                    which multicabs pass there and set your start/destination.
                  </li>
                  <li>
                    • <strong>Click a route badge (R1–R14)</strong> to watch
                    animated multicabs trace that corridor.
                  </li>
                  <li>
                    • <strong>Drag to pan</strong>, use{' '}
                    <strong>Tilt / Rotate sliders</strong>, or switch to{' '}
                    <strong>2D Top-Down</strong> view anytime.
                  </li>
                  <li>
                    • Major transfer hubs:{' '}
                    <strong>Gaisano, City Hall, Robinsons, Ampayon, Langihan Terminal,</strong>{' '}
                    and <strong>Capitol Terminal</strong>.
                  </li>
                </ul>
              </div>
            )}

            {/* Quick Major Hubs Card */}
            <div className="border border-ed-rule bg-ed-paper p-5">
              <span className="eyebrow text-[10px] text-ed-ink-4">
                Jump to Major Places
              </span>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {sortedStops.popular.map(stop => (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => setSelectedStop(stop)}
                    className={`border px-2.5 py-1 text-xs font-medium transition-colors ${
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

      {/* Complete Route Directory (Ordinance 7194-2024 LPTRP) */}
      <Section tone="tint">
        <div className="mb-6">
          <span className="eyebrow text-ed-navy">
            City Ordinance No. 7194-2024 · LPTRP (October 2026)
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-ed-ink">
            All 8 Official PUJ (Multicab) Routes
          </h2>
          <p className="mt-1 text-sm text-ed-ink-2">
            Click any route card below to isolate it on the 3D map above.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {pujRoutes.map(route => {
            const active = selectedRouteId === route.id;
            return (
              <button
                key={route.id}
                type="button"
                onClick={() => {
                  setSelectedRouteId(active ? null : route.id);
                  window.scrollTo({ top: 260, behavior: 'smooth' });
                }}
                className={`flex flex-col justify-between border bg-ed-paper p-5 text-left transition-colors ${
                  active
                    ? 'border-ed-navy ring-1 ring-ed-navy'
                    : 'border-ed-rule hover:border-ed-navy'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="px-2.5 py-1 font-mono text-xs font-extrabold text-white"
                      style={{ backgroundColor: route.color }}
                    >
                      {route.code}
                    </span>
                    <span className="font-mono text-[11px] text-ed-ink-4">
                      {route.stops.length} major stops
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-ed-ink">
                    {route.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ed-ink-2">
                    {route.corridorSummary}
                  </p>
                </div>
                <span className="mt-4 inline-block text-xs font-semibold text-ed-navy">
                  {active ? 'Showing on 3D map ✓' : 'Highlight on 3D map →'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Source Credit & Commuter Note */}
        <div className="mt-8 border border-ed-rule bg-ed-paper p-5 text-xs leading-relaxed text-ed-ink-2">
          <p>
            <strong className="text-ed-ink">
              Commuter Guide Notice &amp; Attribution:
            </strong>{' '}
            Route corridors follow{' '}
            <strong>
              City Ordinance No. 7194-2024 (Local Public Transport Route Plan —
              October 2026 update)
            </strong>
            , adapted into an interactive 3D map from the transit diagram by{' '}
            <a
              href="https://the-river-news.live"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-ed-navy underline"
            >
              The River – Agusan Press
              <ExternalLink className="h-3 w-3" />
            </a>{' '}
            (<code>@theriveragusan</code>). This schematic is not geographically
            to scale; for destinations off main PUJ corridors, transfer to a
            motorela, tricycle, taxi, or proceed on foot.
          </p>
        </div>
      </Section>
    </>
  );
}
