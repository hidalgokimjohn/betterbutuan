import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowDown,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Table2,
} from 'lucide-react';
import Container from '../ui/Container';
import Section from '../ui/Section';
import { butuanDemographics } from '../../data/butuanDemographics';

type SlideTheme = 'ink' | 'paper' | 'blue';
type StudentMetric = 'per-grade' | 'total';

interface SlideMeta {
  index: number;
  chapter: string;
  chapterCode: string;
  label: string;
  theme: SlideTheme;
  source: string;
}

const SLIDES: SlideMeta[] = [
  {
    index: 0,
    chapter: 'Economy',
    chapterCode: '01 · Economy',
    label: 'City GDP',
    theme: 'ink',
    source:
      'Philippine Statistics Authority (PSA 2024 PPA, constant 2018 prices) · DTI CMCI 2024',
  },
  {
    index: 1,
    chapter: 'Economy',
    chapterCode: '01 · Economy',
    label: 'Sector Mix',
    theme: 'paper',
    source:
      'PSA 2024 Provincial Product Accounts (sector shares sum to 100.1% due to 1-decimal rounding)',
  },
  {
    index: 2,
    chapter: 'Economy',
    chapterCode: '01 · Economy',
    label: 'Poverty Drop',
    theme: 'blue',
    source: 'PSA Official City/Municipal Poverty Statistics (2021 & 2023)',
  },
  {
    index: 3,
    chapter: 'Economy',
    chapterCode: '01 · Economy & Civic',
    label: 'Budget & Turnout',
    theme: 'ink',
    source:
      '17th Sangguniang Panlungsod · Butuan City Ecological Profile / BLGF · COMELEC May 2025',
  },
  {
    index: 4,
    chapter: 'Demographics',
    chapterCode: '02 · Demographics',
    label: 'Population & Sex',
    theme: 'paper',
    source:
      'PSA 2024 POPCEN (total) & PSA 2020 CPH (latest published city-level sex & household tables)',
  },
  {
    index: 5,
    chapter: 'Demographics',
    chapterCode: '02 · Demographics',
    label: 'Age Pyramid',
    theme: 'ink',
    source:
      'PSA 2020 CPH Household Population (n = 370,910; +2,000 institutional = 372,910 total)',
  },
  {
    index: 6,
    chapter: 'Demographics',
    chapterCode: '02 · Education',
    label: 'Students',
    theme: 'paper',
    source:
      'DepEd SDO Butuan / Butuan Ecological Profile (SY 2024–2025) · CHED Caraga (AY 2025–2026)',
  },
  {
    index: 7,
    chapter: 'Explore',
    chapterCode: '03 · Open Data',
    label: 'Open Records',
    theme: 'blue',
    source:
      'BetterButuan · Independent BetterGov.ph Community Portal (₱0 cost to taxpayers)',
  },
];

const fmt = (n: number) => n.toLocaleString('en-PH');

const pyramidBrackets = [...butuanDemographics.ageBrackets].reverse();
const maxCohortSex = Math.max(
  ...butuanDemographics.ageBrackets.flatMap(b => [b.male, b.female]),
);
const maxStudentTotal = Math.max(
  ...butuanDemographics.studentsByLevel.map(s => s.total),
);
const maxStudentPerGrade = Math.max(
  ...butuanDemographics.studentsByLevel.map(s => s.avgPerGrade),
);
const maxPovertyPct = Math.max(
  ...butuanDemographics.poverty.comparisons.map(c => c.pct2021),
);

/** 100 cells for the 10x10 editorial waffle chart (74 Services, 24 Industry, 2 Agriculture) */
const WAFFLE_CELLS: Array<'services' | 'industry' | 'aff'> = [
  ...Array<'services'>(74).fill('services'),
  ...Array<'industry'>(24).fill('industry'),
  ...Array<'aff'>(2).fill('aff'),
];

const THEME_CLASSES: Record<SlideTheme, string> = {
  ink: 'bg-[#0a0a0a] text-white',
  paper: 'bg-white text-[#0a0a0a]',
  blue: 'bg-[#0038a8] text-white',
};

function getHeaderHeight(): number {
  if (typeof window === 'undefined') return 96;
  const raw = getComputedStyle(document.documentElement).getPropertyValue(
    '--header-height',
  );
  const parsed = parseFloat(raw);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 96;
}

export default function ButuanStoryDeck() {
  const trackRef = useRef<HTMLDivElement>(null);
  const afterDeckRef = useRef<HTMLDivElement>(null);

  const [slide, setSlide] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [studentMetric, setStudentMetric] = useState<StudentMetric>('per-grade');
  const [showTables, setShowTables] = useState(false);
  const [gdpCount, setGdpCount] = useState(
    butuanDemographics.economy.gdp2024Billions,
  );
  const hasAnimatedGdp = useRef(false);

  const totalSlides = SLIDES.length;
  const current = SLIDES[slide];

  const male = butuanDemographics.sexDistribution[0];
  const female = butuanDemographics.sexDistribution[1];
  const { economy, poverty, civicScorecard } = butuanDemographics;

  /** Native scroll listener (rAF-throttled) driving continuous progress + active chapter */
  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const track = trackRef.current;
      if (!track) return;

      const headerH = getHeaderHeight();
      const stageH = Math.max(460, window.innerHeight - headerH);
      const rect = track.getBoundingClientRect();
      const scrollableDistance = Math.max(1, rect.height - stageH);
      const scrolled = headerH - rect.top;
      const p = Math.min(1, Math.max(0, scrolled / scrollableDistance));

      setScrollProgress(p);
      const nextIndex = Math.min(totalSlides - 1, Math.floor(p * totalSlides));
      setSlide(prev => (prev === nextIndex ? prev : nextIndex));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [totalSlides]);

  /** Smooth tabular count-up once Slide 1 enters view */
  useEffect(() => {
    if (slide !== 0 || hasAnimatedGdp.current) return;
    hasAnimatedGdp.current = true;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setGdpCount(economy.gdp2024Billions);
      return;
    }
    const target = economy.gdp2024Billions;
    const durationMs = 750;
    const start = performance.now();
    let rafId = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setGdpCount(Number((target * eased).toFixed(2)));
      if (t < 1) rafId = requestAnimationFrame(tick);
      else setGdpCount(target);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [slide, economy.gdp2024Billions]);

  /** Smoothly scroll the page directly to any chapter inside the track */
  const scrollToSlide = useCallback(
    (targetIdx: number) => {
      const track = trackRef.current;
      if (!track) return;
      const headerH = getHeaderHeight();
      const stageH = Math.max(460, window.innerHeight - headerH);
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const scrollableDistance = Math.max(1, track.offsetHeight - stageH);
      const targetProgress = (targetIdx + 0.12) / totalSlides;
      const targetY = trackTop - headerH + targetProgress * scrollableDistance;
      window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
    },
    [totalSlides],
  );

  const skipPastStory = useCallback(() => {
    const el = afterDeckRef.current;
    if (!el) return;
    const headerH = getHeaderHeight();
    const y = el.getBoundingClientRect().top + window.scrollY - headerH;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }, []);

  /** Progress bar value: smooth scroll-driven bar with a small minimum floor on slide 1 */
  const barPct = Math.max(
    (1 / totalSlides) * 100 * 0.5,
    scrollProgress * 100,
  );
  const sunRotation = scrollProgress * 90;

  return (
    <>
      {/* Full-Bleed Native Scrollytelling Track */}
      <section
        ref={trackRef}
        aria-label="State of Butuan — Scroll-Driven Economy and Demographics Story"
        className="relative"
        style={{ height: 'calc(8 * 65vh)' }}
      >
        {/* Sticky Viewport Stage pinned flush beneath the sticky Navbar */}
        <div
          className={`sticky flex flex-col justify-between overflow-hidden border-y border-ed-ink/15 transition-colors duration-500 ${THEME_CLASSES[current.theme]}`}
          style={{
            top: 'var(--header-height, 96px)',
            height: 'calc(100dvh - var(--header-height, 96px))',
            minHeight: '520px',
          }}
        >
          {/* Subtle scroll-rotating geometric sun-rays on Slide 1 */}
          {slide === 0 && (
            <svg
              aria-hidden="true"
              viewBox="0 0 800 800"
              className="pointer-events-none absolute -top-28 -right-28 h-[540px] w-[540px] opacity-[0.07] transition-transform duration-150 md:h-[720px] md:w-[720px]"
              style={{ transform: `rotate(${sunRotation}deg)` }}
            >
              <g fill="#0096ff" transform="translate(400,400)">
                {Array.from({ length: 16 }).map((_, idx) => (
                  <polygon
                    key={idx}
                    points="0,0 -14,-380 14,-380"
                    transform={`rotate(${idx * 22.5})`}
                  />
                ))}
              </g>
            </svg>
          )}

          {/* Giant faint editorial chapter watermark */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -right-4 -bottom-10 select-none font-display text-[200px] font-black leading-[0.75] tracking-[-0.08em] md:text-[320px] ${
              current.theme === 'paper'
                ? 'text-[#0038a8]/[0.05]'
                : 'text-white/[0.05]'
            }`}
          >
            {String(slide + 1).padStart(2, '0')}
          </div>

          {/* Top Editorial Chrome + Quick Chapter Pills & Skip Link */}
          <Container className="relative z-10 w-full pt-4 md:pt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span
                  className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${
                    current.theme === 'paper'
                      ? 'text-[#5a5a58]'
                      : 'text-white/65'
                  }`}
                >
                  BetterButuan · State of the City
                </span>
                <span
                  className={`hidden font-mono text-[11px] font-bold uppercase tracking-[0.14em] sm:inline ${
                    current.theme === 'paper'
                      ? 'text-[#0038a8]'
                      : current.theme === 'blue'
                        ? 'text-white/90'
                        : 'text-[#0096ff]'
                  }`}
                >
                  · {current.chapterCode}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Clickable chapter jump pills (desktop) */}
                <div className="hidden items-center gap-1 lg:flex">
                  {SLIDES.map(item => {
                    const active = item.index === slide;
                    return (
                      <button
                        key={item.index}
                        type="button"
                        onClick={() => scrollToSlide(item.index)}
                        className={`cursor-pointer px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                          active
                            ? current.theme === 'paper'
                              ? 'bg-[#0038a8] text-white'
                              : 'bg-white text-[#0a0a0a]'
                            : current.theme === 'paper'
                              ? 'text-[#5a5a58] hover:bg-[#e8f1ff] hover:text-[#0038a8]'
                              : 'text-white/55 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {String(item.index + 1).padStart(2, '0')} {item.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={skipPastStory}
                  className={`inline-flex cursor-pointer items-center gap-1 border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                    current.theme === 'paper'
                      ? 'border-[#d1d8e6] text-[#5a5a58] hover:border-[#0038a8] hover:text-[#0038a8]'
                      : 'border-white/25 text-white/75 hover:border-white hover:text-white'
                  }`}
                >
                  Skip to Directory
                  <ArrowDown className="h-3 w-3" />
                </button>
              </div>
            </div>
          </Container>

          {/* Main Centered Story Canvas (Crossfades cleanly per chapter) */}
          <Container className="relative z-10 flex w-full flex-1 flex-col justify-center overflow-y-auto py-3 md:py-5">
            <div key={slide} className="animate-fade-in">
              {/* SLIDE 1: ECONOMY — ₱66.46 BILLION GDP */}
              {slide === 0 && (
                <div className="max-w-4xl">
                  <div className="flex items-center gap-3">
                    <span className="h-[3px] w-10 bg-[#0096ff]" />
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0096ff]">
                      01 · Butuan City Economy (2024)
                    </span>
                  </div>

                  <div className="mt-3 font-display text-[clamp(42px,7.5vw,92px)] font-black leading-[0.94] tracking-[-0.045em] tabular-nums">
                    <span className="text-[#0096ff]">₱</span>
                    {gdpCount.toFixed(2)}
                    <span className="ml-2 text-[clamp(24px,4vw,52px)] font-extrabold text-white/90">
                      Billion
                    </span>
                  </div>

                  <p className="mt-3 max-w-2xl text-base leading-snug text-white/85 md:text-xl">
                    Butuan’s economy grew{' '}
                    <strong className="font-bold text-[#0096ff]">
                      +{economy.gdpGrowth2024Pct}% in 2024
                    </strong>{' '}
                    (up from +{economy.gdpGrowth2023Pct}% in 2023) — outpacing
                    Caraga Region’s {economy.caragaGrowth2024Pct}% growth and
                    powering nearly 1 in 5 pesos of regional output.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 md:mt-7 md:gap-6">
                    <div className="border-t-2 border-white/25 pt-2.5">
                      <p className="font-display text-2xl font-black tracking-tight tabular-nums text-white md:text-4xl">
                        {economy.shareOfCaragaPct}%
                      </p>
                      <p className="mt-1 text-xs text-white/70">
                        Share of Caraga’s ₱{economy.caragaGrdp2024Billions}B
                        regional economy
                      </p>
                    </div>
                    <div className="border-t-2 border-white/25 pt-2.5">
                      <p className="font-display text-2xl font-black tracking-tight tabular-nums text-white md:text-4xl">
                        <span className="text-[#0096ff]">₱</span>
                        {fmt(economy.impliedPerCapita2024Php)}
                      </p>
                      <p className="mt-1 text-xs text-white/70">
                        Real GDP per resident (2024 pop:{' '}
                        {fmt(butuanDemographics.population2024)})
                      </p>
                    </div>
                    <div className="border-t-2 border-white/25 pt-2.5">
                      <p className="font-display text-2xl font-black tracking-tight tabular-nums text-white md:text-4xl">
                        #17
                      </p>
                      <p className="mt-1 text-xs text-white/70">
                        DTI HUC Competitiveness Rank (↑12 spots since 2022)
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 2: ECONOMY SECTOR MIX — 10x10 EDITORIAL WAFFLE CHART */}
              {slide === 1 && (
                <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="h-[3px] w-10 bg-[#0038a8]" />
                      <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0038a8]">
                        Where Every Peso Comes From
                      </span>
                    </div>

                    <div className="mt-2 font-display text-[clamp(48px,7.5vw,88px)] font-black leading-[0.9] tracking-[-0.05em] text-[#0038a8] tabular-nums">
                      74.0%
                    </div>

                    <p className="mt-2.5 text-base font-medium leading-snug text-[#0a0a0a] md:text-xl">
                      Nearly <strong>3 out of every 4 pesos</strong> in Butuan
                      come from <strong>Services</strong> — making the city
                      Caraga’s hub for trade, finance, transport, universities,
                      and public offices.
                    </p>

                    <div className="mt-4 space-y-2 border-t border-[#d1d8e6] pt-3">
                      {economy.sectors.map(sec => (
                        <div
                          key={sec.id}
                          className="flex items-start justify-between gap-4"
                        >
                          <div className="flex items-start gap-2.5">
                            <span
                              className="mt-1 h-3 w-3 shrink-0"
                              style={{ backgroundColor: sec.color }}
                            />
                            <div>
                              <p className="text-sm font-bold text-[#0a0a0a]">
                                {sec.name}
                              </p>
                              <p className="text-xs text-[#5a5a58]">
                                {sec.drivers}
                              </p>
                            </div>
                          </div>
                          <span className="shrink-0 font-mono text-sm font-black tabular-nums text-[#0a0a0a]">
                            {sec.sharePct.toFixed(1)}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 10x10 Editorial Waffle Grid */}
                  <div className="mx-auto w-full max-w-[230px] sm:max-w-[270px]">
                    <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#5a5a58]">
                      100 Squares = 100% of City GDP
                    </p>
                    <div
                      className="grid grid-cols-10 gap-1.5"
                      role="img"
                      aria-label="Waffle chart: 74 squares Services, 24 squares Industry, 2 squares Agriculture"
                    >
                      {WAFFLE_CELLS.map((cell, idx) => {
                        const bg =
                          cell === 'services'
                            ? 'bg-[#0038a8]'
                            : cell === 'industry'
                              ? 'bg-[#0096ff]'
                              : 'bg-[#15803d]';
                        return (
                          <span key={idx} className={`aspect-square w-full ${bg}`} />
                        );
                      })}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-3 font-mono text-[10px] font-semibold text-[#2a2a28]">
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2.5 w-2.5 bg-[#0038a8]" /> 74 Services
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2.5 w-2.5 bg-[#0096ff]" /> 24 Industry
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2.5 w-2.5 bg-[#15803d]" /> 2 Agri
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 3: POVERTY DROP — IMPACT ROYAL BLUE */}
              {slide === 2 && (
                <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="h-[3px] w-10 bg-white" />
                      <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-white/85">
                        Poverty Reduction · 2021 → 2023
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-baseline gap-3 font-display text-[clamp(36px,5.8vw,72px)] font-black leading-[0.94] tracking-[-0.04em] tabular-nums">
                      <span className="text-white/45 line-through">22.6%</span>
                      <span className="text-white/70">→</span>
                      <span className="text-white">12.2%</span>
                    </div>

                    <p className="mt-3 text-base leading-snug text-white/90 md:text-lg">
                      Family poverty in Butuan fell nearly in half in two years
                      — lifting roughly{' '}
                      <strong className="text-white">8,760 families</strong> (
                      <strong className="text-white">44,810 residents</strong>)
                      above the official PSA poverty line.
                    </p>

                    <p className="mt-3.5 border-l-2 border-white/50 pl-3 text-xs leading-relaxed text-white/80">
                      <strong>2023 PSA Threshold:</strong> A family of 5 needed
                      at least{' '}
                      <strong>
                        ₱{fmt(poverty.familyOf5MonthlyPoverty2023Php)}/mo
                      </strong>{' '}
                      for basic needs (₱
                      {fmt(poverty.familyOf5MonthlyFood2023Php)}/mo for food
                      alone).
                    </p>
                  </div>

                  <div className="space-y-3 border border-white/25 bg-[#002b82]/60 p-4 md:p-5">
                    <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-wider text-white/75">
                      <span>Before vs. After (Common Scale)</span>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <span className="h-2 w-2 bg-white/35" /> 2021
                        </span>
                        <span className="inline-flex items-center gap-1 text-white">
                          <span className="h-2 w-2 bg-[#4ade80]" /> 2023
                        </span>
                      </div>
                    </div>

                    {poverty.comparisons.map(item => (
                      <div key={item.id}>
                        <div className="flex items-baseline justify-between gap-2 text-xs">
                          <span className="font-semibold text-white">
                            {item.label}
                          </span>
                          <span className="font-mono text-[11px] tabular-nums">
                            <span className="text-white/55">
                              {item.pct2021}%
                            </span>{' '}
                            →{' '}
                            <strong className="text-[#4ade80]">
                              {item.pct2023}%
                            </strong>
                          </span>
                        </div>
                        <div className="mt-1 space-y-1">
                          <div className="h-2 w-full bg-white/10">
                            <div
                              className="h-full bg-white/40"
                              style={{
                                width: `${(item.pct2021 / maxPovertyPct) * 100}%`,
                              }}
                            />
                          </div>
                          <div className="h-2 w-full bg-white/10">
                            <div
                              className="h-full bg-[#4ade80]"
                              style={{
                                width: `${(item.pct2023 / maxPovertyPct) * 100}%`,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SLIDE 4: PUBLIC FINANCE & CIVIC PULSE — DARK INK */}
              {slide === 3 && (
                <div className="max-w-4xl">
                  <div className="flex items-center gap-3">
                    <span className="h-[3px] w-10 bg-[#0096ff]" />
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0096ff]">
                      Follow the Money &amp; the Ballot
                    </span>
                  </div>

                  <div className="mt-3 font-display text-[clamp(40px,7vw,86px)] font-black leading-[0.94] tracking-[-0.045em] tabular-nums">
                    <span className="text-[#0096ff]">₱</span>10.27
                    <span className="ml-2 text-[clamp(22px,3.8vw,46px)] font-extrabold text-white/90">
                      Billion
                    </span>
                  </div>

                  <p className="mt-3 max-w-2xl text-base leading-snug text-white/85 md:text-xl">
                    FY 2026 Approved City Budget — roughly{' '}
                    <strong className="text-[#0096ff]">
                      ₱26,639 per Butuanon
                    </strong>{' '}
                    across 86 barangays, backed by rising local revenue and high
                    voter turnout.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 md:mt-7 md:gap-6">
                    <div className="border-t-2 border-white/25 pt-2.5">
                      <p className="font-display text-2xl font-black tracking-tight tabular-nums text-white md:text-4xl">
                        <span className="text-[#0096ff]">₱</span>4.01B
                      </p>
                      <p className="mt-1 text-xs text-white/70">
                        Total city revenue collection (up +20.4% from ₱3.33B)
                      </p>
                    </div>
                    <div className="border-t-2 border-white/25 pt-2.5">
                      <p className="font-display text-2xl font-black tracking-tight tabular-nums text-white md:text-4xl">
                        {butuanDemographics.voterTurnout2025Pct}%
                      </p>
                      <p className="mt-1 text-xs text-white/70">
                        May 2025 voter turnout (
                        {fmt(butuanDemographics.actualVoters2025)} of{' '}
                        {fmt(butuanDemographics.registeredVoters2025)})
                      </p>
                    </div>
                    <div className="border-t-2 border-white/25 pt-2.5">
                      <p className="font-display text-2xl font-black tracking-tight tabular-nums text-white md:text-4xl">
                        86{' '}
                        <span className="text-lg font-bold text-white/60">
                          / 273
                        </span>
                      </p>
                      <p className="mt-1 text-xs text-white/70">
                        Barangays &amp; clustered precincts mapped with open
                        results
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 5: DEMOGRAPHICS — POPULATION, SEX & HOUSEHOLDS */}
              {slide === 4 && (
                <div className="max-w-4xl">
                  <div className="flex items-center gap-3">
                    <span className="h-[3px] w-10 bg-[#0038a8]" />
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0038a8]">
                      02 · The People of Butuan
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-baseline gap-4">
                    <span className="font-display text-[clamp(42px,7.5vw,88px)] font-black leading-[0.92] tracking-[-0.045em] text-[#0a0a0a] tabular-nums">
                      {fmt(butuanDemographics.population2024)}
                    </span>
                    <span className="border border-[#0038a8]/30 bg-[#e8f1ff] px-2.5 py-1 font-mono text-xs font-bold text-[#0038a8]">
                      +{butuanDemographics.apgr2020To2024Pct.toFixed(2)}%/yr
                      (2020–24)
                    </span>
                  </div>

                  <p className="mt-2.5 max-w-2xl text-base leading-snug text-[#2a2a28] md:text-lg">
                    Population growth is maturing — easing from{' '}
                    <strong>+{butuanDemographics.apgr2015To2020Pct}%/yr</strong>{' '}
                    (2015–2020) as average household size shrank from{' '}
                    <strong>4.70</strong> (2010) to <strong>4.15</strong>{' '}
                    (2020).
                  </p>

                  {/* Male vs Female Parity Strip */}
                  <div className="mt-4 border border-[#d1d8e6] bg-[#f4f7fc] p-3.5 md:p-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#0038a8]">
                        MALE: {fmt(male.count)} ({male.percent.toFixed(2)}%)
                      </span>
                      <span className="font-mono text-[11px] text-[#5a5a58]">
                        {butuanDemographics.sexRatioMalesPer100Females} M / 100
                        F (PSA 2020 CPH)
                      </span>
                      <span className="font-mono text-xs font-bold text-[#be185d]">
                        FEMALE: {fmt(female.count)} ({female.percent.toFixed(2)}
                        %)
                      </span>
                    </div>
                    <div className="relative mt-2">
                      <div className="flex h-3.5 w-full overflow-hidden bg-white">
                        <div
                          className="h-full bg-[#0038a8]"
                          style={{ width: `${male.percent}%` }}
                        />
                        <div
                          className="h-full bg-[#be185d]"
                          style={{ width: `${female.percent}%` }}
                        />
                      </div>
                      <div
                        aria-hidden="true"
                        title="50% parity line"
                        className="pointer-events-none absolute top-[-3px] bottom-[-3px] left-1/2 w-[2px] -translate-x-1/2 bg-[#0a0a0a]"
                      />
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-4">
                    <div className="border-t-2 border-[#0a0a0a] pt-2">
                      <p className="font-display text-xl font-black tabular-nums text-[#0a0a0a] md:text-3xl">
                        {fmt(butuanDemographics.households2020)}
                      </p>
                      <p className="text-xs text-[#5a5a58]">
                        Households (avg {butuanDemographics.avgHouseholdSize2020})
                      </p>
                    </div>
                    <div className="border-t-2 border-[#0a0a0a] pt-2">
                      <p className="font-display text-xl font-black tabular-nums text-[#0a0a0a] md:text-3xl">
                        {butuanDemographics.literacyRatePct}%
                      </p>
                      <p className="text-xs text-[#5a5a58]">
                        Simple literacy (10+)
                      </p>
                    </div>
                    <div className="border-t-2 border-[#0a0a0a] pt-2">
                      <p className="font-display text-xl font-black tabular-nums text-[#0038a8] md:text-3xl">
                        {butuanDemographics.medianAge2020} yrs
                      </p>
                      <p className="text-xs text-[#5a5a58]">
                        Median age ({butuanDemographics.under30Pct}% &lt;30)
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 6: DEMOGRAPHICS — TRUE UN/PSA POPULATION PYRAMID (DARK INK) */}
              {slide === 5 && (
                <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="h-[3px] w-10 bg-[#0096ff]" />
                      <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0096ff]">
                        Youth to Older · Demographic Dividend
                      </span>
                    </div>

                    <div className="mt-2 font-display text-[clamp(44px,6.8vw,80px)] font-black leading-[0.9] tracking-[-0.045em] text-[#0096ff] tabular-nums">
                      64.2%
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-white/85 md:text-base">
                      Nearly <strong>2 in 3 Butuanons</strong> are working-age
                      (15–64), giving a healthy{' '}
                      <strong>55.8 dependency ratio</strong>. Ages 0–9 (73.6k)
                      are now smaller than 10–19 (76.8k), and{' '}
                      <strong className="text-[#fb7185]">
                        women outnumber men 1.7 to 1 at age 80+
                      </strong>
                      .
                    </p>

                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {butuanDemographics.broadAgeGroups.map(g => (
                        <div
                          key={g.id}
                          className="border border-white/15 bg-white/[0.04] p-2.5"
                        >
                          <p className="font-mono text-[10px] uppercase text-white/60">
                            {g.range}
                          </p>
                          <p className="mt-0.5 font-mono text-sm font-bold tabular-nums text-white">
                            {fmt(g.count)}
                          </p>
                          <p className="font-mono text-[10px] text-[#0096ff]">
                            {g.percent.toFixed(1)}%
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Symmetric Center-Axis Pyramid */}
                  <div className="border border-white/15 bg-white/[0.03] p-3.5 md:p-4">
                    <div className="mb-2 grid grid-cols-[1fr_54px_1fr_54px] items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider">
                      <span className="text-right text-[#0096ff]">← Male</span>
                      <span className="text-center text-white/60">Age</span>
                      <span className="text-left text-[#fb7185]">Female →</span>
                      <span className="text-right text-white/55">M/100F</span>
                    </div>
                    <div className="space-y-1.5">
                      {pyramidBrackets.map(row => {
                        const mW = (row.male / maxCohortSex) * 100;
                        const fW = (row.female / maxCohortSex) * 100;
                        const fLeads = row.sexRatio < 100;
                        return (
                          <div
                            key={row.bracket}
                            className="grid grid-cols-[1fr_54px_1fr_54px] items-center gap-2"
                          >
                            <div className="flex h-4 justify-end bg-white/[0.06]">
                              <div
                                className="h-full bg-[#0096ff]"
                                style={{ width: `${mW}%` }}
                                title={`${row.bracket} Male: ${fmt(row.male)}`}
                              />
                            </div>
                            <div className="text-center font-mono text-[11px] font-bold text-white/90">
                              {row.bracket}
                            </div>
                            <div className="flex h-4 justify-start bg-white/[0.06]">
                              <div
                                className="h-full bg-[#fb7185]"
                                style={{ width: `${fW}%` }}
                                title={`${row.bracket} Female: ${fmt(row.female)}`}
                              />
                            </div>
                            <div
                              className={`text-right font-mono text-[10px] font-bold tabular-nums ${
                                fLeads ? 'text-[#fb7185]' : 'text-[#0096ff]'
                              }`}
                            >
                              {row.sexRatio.toFixed(1)}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 7: STUDENTS (PRE-SCHOOL TO COLLEGE) — PAPER */}
              {slide === 6 && (
                <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[0.95fr_1.05fr]">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="h-[3px] w-10 bg-[#0038a8]" />
                      <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0038a8]">
                        Pre-School to College · Caraga’s Hub
                      </span>
                    </div>

                    <div className="mt-2 font-display text-[clamp(42px,6.8vw,80px)] font-black leading-[0.92] tracking-[-0.045em] text-[#0a0a0a] tabular-nums">
                      {fmt(butuanDemographics.combinedStudentsTotal)}
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#2a2a28] md:text-base">
                      Normalized per grade-year, enrollment holds steady at{' '}
                      <strong>~7,500–7,800 learners/yr</strong> from Elementary
                      through College as regional students commute into Butuan —
                      flipping from{' '}
                      <strong className="text-[#0038a8]">88.7% public</strong>{' '}
                      in Basic Ed to{' '}
                      <strong className="text-[#b45309]">61.5% private</strong>{' '}
                      in College.
                    </p>

                    <div className="mt-3.5 inline-flex border border-[#d1d8e6] bg-[#f4f7fc] p-0.5 font-mono text-xs">
                      <button
                        type="button"
                        onClick={() => setStudentMetric('per-grade')}
                        className={`cursor-pointer px-3 py-1 font-semibold transition-colors ${
                          studentMetric === 'per-grade'
                            ? 'bg-[#0038a8] text-white'
                            : 'text-[#5a5a58] hover:text-[#0a0a0a]'
                        }`}
                      >
                        Avg / Grade-Year (Fair)
                      </button>
                      <button
                        type="button"
                        onClick={() => setStudentMetric('total')}
                        className={`cursor-pointer px-3 py-1 font-semibold transition-colors ${
                          studentMetric === 'total'
                            ? 'bg-[#0038a8] text-white'
                            : 'text-[#5a5a58] hover:text-[#0a0a0a]'
                        }`}
                      >
                        Raw Total Headcount
                      </button>
                    </div>
                  </div>

                  <div className="border border-[#d1d8e6] bg-[#f4f7fc] p-4 md:p-5">
                    <div className="mb-3 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-[#5a5a58]">
                      <span>
                        {studentMetric === 'per-grade'
                          ? 'Learners per Grade / Year'
                          : 'Total Enrolled per Tier'}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1 text-[#0038a8]">
                          <span className="h-2.5 w-2.5 bg-[#0038a8]" /> Public
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#b45309]">
                          <span className="h-2.5 w-2.5 bg-[#f59e0b]" /> Private
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {butuanDemographics.studentsByLevel.map(item => {
                        const val =
                          studentMetric === 'per-grade'
                            ? item.avgPerGrade
                            : item.total;
                        const maxVal =
                          studentMetric === 'per-grade'
                            ? maxStudentPerGrade
                            : maxStudentTotal;
                        const widthPct = (val / maxVal) * 100;
                        return (
                          <div key={item.id}>
                            <div className="flex items-baseline justify-between text-xs">
                              <span className="font-bold text-[#0a0a0a]">
                                {item.shortLabel}{' '}
                                <span className="font-mono text-[10px] font-normal text-[#5a5a58]">
                                  ({item.gradeSpanYears} yr
                                  {item.gradeSpanYears > 1 ? 's' : ''})
                                </span>
                              </span>
                              <span className="font-mono text-xs font-bold tabular-nums text-[#0a0a0a]">
                                {studentMetric === 'per-grade'
                                  ? `~${fmt(item.avgPerGrade)}/yr`
                                  : fmt(item.total)}{' '}
                                <span className="text-[10px] font-normal text-[#5a5a58]">
                                  ({item.publicSharePct.toFixed(0)}% pub)
                                </span>
                              </span>
                            </div>
                            <div className="mt-1 h-2.5 w-full bg-white">
                              <div
                                className="flex h-full overflow-hidden transition-all duration-300"
                                style={{ width: `${widthPct}%` }}
                              >
                                <div
                                  className="h-full bg-[#0038a8]"
                                  style={{ width: `${item.publicSharePct}%` }}
                                />
                                <div
                                  className="h-full bg-[#f59e0b]"
                                  style={{ width: `${item.privateSharePct}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 8: EXPLORE OPEN RECORDS — IMPACT BLUE */}
              {slide === 7 && (
                <div className="max-w-4xl">
                  <div className="flex items-center gap-3">
                    <span className="h-[3px] w-10 bg-white" />
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-white/85">
                      03 · Open Public Records
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-[clamp(28px,5vw,56px)] font-black leading-[1.0] tracking-[-0.035em] text-white">
                    Every figure comes from public government records — inspect
                    them yourself.
                  </h3>

                  <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                    <Link
                      to="/barangays"
                      className="group border border-white/35 bg-white/10 p-4 text-white no-underline transition-colors hover:border-white hover:bg-white hover:text-[#0038a8]"
                    >
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-75">
                        Interactive Map
                      </p>
                      <p className="mt-1 font-display text-lg font-bold">
                        86 Barangays &amp; 2025 Votes
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 font-mono text-xs font-semibold">
                        Open Map <ArrowRight className="h-3.5 w-3.5" />
                      </p>
                    </Link>

                    <Link
                      to="/charter"
                      className="group border border-white/35 bg-white/10 p-4 text-white no-underline transition-colors hover:border-white hover:bg-white hover:text-[#0038a8]"
                    >
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-75">
                        Public Services
                      </p>
                      <p className="mt-1 font-display text-lg font-bold">
                        302 Citizen’s Charter Services
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 font-mono text-xs font-semibold">
                        Browse Services <ArrowRight className="h-3.5 w-3.5" />
                      </p>
                    </Link>

                    <Link
                      to="/budget"
                      className="group border border-white/35 bg-white/10 p-4 text-white no-underline transition-colors hover:border-white hover:bg-white hover:text-[#0038a8]"
                    >
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-75">
                        Fiscal Transparency
                      </p>
                      <p className="mt-1 font-display text-lg font-bold">
                        ₱10.27B Budget &amp; COA Audits
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 font-mono text-xs font-semibold">
                        Inspect Budget <ArrowRight className="h-3.5 w-3.5" />
                      </p>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </Container>

          {/* Bottom Source Line + Scroll Progress Pill (no carousel arrows!) */}
          <Container className="relative z-10 w-full pb-4 md:pb-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p
                className={`max-w-xl font-mono text-[11px] leading-snug ${
                  current.theme === 'paper' ? 'text-[#5a5a58]' : 'text-white/65'
                }`}
              >
                Source: {current.source}
              </p>

              {/* Scroll-driven chapter indicator + live scroll cue */}
              <div className="inline-flex items-center gap-3 border border-white/15 bg-[#0a0a0a]/85 px-3 py-1.5 text-white backdrop-blur-md">
                <span className="font-mono text-xs font-bold tabular-nums">
                  {String(slide + 1).padStart(2, '0')} /{' '}
                  {String(totalSlides).padStart(2, '0')}
                </span>
                <div className="flex items-center gap-1">
                  {SLIDES.map(item => (
                    <button
                      key={item.index}
                      type="button"
                      onClick={() => scrollToSlide(item.index)}
                      aria-label={`Jump to slide ${item.index + 1}: ${item.label}`}
                      title={`${String(item.index + 1).padStart(2, '0')} · ${item.label}`}
                      className={`h-1.5 cursor-pointer transition-all ${
                        item.index === slide
                          ? 'w-5 bg-[#0096ff]'
                          : 'w-1.5 bg-white/35 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>
                <span className="hidden items-center gap-1 border-l border-white/15 pl-2.5 font-mono text-[10px] uppercase tracking-wider text-white/80 sm:inline-flex">
                  {slide < totalSlides - 1 ? 'Scroll' : 'Directory'}
                  <ArrowDown className="h-3 w-3 animate-bounce" />
                </span>
              </div>
            </div>
          </Container>

          {/* Continuous 3px Electric-Blue Scroll Progress Bar */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[3px] bg-white/15"
          >
            <div
              className="h-full bg-[#0096ff]"
              style={{ width: `${barPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Post-Story Collapsible Full Official Data Tables */}
      <div ref={afterDeckRef}>
        <Section className="py-4 md:py-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setShowTables(v => !v)}
              aria-expanded={showTables}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-ed-rule bg-ed-paper px-3 py-1.5 font-mono text-xs font-semibold text-ed-navy transition-colors hover:border-ed-navy hover:bg-ed-paper-2"
            >
              <Table2 className="h-3.5 w-3.5" />
              {showTables
                ? 'Hide Full Official Tables'
                : 'Inspect Full Official Data Tables (Scorecard, Age Pyramid & Students)'}
              {showTables ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => scrollToSlide(0)}
              className="cursor-pointer font-mono text-xs font-semibold text-ed-ink-3 hover:text-ed-navy hover:underline"
            >
              ↑ Replay Data Story
            </button>
          </div>

          {showTables && (
            <div className="mt-4 space-y-5 border-t border-ed-rule pt-4">
              <div>
                <h3 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ed-navy">
                  Economy, Fiscal &amp; Civic Scorecard
                </h3>
                <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
                  <table className="w-full min-w-[660px] border-collapse text-left">
                    <thead>
                      <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                        <th className="w-[26%] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                          Indicator
                        </th>
                        <th className="w-[22%] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-navy">
                          Latest Figure
                        </th>
                        <th className="px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                          Trend &amp; Context
                        </th>
                        <th className="w-36 px-4 py-2 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                          Source
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {civicScorecard.map(row => (
                        <tr
                          key={row.id}
                          className="border-b border-ed-rule hover:bg-ed-paper-2/60"
                        >
                          <td className="px-4 py-2 font-display text-sm font-bold text-ed-ink">
                            {row.indicator}
                          </td>
                          <td
                            data-label="Latest"
                            className="px-4 py-2 font-mono text-xs font-bold text-ed-navy"
                          >
                            {row.value}
                          </td>
                          <td
                            data-stack-label="Context"
                            className="px-4 py-2 text-xs text-ed-ink-2"
                          >
                            <strong className="font-mono text-[11px] text-ed-ink">
                              {row.trend}
                            </strong>{' '}
                            — {row.meaning}
                          </td>
                          <td
                            data-label="Source"
                            className="px-4 py-2 text-right font-mono text-[11px] text-ed-ink-3"
                          >
                            {row.source}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ed-navy">
                  Age &amp; Sex Cohorts (PSA 2020 CPH · n = 370,910)
                </h3>
                <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
                  <table className="w-full min-w-[620px] border-collapse text-left">
                    <thead>
                      <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                        <th className="w-24 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                          Age
                        </th>
                        <th className="px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                          Stage
                        </th>
                        <th className="w-24 px-4 py-2 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038a8]">
                          Male
                        </th>
                        <th className="w-24 px-4 py-2 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-[#be185d]">
                          Female
                        </th>
                        <th className="w-28 px-4 py-2 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                          Total (%)
                        </th>
                        <th className="w-24 px-4 py-2 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                          M / 100 F
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {butuanDemographics.ageBrackets.map(row => (
                        <tr
                          key={row.bracket}
                          className="border-b border-ed-rule hover:bg-ed-paper-2/60"
                        >
                          <td className="px-4 py-2 font-mono text-xs font-bold text-ed-navy">
                            {row.bracket} yrs
                          </td>
                          <td className="px-4 py-2 text-xs text-ed-ink-2">
                            {row.stage}
                          </td>
                          <td
                            data-label="Male"
                            className="px-4 py-2 text-right font-mono text-xs tabular-nums"
                          >
                            {fmt(row.male)}
                          </td>
                          <td
                            data-label="Female"
                            className="px-4 py-2 text-right font-mono text-xs tabular-nums"
                          >
                            {fmt(row.female)}
                          </td>
                          <td
                            data-label="Total"
                            className="px-4 py-2 text-right font-mono text-xs font-bold tabular-nums"
                          >
                            {fmt(row.total)} ({row.percent.toFixed(1)}%)
                          </td>
                          <td
                            data-label="M / 100 F"
                            className={`px-4 py-2 text-right font-mono text-xs font-semibold tabular-nums ${
                              row.sexRatio < 100
                                ? 'text-[#be185d]'
                                : 'text-[#0038a8]'
                            }`}
                          >
                            {row.sexRatio.toFixed(1)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ed-navy">
                  Student Enrollment — Pre-School to College (DepEd SY 2024–25
                  &amp; CHED AY 2025–26)
                </h3>
                <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
                  <table className="w-full min-w-[660px] border-collapse text-left">
                    <thead>
                      <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                        <th className="w-[26%] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                          Level
                        </th>
                        <th className="w-24 px-4 py-2 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038a8]">
                          Public
                        </th>
                        <th className="w-24 px-4 py-2 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-[#b45309]">
                          Private
                        </th>
                        <th className="w-24 px-4 py-2 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                          Total
                        </th>
                        <th className="w-24 px-4 py-2 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-navy">
                          Avg / Yr
                        </th>
                        <th className="w-28 px-4 py-2 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                          Period
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {butuanDemographics.studentsByLevel.map(row => (
                        <tr
                          key={row.id}
                          className="border-b border-ed-rule hover:bg-ed-paper-2/60"
                        >
                          <td className="px-4 py-2">
                            <span className="font-display text-sm font-bold text-ed-ink">
                              {row.level}
                            </span>
                            <span className="block text-[11px] text-ed-ink-3">
                              {row.gradesOrScope}
                            </span>
                          </td>
                          <td
                            data-label="Public"
                            className="px-4 py-2 text-right font-mono text-xs tabular-nums"
                          >
                            {fmt(row.publicCount)}
                          </td>
                          <td
                            data-label="Private"
                            className="px-4 py-2 text-right font-mono text-xs tabular-nums"
                          >
                            {fmt(row.privateCount)}
                          </td>
                          <td
                            data-label="Total"
                            className="px-4 py-2 text-right font-mono text-xs font-bold tabular-nums"
                          >
                            {fmt(row.total)}
                          </td>
                          <td
                            data-label="Avg / Yr"
                            className="px-4 py-2 text-right font-mono text-xs font-bold tabular-nums text-ed-navy"
                          >
                            ~{fmt(row.avgPerGrade)}
                          </td>
                          <td
                            data-label="Period"
                            className="px-4 py-2 text-right font-mono text-[11px] text-ed-ink-3"
                          >
                            {row.schoolYear}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-2 text-[11px] text-ed-ink-3">
                  {butuanDemographics.educationMethodologyNote}{' '}
                  {butuanDemographics.tertiaryGenderNote}
                </p>
              </div>
            </div>
          )}
        </Section>
      </div>
    </>
  );
}
