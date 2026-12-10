import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Building2,
  Bus,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  HelpCircle,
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

const FIRST_TIMER_GUIDES = [
  {
    id: 'airport',
    icon: Plane,
    tag: 'Just Landed?',
    title: 'From Bancasi Airport into the City',
    tip: 'Walk out to the national highway and flag down R1 or R2 going to Robinsons, SM, Gaisano, or City Hall. Going to CSU Ampayon? Transfer at Gaisano to R3.',
    actionLabel: 'Airport → City Hall',
    from: 'bancasi-airport',
    to: 'city-hall',
  },
  {
    id: 'cityhall',
    icon: Building2,
    tag: 'City Hall & Permits',
    title: 'Going to City Hall, BIR, or Doongan',
    tip: 'City Hall & BIR sit along J.P. Rosales Ave. Catch R2, R4, R5, or R7—then simply tell the driver “City Hall, lugar lang!”',
    actionLabel: 'Robinsons → City Hall',
    from: 'robinsons',
    to: 'city-hall',
  },
  {
    id: 'campus',
    icon: GraduationCap,
    tag: 'Students & Visitors',
    title: 'Heading to CSU, FSUU, SJIT, or ANHS',
    tip: 'For CSU Ampayon, ride R3, R4, R5, or R14 (via Macapagal Bridge). For FSUU (Urios), SJIT, or ANHS downtown, catch R1, R2, R4, or R5.',
    actionLabel: 'Robinsons → CSU Ampayon',
    from: 'robinsons',
    to: 'csu',
  },
  {
    id: 'hospital',
    icon: HeartPulse,
    tag: 'Hospitals & Clinics',
    title: 'Going to BMC, Butuan Doctors’, or MJ Santos',
    tip: 'For Butuan Medical Center (Tiniwisan), ride R3, R4, R5, or R14. For Butuan Doctors’, take R1, R2, R3, or R14. For M.J. Santos, take R1, R4, R5, or R7.',
    actionLabel: 'SM Butuan → BMC',
    from: 'sm-butuan',
    to: 'bmc',
  },
  {
    id: 'malls',
    icon: ShoppingBag,
    tag: 'Malls & Market',
    title: 'SM, Robinsons, Gaisano & Langihan Market',
    tip: 'Gaisano is Butuan’s easiest transfer corner—6 routes meet here! For Langihan Public Market & Bus Terminal, ride R2, R4, or R5.',
    actionLabel: 'City Hall → Langihan',
    from: 'city-hall',
    to: 'langihan-market',
  },
  {
    id: 'bus',
    icon: Bus,
    tag: 'Arriving by Bus?',
    title: 'From Langihan or Robinsons Terminal',
    tip: 'Arriving from Surigao/Davao at Langihan Terminal? Take R2, R4, or R5 into town. Arriving from CDO at Robinsons? Take R1, R2, R3, or R14.',
    actionLabel: 'Langihan → SM Butuan',
    from: 'langihan-terminal',
    to: 'sm-butuan',
  },
];

export default function Routes() {
  const [fromId, setFromId] = useState<string>('');
  const [toId, setToId] = useState<string>('');
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null);
  const [selectedStop, setSelectedStop] = useState<RouteStop | null>(null);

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
        description="Lugar lang! — Friendly interactive Butuan City multicab (PUJ) commuter guide & 2D/3D route map based on City Ordinance No. 7194-2024 (LPTRP, October 2026 update)."
      />

      {/* Flat Band Navy Friendly Commuter Header */}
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
              { label: 'Lugar lang!', href: '/routes' },
            ]}
          />
          <div className="max-w-[820px]">
            <p className="eyebrow text-white/80">
              Butuan City Commuter Guide · Ordinance No. 7194-2024 (Oct 2026)
            </p>
            <h1 className="mt-3 font-display text-[clamp(34px,5.5vw,58px)] font-bold italic leading-[1.04] tracking-[-0.02em] text-white">
              Lugar lang!
            </h1>
            <p className="mt-4 max-w-[720px] text-base leading-relaxed text-white/85 md:text-lg">
              First time in Butuan—or not sure which multicab passes your
              destination? Tell us where you’re starting and where you want to
              go, and we’ll show you the exact route (
              <strong>R1–R7 &amp; R14</strong>) on the interactive map.
            </p>
          </div>
        </Container>
      </section>

      {/* First-Timer / Visitor Friendly Scenarios — Compact Table */}
      <Section tone="tint" className="border-b border-ed-rule py-8 md:py-10">
        <div className="mb-4 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <span className="eyebrow flex items-center gap-1.5 text-ed-navy">
              <HelpCircle className="h-3.5 w-3.5" />
              First Time or Not Familiar with Butuan?
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-ed-ink">
              Common trips you might want to check first
            </h2>
          </div>
          <a
            href="#commuter-planner"
            className="font-mono text-xs font-semibold text-ed-navy underline"
          >
            Skip straight to the map ↓
          </a>
        </div>

        <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[740px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                <th className="w-[28%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Where Are You Headed?
                </th>
                <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Local Commuter Tip
                </th>
                <th className="w-48 px-4 py-3 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Plot on Map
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
                    className={`border-b border-ed-rule transition-colors ${
                      active ? 'bg-ed-navy-tint/50' : 'hover:bg-ed-paper-2/60'
                    }`}
                  >
                    <td className="px-4 py-3 align-top">
                      <div className="flex items-start gap-2.5">
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-ed-navy" />
                        <div>
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-navy">
                            {item.tag}
                          </span>
                          <p className="font-display text-sm font-bold leading-snug text-ed-ink">
                            {item.title}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 align-top text-xs leading-relaxed text-ed-ink-2">
                      {item.tip}
                    </td>
                    <td className="px-4 py-3 align-top text-right">
                      <button
                        type="button"
                        onClick={() => applyQuickTrip(item.from, item.to, true)}
                        className={`inline-flex items-center gap-1 whitespace-nowrap border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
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
      </Section>

      {/* Commuter Trip Planner + Interactive Map Workspace */}
      <Section id="commuter-planner" className="py-8 md:py-10">
        {/* Trip Planner Controls */}
        <div className="border border-ed-rule-strong bg-ed-paper-2 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="eyebrow flex items-center gap-1.5 text-ed-navy">
              <Navigation className="h-3.5 w-3.5" />
              Where Are You Going? — Interactive Route Finder
            </span>
            {(fromId || toId || selectedRouteId) && (
              <button
                type="button"
                onClick={clearTrip}
                className="inline-flex items-center gap-1 text-xs font-semibold text-ed-navy underline"
              >
                <X className="h-3.5 w-3.5" />
                Reset &amp; show all 8 routes
              </button>
            )}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-end">
            <div>
              <label
                htmlFor="trip-from"
                className="eyebrow block text-[10px] text-ed-ink-4"
              >
                I’m starting from…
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
                <option value="">Choose your starting place…</option>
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
                I want to go to…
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
                <option value="">Choose where you want to go…</option>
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
              Quick trips:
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

          {/* Live Human-Friendly Trip Result (Tabular) */}
          {tripPlan && (
            <div className="mt-5 border-t border-ed-rule pt-4">
              {tripPlan.direct.length > 0 ? (
                <div className="space-y-3">
                  <p className="text-sm font-bold text-ed-ink">
                    Good news—it’s an easy 1-ride trip from{' '}
                    <span className="text-ed-navy">{tripPlan.from.shortName}</span>{' '}
                    to{' '}
                    <span className="text-ed-navy">{tripPlan.to.shortName}</span>!
                    Look for{' '}
                    {tripPlan.direct.length > 1
                      ? 'any of these multicabs'
                      : 'this multicab'}{' '}
                    on the windshield:
                  </p>
                  <div className="overflow-x-auto border border-ed-rule bg-white">
                    <table className="w-full min-w-[640px] border-collapse text-left">
                      <thead>
                        <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                          <th className="w-24 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink">
                            Route
                          </th>
                          <th className="px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink">
                            Stops Along the Way
                          </th>
                          <th className="w-52 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink">
                            When Getting Off
                          </th>
                          <th className="w-28 px-3 py-2 text-right font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink">
                            Highlight
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {tripPlan.direct.map(opt => {
                          const isFocused = selectedRouteId === opt.route.id;
                          return (
                            <tr
                              key={opt.route.id}
                              className="border-b border-ed-rule hover:bg-ed-paper-2/50"
                            >
                              <td className="px-3 py-2.5 align-top">
                                <span
                                  className="inline-block px-2 py-0.5 font-mono text-xs font-extrabold text-white"
                                  style={{ backgroundColor: opt.route.color }}
                                >
                                  {opt.route.code}
                                </span>
                                <div className="mt-1 font-mono text-[10px] font-semibold text-ed-sage">
                                  1 RIDE
                                </div>
                              </td>
                              <td className="px-3 py-2.5 align-top text-xs leading-relaxed text-ed-ink-2">
                                <p className="font-display text-sm font-bold text-ed-ink">
                                  {opt.route.name.replace(/^R\d+\s*·\s*/, '')}
                                </p>
                                <p className="mt-0.5">
                                  {opt.stopSegment.map(s => s.shortName).join(' → ')}
                                </p>
                              </td>
                              <td className="px-3 py-2.5 align-top text-xs italic text-ed-ink-3">
                                “Lugar lang, {tripPlan.to.shortName}!”
                              </td>
                              <td className="px-3 py-2.5 align-top text-right">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSelectedRouteId(
                                      isFocused ? null : opt.route.id
                                    )
                                  }
                                  className={`border px-2.5 py-1 font-mono text-[11px] font-semibold ${
                                    isFocused
                                      ? 'border-ed-navy bg-ed-navy text-white'
                                      : 'border-ed-navy bg-white text-ed-navy hover:bg-ed-navy hover:text-white'
                                  }`}
                                >
                                  {isFocused ? 'Focused ✓' : 'Focus'}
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
                <div className="space-y-3">
                  <p className="flex items-center gap-2 text-sm font-bold text-ed-ink">
                    <Repeat className="h-4 w-4 text-ed-navy" />
                    No direct multicab—here’s the easiest 2-ride transfer:
                  </p>
                  <div className="overflow-x-auto border border-ed-rule bg-white">
                    <table className="w-full min-w-[640px] border-collapse text-left">
                      <thead>
                        <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                          <th className="w-24 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink">
                            1st Ride
                          </th>
                          <th className="w-40 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink">
                            Transfer Hub
                          </th>
                          <th className="w-24 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink">
                            2nd Ride
                          </th>
                          <th className="px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink">
                            How to Ride
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {tripPlan.transfers.map((tr, i) => (
                          <tr key={i} className="border-b border-ed-rule">
                            <td className="px-3 py-2.5 align-top">
                              <span
                                className="inline-block px-2 py-0.5 font-mono text-xs font-extrabold text-white"
                                style={{ backgroundColor: tr.firstRoute.color }}
                              >
                                {tr.firstRoute.code}
                              </span>
                            </td>
                            <td className="px-3 py-2.5 align-top">
                              <span className="inline-block bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900">
                                {tr.transferStop.shortName}
                              </span>
                            </td>
                            <td className="px-3 py-2.5 align-top">
                              <span
                                className="inline-block px-2 py-0.5 font-mono text-xs font-extrabold text-white"
                                style={{ backgroundColor: tr.secondRoute.color }}
                              >
                                {tr.secondRoute.code}
                              </span>
                            </td>
                            <td className="px-3 py-2.5 align-top text-xs leading-relaxed text-ed-ink-2">
                              Ride <strong>{tr.firstRoute.code}</strong> from{' '}
                              <strong>{tripPlan.from.shortName}</strong> and say{' '}
                              <em>“Lugar lang, {tr.transferStop.shortName}!”</em>{' '}
                              Then switch to <strong>{tr.secondRoute.code}</strong>{' '}
                              straight to <strong>{tripPlan.to.shortName}</strong>.
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-ed-ink-2">
                  No direct or 1-transfer PUJ route found between those two
                  spots. Head to a central hub like <strong>Gaisano</strong> or{' '}
                  <strong>City Hall</strong> first, or connect via motorela /
                  tricycle.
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

        {/* Main Interactive 2D/3D Map + Selected Stop & Local Tips Sidebar */}
        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <Butuan3DRouteMap
            activeRouteIds={activeRouteIds}
            selectedStopId={selectedStop?.id ?? null}
            fromStopId={fromId || null}
            toStopId={toId || null}
            transferStopId={transferStopId}
            onSelectStop={stop => setSelectedStop(stop)}
          />

          <aside className="space-y-4">
            {selectedStop ? (
              <div className="border-t-4 border-r border-b border-l border-ed-rule border-t-ed-navy bg-ed-paper p-5">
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
                <h2 className="mt-1.5 font-display text-xl font-bold text-ed-ink">
                  {selectedStop.name}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-ed-ink-2">
                  {selectedStop.description}
                </p>

                <div className="mt-4 border-t border-ed-rule pt-3">
                  <p className="eyebrow text-[10px] text-ed-ink-4">
                    Multicabs Passing Here ({selectedStopRoutes.length})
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
                    Start Here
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
              <div className="border-t-4 border-r border-b border-l border-ed-rule border-t-ed-navy bg-ed-paper p-5">
                <span className="eyebrow flex items-center gap-1.5 text-[10px] text-ed-navy">
                  <MapPin className="h-3.5 w-3.5" />
                  New to Riding Butuan Multicabs?
                </span>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-ed-ink-2">
                  <li>
                    <strong>1. Check the windshield code:</strong> Look for{' '}
                    <strong className="font-mono text-ed-ink">R1–R14</strong> on
                    the front sign before waving it down.
                  </li>
                  <li>
                    <strong>2. Getting off:</strong> When approaching your stop,
                    just say <em>“Lugar lang, kuya!”</em> (or tap a coin on the
                    handrail).
                  </li>
                  <li>
                    <strong>3. Best transfer hubs:</strong> When in doubt,{' '}
                    <strong>Gaisano</strong>, <strong>City Hall</strong>, and{' '}
                    <strong>Ampayon</strong> connect almost every corridor in
                    the city.
                  </li>
                  <li>
                    <strong>4. Side streets &amp; barangays:</strong> For areas
                    off the main highway, hop on a <strong>motorela</strong> or{' '}
                    <strong>tricycle</strong> at the nearest major stop.
                  </li>
                </ul>
              </div>
            )}

            {/* Quick Major Hubs */}
            <div className="border border-ed-rule bg-ed-paper p-5">
              <span className="eyebrow text-[10px] text-ed-ink-4">
                Tap a Major Place in Butuan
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

      {/* Complete Route Directory (Ordinance 7194-2024 LPTRP) — Tabular */}
      <Section tone="tint">
        <div className="mb-5">
          <span className="eyebrow text-ed-navy">
            City Ordinance No. 7194-2024 · LPTRP (October 2026)
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-ed-ink">
            All 8 Official PUJ (Multicab) Routes
          </h2>
          <p className="mt-1 text-sm text-ed-ink-2">
            Click any route row to highlight it and watch the multicabs move
            along its path on the map above.
          </p>
        </div>

        <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                <th className="w-24 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Code
                </th>
                <th className="w-[24%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Route Name
                </th>
                <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Official Corridor (LPTRP Oct 2026)
                </th>
                <th className="w-24 px-4 py-3 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Stops
                </th>
                <th className="w-32 px-4 py-3 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Map
                </th>
              </tr>
            </thead>
            <tbody>
              {pujRoutes.map(route => {
                const active = selectedRouteId === route.id;
                return (
                  <tr
                    key={route.id}
                    className={`border-b border-ed-rule transition-colors ${
                      active ? 'bg-ed-navy-tint/50' : 'hover:bg-ed-paper-2/60'
                    }`}
                  >
                    <td className="px-4 py-3 align-top">
                      <span
                        className="inline-block px-2.5 py-0.5 font-mono text-xs font-extrabold text-white"
                        style={{ backgroundColor: route.color }}
                      >
                        {route.code}
                      </span>
                    </td>
                    <td className="px-4 py-3 align-top font-display text-sm font-bold text-ed-ink">
                      {route.name}
                    </td>
                    <td className="px-4 py-3 align-top text-xs leading-relaxed text-ed-ink-2">
                      {route.corridorSummary}
                    </td>
                    <td className="px-4 py-3 align-top text-right font-mono text-xs text-ed-ink-3">
                      {route.stops.length}
                    </td>
                    <td className="px-4 py-3 align-top text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedRouteId(active ? null : route.id);
                          document
                            .getElementById('commuter-planner')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`inline-flex items-center gap-1 whitespace-nowrap border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                          active
                            ? 'border-ed-navy bg-ed-navy text-white'
                            : 'border-ed-navy bg-ed-paper text-ed-navy hover:bg-ed-navy hover:text-white'
                        }`}
                      >
                        {active ? 'Showing ✓' : 'Show →'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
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
            , adapted into an interactive 2D/3D commuter guide from the transit
            diagram by{' '}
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
