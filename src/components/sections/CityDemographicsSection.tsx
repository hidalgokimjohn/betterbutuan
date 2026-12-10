import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  GraduationCap,
  MapPin,
  TrendingDown,
  TrendingUp,
  Users,
} from 'lucide-react';
import Section from '../ui/Section';
import { butuanDemographics } from '../../data/butuanDemographics';
import { handleRowClick, handleRowKeyDown } from '../../lib/tableRow';

type StatsTab = 'overview' | 'pyramid' | 'students' | 'economy';
type StudentMetric = 'per-grade' | 'total';

const fmt = (n: number) => n.toLocaleString('en-PH');

/** Pyramid cohorts ordered oldest (top) to youngest (bottom) per UN/PSA convention */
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

export default function CityDemographicsSection() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<StatsTab>('overview');
  const [studentMetric, setStudentMetric] = useState<StudentMetric>('per-grade');

  const male = butuanDemographics.sexDistribution[0];
  const female = butuanDemographics.sexDistribution[1];
  const { economy, poverty, civicScorecard } = butuanDemographics;

  return (
    <Section>
      {/* Header + Compact 4-Tab Switcher */}
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-ed-rule pb-3 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ed-navy">
            01 <span className="text-ed-ink-4">·</span>{' '}
            <span className="text-ed-ink-3">City Statistics &amp; Data Story</span>
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-ed-ink md:text-2xl">
            People, Students, Economy &amp; Civic Pulse
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Butuan City statistical views"
          className="flex flex-wrap gap-1.5"
        >
          {(
            [
              {
                id: 'overview',
                label: 'Overview & Story',
                icon: <BarChart3 className="h-3.5 w-3.5" />,
              },
              {
                id: 'pyramid',
                label: 'Age Pyramid',
                icon: <Users className="h-3.5 w-3.5" />,
              },
              {
                id: 'students',
                label: 'Students',
                icon: <GraduationCap className="h-3.5 w-3.5" />,
              },
              {
                id: 'economy',
                label: 'Economy & Civic',
                icon: <TrendingUp className="h-3.5 w-3.5" />,
              },
            ] as const
          ).map(tab => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  active
                    ? 'border-ed-navy bg-ed-navy text-white'
                    : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy/50 hover:bg-ed-paper-2 hover:text-ed-ink'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: OVERVIEW & DATA STORY */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {/* Card 1: Male vs. Female & Growth Pace */}
            <div className="flex flex-col justify-between border border-ed-rule bg-ed-paper p-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-navy">
                    Male &amp; Female
                  </span>
                  <span className="font-mono text-[10px] text-ed-ink-3">
                    PSA 2020 CPH · n={fmt(butuanDemographics.population2020Household)}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="border-l-2 border-[#0a44bd] pl-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ed-ink-3">
                      Male
                    </p>
                    <p className="font-display text-lg font-bold text-ed-ink">
                      {fmt(male.count)}
                    </p>
                    <p className="font-mono text-xs font-semibold text-[#0a44bd]">
                      {male.percent.toFixed(2)}%
                    </p>
                  </div>
                  <div className="border-l-2 border-[#be185d] pl-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ed-ink-3">
                      Female
                    </p>
                    <p className="font-display text-lg font-bold text-ed-ink">
                      {fmt(female.count)}
                    </p>
                    <p className="font-mono text-xs font-semibold text-[#be185d]">
                      {female.percent.toFixed(2)}%
                    </p>
                  </div>
                </div>

                {/* Dual proportional bar with 50% parity marker */}
                <div className="relative mt-3">
                  <div
                    className="flex h-3 w-full overflow-hidden bg-ed-paper-2"
                    aria-label={`Male ${male.percent}%, Female ${female.percent}%`}
                  >
                    <div
                      className="h-full bg-[#0a44bd]"
                      style={{ width: `${male.percent}%` }}
                    />
                    <div
                      className="h-full bg-[#be185d]"
                      style={{ width: `${female.percent}%` }}
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    title="50% parity mark"
                    className="pointer-events-none absolute top-[-2px] bottom-[-2px] left-1/2 w-[1.5px] -translate-x-1/2 bg-ed-ink"
                  />
                </div>
                <p className="mt-1.5 text-[11px] leading-snug text-ed-ink-3">
                  Nearly 50/50 overall (<strong>102.8</strong> M per 100 F),
                  flipping to a female majority from age 50 onward.
                </p>

                <dl className="mt-3 space-y-1.5 border-t border-ed-rule pt-3 text-xs">
                  <div className="flex items-center justify-between">
                    <dt className="text-ed-ink-3">2024 POPCEN Total</dt>
                    <dd className="font-mono font-semibold text-ed-navy">
                      {fmt(butuanDemographics.population2024)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-ed-ink-3">Annual Growth (2020–24)</dt>
                    <dd className="font-mono font-semibold text-ed-ink">
                      +{butuanDemographics.apgr2020To2024Pct.toFixed(2)}%/yr{' '}
                      <span className="font-normal text-ed-ink-3">
                        (was +{butuanDemographics.apgr2015To2020Pct}%/yr)
                      </span>
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-ed-ink-3">Households (2020)</dt>
                    <dd className="font-mono font-semibold text-ed-ink">
                      {fmt(butuanDemographics.households2020)}{' '}
                      <span className="font-normal text-ed-ink-3">
                        ({butuanDemographics.avgHouseholdSize2020}/HH)
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-3.5 border-t border-ed-rule pt-2.5">
                <Link
                  to="/barangays"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-ed-navy no-underline hover:underline"
                >
                  <MapPin className="h-3 w-3" />
                  Map population across 86 barangays
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {/* Card 2: Youth to Older & Dependency Ratio */}
            <div className="flex flex-col justify-between border border-ed-rule bg-ed-paper p-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-navy">
                    Youth to Older
                  </span>
                  <span className="font-mono text-[10px] text-ed-ink-3">
                    Median Age: {butuanDemographics.medianAge2020} yrs
                  </span>
                </div>

                {/* 3-segment proportional bar */}
                <div
                  className="mt-3 flex h-3 w-full overflow-hidden bg-ed-paper-2"
                  aria-label="Age group distribution: 0-14, 15-64, 65+"
                >
                  <div
                    className="h-full bg-[#0284c7]"
                    style={{
                      width: `${butuanDemographics.broadAgeGroups[0].percent}%`,
                    }}
                  />
                  <div
                    className="h-full bg-[#0a44bd]"
                    style={{
                      width: `${butuanDemographics.broadAgeGroups[1].percent}%`,
                    }}
                  />
                  <div
                    className="h-full bg-[#d97706]"
                    style={{
                      width: `${butuanDemographics.broadAgeGroups[2].percent}%`,
                    }}
                  />
                </div>

                <div className="mt-3 space-y-2">
                  {butuanDemographics.broadAgeGroups.map((group, idx) => {
                    const dotColors = [
                      'bg-[#0284c7]',
                      'bg-[#0a44bd]',
                      'bg-[#d97706]',
                    ];
                    return (
                      <div
                        key={group.id}
                        className="flex items-center justify-between gap-2 border-b border-ed-rule/70 pb-1.5 last:border-b-0 last:pb-0"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`h-2.5 w-2.5 shrink-0 ${dotColors[idx]}`}
                          />
                          <p className="text-xs font-semibold text-ed-ink">
                            {group.label}{' '}
                            <span className="font-mono text-[11px] font-normal text-ed-ink-3">
                              ({group.range})
                            </span>
                          </p>
                        </div>
                        <div className="text-right font-mono">
                          <span className="text-xs font-bold text-ed-ink">
                            {fmt(group.count)}
                          </span>
                          <span className="ml-1.5 text-[11px] text-ed-ink-3">
                            {group.percent.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-ed-rule pt-3">
                  <div className="bg-ed-paper-2 px-2.5 py-2">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ed-ink-3">
                      Dependency Ratio
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-bold text-ed-navy">
                      {butuanDemographics.dependencyRatioTotal} / 100
                    </p>
                    <p className="text-[10px] text-ed-ink-3">
                      {butuanDemographics.dependencyRatioYoung} young ·{' '}
                      {butuanDemographics.dependencyRatioOld} seniors
                    </p>
                  </div>
                  <div className="bg-ed-paper-2 px-2.5 py-2">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ed-ink-3">
                      Under 30 vs. 60+
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-bold text-ed-ink">
                      {butuanDemographics.under30Pct}% vs.{' '}
                      {butuanDemographics.age60PlusPct.toFixed(1)}%
                    </p>
                    <p className="text-[10px] text-ed-ink-3">
                      {fmt(butuanDemographics.under30Count)} vs.{' '}
                      {fmt(butuanDemographics.age60PlusCount)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3.5 border-t border-ed-rule pt-2.5">
                <button
                  type="button"
                  onClick={() => setActiveTab('pyramid')}
                  className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-semibold text-ed-navy hover:underline"
                >
                  Open 0–80+ population pyramid
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* Card 3: Students (Pre-School to College) — Fair Per-Grade Normalization */}
            <div className="flex flex-col justify-between border border-ed-rule bg-ed-paper p-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-navy">
                    Students (Pre-School–College)
                  </span>
                  <div className="inline-flex border border-ed-rule bg-ed-paper-2 p-0.5 font-mono text-[10px]">
                    <button
                      type="button"
                      onClick={() => setStudentMetric('per-grade')}
                      className={`cursor-pointer px-1.5 py-0.5 font-semibold transition-colors ${
                        studentMetric === 'per-grade'
                          ? 'bg-ed-navy text-white'
                          : 'text-ed-ink-3 hover:text-ed-ink'
                      }`}
                    >
                      Avg/Yr
                    </button>
                    <button
                      type="button"
                      onClick={() => setStudentMetric('total')}
                      className={`cursor-pointer px-1.5 py-0.5 font-semibold transition-colors ${
                        studentMetric === 'total'
                          ? 'bg-ed-navy text-white'
                          : 'text-ed-ink-3 hover:text-ed-ink'
                      }`}
                    >
                      Total
                    </button>
                  </div>
                </div>

                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <p className="font-display text-xl font-bold text-ed-ink">
                    {fmt(butuanDemographics.combinedStudentsTotal)}
                  </p>
                  <span className="font-mono text-[10px] text-ed-ink-3">
                    {studentMetric === 'per-grade'
                      ? 'Normalized per grade-year'
                      : 'Raw tier headcount'}
                  </span>
                </div>

                {/* 5-level bars (correctly normalized by grade span by default) */}
                <div className="mt-2.5 space-y-2">
                  {butuanDemographics.studentsByLevel.map(item => {
                    const value =
                      studentMetric === 'per-grade'
                        ? item.avgPerGrade
                        : item.total;
                    const maxVal =
                      studentMetric === 'per-grade'
                        ? maxStudentPerGrade
                        : maxStudentTotal;
                    const widthPct = (value / maxVal) * 100;
                    return (
                      <div key={item.id}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-ed-ink">
                            {item.shortLabel}{' '}
                            <span className="font-mono text-[10px] text-ed-ink-3">
                              ({item.gradeSpanYears}yr)
                            </span>
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-ed-ink">
                            {studentMetric === 'per-grade'
                              ? `~${fmt(item.avgPerGrade)}/yr`
                              : fmt(item.total)}
                            <span className="ml-1.5 text-[10px] font-normal text-ed-ink-3">
                              ({item.publicSharePct.toFixed(0)}% pub)
                            </span>
                          </span>
                        </div>
                        <div className="mt-1 h-2 w-full bg-ed-paper-2">
                          <div
                            className="flex h-full overflow-hidden transition-all duration-300"
                            style={{ width: `${widthPct}%` }}
                          >
                            <div
                              className="h-full bg-[#0a44bd]"
                              style={{ width: `${item.publicSharePct}%` }}
                              title={`Public: ${fmt(item.publicCount)} (${item.publicSharePct}%)`}
                            />
                            <div
                              className="h-full bg-[#f59e0b]"
                              style={{ width: `${item.privateSharePct}%` }}
                              title={`Private: ${fmt(item.privateCount)} (${item.privateSharePct}%)`}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-ed-ink-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 bg-[#0a44bd]" /> Public
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 bg-[#f59e0b]" /> Private
                    </span>
                  </div>
                  <span>Literacy: {butuanDemographics.literacyRatePct}%</span>
                </div>
              </div>

              <div className="mt-3 border-t border-ed-rule pt-2.5">
                <button
                  type="button"
                  onClick={() => setActiveTab('students')}
                  className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-semibold text-ed-navy hover:underline"
                >
                  Full public vs. private breakdown
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>

          {/* COMPACT 4-KPI ECONOMY, POVERTY & CIVIC PULSE BAR */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <button
              type="button"
              onClick={() => setActiveTab('economy')}
              className="group cursor-pointer border border-ed-rule bg-ed-paper p-3.5 text-left transition-colors hover:border-ed-navy hover:bg-ed-paper-2/60"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink-3">
                  2024 City GDP (PSA)
                </span>
                <span className="font-mono text-[10px] font-bold text-[#15803d]">
                  +{economy.gdpGrowth2024Pct}%
                </span>
              </div>
              <p className="mt-1 font-display text-lg font-bold text-ed-ink group-hover:text-ed-navy">
                ₱{economy.gdp2024Billions}B
              </p>
              <p className="mt-0.5 text-[11px] text-ed-ink-3">
                {economy.shareOfCaragaPct}% of Caraga · 74% Services
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('economy')}
              className="group cursor-pointer border border-ed-rule bg-ed-paper p-3.5 text-left transition-colors hover:border-ed-navy hover:bg-ed-paper-2/60"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink-3">
                  Family Poverty (PSA)
                </span>
                <span className="inline-flex items-center gap-0.5 font-mono text-[10px] font-bold text-[#15803d]">
                  <TrendingDown className="h-3 w-3" />
                  10.4 pts
                </span>
              </div>
              <p className="mt-1 font-display text-lg font-bold text-ed-ink group-hover:text-ed-navy">
                12.2%{' '}
                <span className="font-mono text-xs font-normal text-ed-ink-3">
                  (2023)
                </span>
              </p>
              <p className="mt-0.5 text-[11px] text-ed-ink-3">
                Down from 22.6% (8,760 families lifted)
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('economy')}
              className="group cursor-pointer border border-ed-rule bg-ed-paper p-3.5 text-left transition-colors hover:border-ed-navy hover:bg-ed-paper-2/60"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink-3">
                  DTI HUC Rank (2024)
                </span>
                <span className="font-mono text-[10px] font-bold text-ed-navy">
                  ↑12 spots
                </span>
              </div>
              <p className="mt-1 font-display text-lg font-bold text-ed-ink group-hover:text-ed-navy">
                #17{' '}
                <span className="font-mono text-xs font-normal text-ed-ink-3">
                  of 33 HUCs
                </span>
              </p>
              <p className="mt-0.5 text-[11px] text-ed-ink-3">
                5th Most Improved HUC nationwide
              </p>
            </button>

            <Link
              to="/barangays"
              className="group border border-ed-rule bg-ed-paper p-3.5 text-left no-underline transition-colors hover:border-ed-navy hover:bg-ed-paper-2/60"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink-3">
                  2025 Voter Turnout
                </span>
                <span className="font-mono text-[10px] font-bold text-ed-navy">
                  COMELEC
                </span>
              </div>
              <p className="mt-1 font-display text-lg font-bold text-ed-ink group-hover:text-ed-navy">
                {butuanDemographics.voterTurnout2025Pct}%
              </p>
              <p className="mt-0.5 text-[11px] text-ed-ink-3">
                {fmt(butuanDemographics.actualVoters2025)} of{' '}
                {fmt(butuanDemographics.registeredVoters2025)} voters
              </p>
            </Link>
          </div>

          {/* DATA STORY STRIP — Plain-Language Statistical Takeaways */}
          <div className="border border-ed-rule bg-ed-paper-2 p-4">
            <div className="mb-3 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ed-navy">
              <BookOpen className="h-3.5 w-3.5" />
              What the Numbers Tell Us About Butuan
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
              {butuanDemographics.dataStories.map(story => (
                <article
                  key={story.id}
                  className="flex flex-col justify-between border border-ed-rule bg-ed-paper p-3.5"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ed-navy">
                        {story.kicker}
                      </span>
                      <span className="font-mono text-sm font-black text-ed-ink">
                        {story.stat}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-sm font-bold leading-snug text-ed-ink">
                      {story.headline}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ed-ink-2">
                      {story.body}
                    </p>
                  </div>
                  <p className="mt-2.5 border-t border-ed-rule/70 pt-1.5 font-mono text-[10px] text-ed-ink-3">
                    {story.statLabel}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TRUE BACK-TO-BACK POPULATION PYRAMID (UN/PSA STANDARD) */}
      {activeTab === 'pyramid' && (
        <div className="space-y-4">
          <div className="border border-ed-rule bg-ed-paper p-4">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2 border-b border-ed-rule pb-2.5">
              <div>
                <h3 className="font-display text-base font-bold text-ed-ink">
                  Butuan City Population Pyramid by Sex (PSA 2020 CPH)
                </h3>
                <p className="mt-0.5 text-xs text-ed-ink-2">
                  Ordered oldest (top) to youngest (bottom) on a symmetric scale
                  (max 39,338). Notice the{' '}
                  <strong>narrowing 0–9 base</strong> (matching household size
                  falling from 4.70 to 4.15) and the{' '}
                  <strong>age-50 sex ratio crossover</strong>.
                </p>
              </div>
              <div className="flex items-center gap-4 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0a44bd]">
                  <span className="h-2.5 w-2.5 bg-[#0a44bd]" /> Male (
                  {fmt(male.count)})
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#be185d]">
                  <span className="h-2.5 w-2.5 bg-[#be185d]" /> Female (
                  {fmt(female.count)})
                </span>
              </div>
            </div>

            {/* Symmetric Diverging Pyramid Chart */}
            <div className="space-y-1.5">
              <div className="grid grid-cols-[1fr_64px_1fr] items-center gap-2 pb-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink-3 sm:grid-cols-[1fr_72px_1fr_92px]">
                <div className="text-right text-[#0a44bd]">← Male</div>
                <div className="text-center">Age</div>
                <div className="text-left text-[#be185d]">Female →</div>
                <div className="hidden text-right sm:block">M / 100 F</div>
              </div>

              {pyramidBrackets.map(row => {
                const maleWidth = (row.male / maxCohortSex) * 100;
                const femaleWidth = (row.female / maxCohortSex) * 100;
                const femaleLeads = row.sexRatio < 100;
                return (
                  <div
                    key={row.bracket}
                    className="grid grid-cols-[1fr_64px_1fr] items-center gap-2 sm:grid-cols-[1fr_72px_1fr_92px]"
                  >
                    <div className="flex items-center justify-end gap-1.5">
                      <span className="hidden font-mono text-[10px] text-ed-ink-3 md:inline">
                        {fmt(row.male)}
                      </span>
                      <div className="flex h-5 flex-1 justify-end bg-ed-paper-2">
                        <div
                          className="h-full bg-[#0a44bd] transition-all"
                          style={{ width: `${maleWidth}%` }}
                          title={`${row.bracket} yrs Male: ${fmt(row.male)}`}
                        />
                      </div>
                    </div>

                    <div className="text-center font-mono text-xs font-bold text-ed-ink">
                      {row.bracket}
                    </div>

                    <div className="flex items-center justify-start gap-1.5">
                      <div className="flex h-5 flex-1 justify-start bg-ed-paper-2">
                        <div
                          className="h-full bg-[#be185d] transition-all"
                          style={{ width: `${femaleWidth}%` }}
                          title={`${row.bracket} yrs Female: ${fmt(row.female)}`}
                        />
                      </div>
                      <span className="hidden font-mono text-[10px] text-ed-ink-3 md:inline">
                        {fmt(row.female)}
                      </span>
                    </div>

                    <div className="hidden text-right font-mono text-[11px] sm:block">
                      <span
                        className={`inline-block px-1.5 py-0.5 font-semibold ${
                          femaleLeads
                            ? 'bg-[#be185d]/10 text-[#be185d]'
                            : 'bg-[#0a44bd]/10 text-[#0a44bd]'
                        }`}
                      >
                        {row.sexRatio.toFixed(1)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
            <table className="w-full min-w-[660px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                  <th className="w-24 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Age Group
                  </th>
                  <th className="px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Cohort
                  </th>
                  <th className="w-24 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0a44bd]">
                    Male
                  </th>
                  <th className="w-24 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-[#be185d]">
                    Female
                  </th>
                  <th className="w-28 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Total (%)
                  </th>
                  <th className="w-28 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    M / 100 F
                  </th>
                </tr>
              </thead>
              <tbody>
                {butuanDemographics.ageBrackets.map(row => (
                  <tr
                    key={row.bracket}
                    className="border-b border-ed-rule transition-colors hover:bg-ed-paper-2/70"
                  >
                    <td className="px-4 py-2 font-mono text-xs font-bold text-ed-navy">
                      {row.bracket} yrs
                    </td>
                    <td className="px-4 py-2 text-xs text-ed-ink-2">
                      {row.stage}
                    </td>
                    <td
                      data-label="Male"
                      className="px-4 py-2 text-right font-mono text-xs text-ed-ink"
                    >
                      {fmt(row.male)}
                    </td>
                    <td
                      data-label="Female"
                      className="px-4 py-2 text-right font-mono text-xs text-ed-ink"
                    >
                      {fmt(row.female)}
                    </td>
                    <td
                      data-label="Total"
                      className="px-4 py-2 text-right font-mono text-xs font-bold text-ed-ink"
                    >
                      {fmt(row.total)}{' '}
                      <span className="font-normal text-ed-ink-3">
                        ({row.percent.toFixed(1)}%)
                      </span>
                    </td>
                    <td
                      data-label="Sex Ratio"
                      className={`px-4 py-2 text-right font-mono text-xs font-semibold ${
                        row.sexRatio < 100 ? 'text-[#be185d]' : 'text-[#0a44bd]'
                      }`}
                    >
                      {row.sexRatio.toFixed(1)}
                    </td>
                  </tr>
                ))}
                <tr className="border-t-2 border-ed-ink bg-ed-paper-2 font-mono text-xs font-bold text-ed-ink">
                  <td className="px-4 py-2.5">All Ages</td>
                  <td className="px-4 py-2.5 font-sans font-semibold text-ed-ink-2">
                    Household Pop. (2020 CPH; +
                    {fmt(butuanDemographics.population2020Institutional)}{' '}
                    institutional ={' '}
                    {fmt(butuanDemographics.population2020Total)})
                  </td>
                  <td
                    data-label="Male"
                    className="px-4 py-2.5 text-right text-[#0a44bd]"
                  >
                    {fmt(male.count)}
                  </td>
                  <td
                    data-label="Female"
                    className="px-4 py-2.5 text-right text-[#be185d]"
                  >
                    {fmt(female.count)}
                  </td>
                  <td data-label="Total" className="px-4 py-2.5 text-right">
                    {fmt(butuanDemographics.population2020Household)} (100%)
                  </td>
                  <td
                    data-label="Sex Ratio"
                    className="px-4 py-2.5 text-right text-ed-navy"
                  >
                    {butuanDemographics.sexRatioMalesPer100Females}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: STUDENTS (PRE-SCHOOL TO COLLEGE) — NORMALIZED + SECTOR SHIFT */}
      {activeTab === 'students' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ed-ink-2">
            <span>
              <strong>Statistical note:</strong> Each education tier spans a
              different number of grade levels (1 yr in Pre-School vs. 6 yrs in
              Elementary). Comparing <strong>Avg / Grade-Year</strong> shows a
              remarkably steady ~7,500–7,800 learners per grade from Elementary
              through College.
            </span>
            <div className="flex items-center gap-3 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 bg-[#0a44bd]" /> Public (
                {fmt(butuanDemographics.combinedStudentsPublic)})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 bg-[#f59e0b]" /> Private (
                {fmt(butuanDemographics.combinedStudentsPrivate)})
              </span>
            </div>
          </div>

          <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
            <table className="w-full min-w-[740px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                  <th className="w-[23%] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Education Level
                  </th>
                  <th className="w-24 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0a44bd]">
                    Public
                  </th>
                  <th className="w-24 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-[#b45309]">
                    Private
                  </th>
                  <th className="w-24 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Total
                  </th>
                  <th className="w-24 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-navy">
                    Avg / Yr
                  </th>
                  <th className="px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Public → Private Shift
                  </th>
                  <th className="w-28 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Period
                  </th>
                </tr>
              </thead>
              <tbody>
                {butuanDemographics.studentsByLevel.map(row => (
                  <tr
                    key={row.id}
                    className="border-b border-ed-rule transition-colors hover:bg-ed-paper-2/70"
                  >
                    <td className="px-4 py-2.5">
                      <p className="font-display text-sm font-bold text-ed-ink">
                        {row.level}
                      </p>
                      <p className="text-[11px] text-ed-ink-3">
                        {row.gradesOrScope}
                      </p>
                    </td>
                    <td
                      data-label="Public"
                      className="px-4 py-2.5 text-right font-mono text-xs text-ed-ink"
                    >
                      {fmt(row.publicCount)}
                    </td>
                    <td
                      data-label="Private"
                      className="px-4 py-2.5 text-right font-mono text-xs text-ed-ink"
                    >
                      {fmt(row.privateCount)}
                    </td>
                    <td
                      data-label="Total"
                      className="px-4 py-2.5 text-right font-mono text-xs font-bold text-ed-ink"
                    >
                      {fmt(row.total)}
                    </td>
                    <td
                      data-label="Avg / Grade-Yr"
                      className="px-4 py-2.5 text-right font-mono text-xs font-bold text-ed-navy"
                    >
                      ~{fmt(row.avgPerGrade)}
                    </td>
                    <td data-label="Sector Split" className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="flex h-2.5 flex-1 overflow-hidden bg-ed-paper-2">
                          <div
                            className="h-full bg-[#0a44bd]"
                            style={{ width: `${row.publicSharePct}%` }}
                          />
                          <div
                            className="h-full bg-[#f59e0b]"
                            style={{ width: `${row.privateSharePct}%` }}
                          />
                        </div>
                        <span className="w-20 text-right font-mono text-[11px] text-ed-ink-3">
                          {row.publicSharePct.toFixed(1)}% pub
                        </span>
                      </div>
                    </td>
                    <td
                      data-label="Period"
                      className="px-4 py-2.5 text-right font-mono text-[11px] text-ed-ink-3"
                    >
                      {row.schoolYear}
                    </td>
                  </tr>
                ))}

                <tr className="border-b border-ed-rule bg-ed-paper-2/60 font-mono text-xs">
                  <td className="px-4 py-2 font-sans font-semibold text-ed-ink-2">
                    Basic Education Subtotal (13 grades)
                  </td>
                  <td
                    data-label="Public"
                    className="px-4 py-2 text-right font-semibold text-ed-ink"
                  >
                    {fmt(butuanDemographics.basicEducationPublic)}
                  </td>
                  <td
                    data-label="Private"
                    className="px-4 py-2 text-right font-semibold text-ed-ink"
                  >
                    {fmt(butuanDemographics.basicEducationPrivate)}
                  </td>
                  <td
                    data-label="Total"
                    className="px-4 py-2 text-right font-bold text-ed-ink"
                  >
                    {fmt(butuanDemographics.basicEducationTotal)}
                  </td>
                  <td
                    data-label="Avg / Grade-Yr"
                    className="px-4 py-2 text-right font-semibold text-ed-navy"
                  >
                    ~{fmt(Math.round(butuanDemographics.basicEducationTotal / 13))}
                  </td>
                  <td
                    data-label="Sector Split"
                    className="px-4 py-2 text-[11px] text-ed-ink-3"
                  >
                    88.7% public · 11.3% private
                  </td>
                  <td
                    data-label="Period"
                    className="px-4 py-2 text-right text-[11px] text-ed-ink-3"
                  >
                    SY 2024–2025
                  </td>
                </tr>

                <tr className="border-t-2 border-ed-ink bg-ed-paper-2 font-mono text-xs font-bold text-ed-ink">
                  <td className="px-4 py-2.5 font-sans">
                    Combined Across Latest Reports
                  </td>
                  <td
                    data-label="Public"
                    className="px-4 py-2.5 text-right text-[#0a44bd]"
                  >
                    {fmt(butuanDemographics.combinedStudentsPublic)}
                  </td>
                  <td
                    data-label="Private"
                    className="px-4 py-2.5 text-right text-[#b45309]"
                  >
                    {fmt(butuanDemographics.combinedStudentsPrivate)}
                  </td>
                  <td
                    data-label="Total"
                    className="px-4 py-2.5 text-right text-ed-navy"
                  >
                    {fmt(butuanDemographics.combinedStudentsTotal)}
                  </td>
                  <td
                    data-label="Avg / Grade-Yr"
                    className="px-4 py-2.5 text-right text-ed-ink-3"
                  >
                    —
                  </td>
                  <td
                    data-label="Sector Split"
                    className="px-4 py-2.5 text-[11px] font-normal text-ed-ink-3"
                  >
                    76.9% public · 23.1% private
                  </td>
                  <td
                    data-label="Period"
                    className="px-4 py-2.5 text-right text-[11px] font-normal text-ed-ink-3"
                  >
                    SY 24–25 / AY 25–26
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="space-y-1 border-l-2 border-ed-navy bg-ed-paper-2 px-3.5 py-2.5 text-[11px] leading-relaxed text-ed-ink-2">
            <p>
              <strong>Methodology &amp; Scope:</strong>{' '}
              {butuanDemographics.educationMethodologyNote}
            </p>
            <p>
              <strong>Tertiary Gender Split:</strong>{' '}
              {butuanDemographics.tertiaryGenderNote}
            </p>
          </div>
        </div>
      )}

      {/* TAB 4: ECONOMY, POVERTY & CIVIC HEALTH */}
      {activeTab === 'economy' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Left Card: PSA 2024 Economy & Sector Composition */}
            <div className="flex flex-col justify-between border border-ed-rule bg-ed-paper p-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-navy">
                    City Economy (PSA 2024 PPA)
                  </span>
                  <span className="bg-[#15803d]/10 px-2 py-0.5 font-mono text-[11px] font-bold text-[#15803d]">
                    +{economy.gdpGrowth2024Pct}% in 2024
                  </span>
                </div>

                <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-display text-2xl font-bold text-ed-ink">
                      ₱{economy.gdp2024Billions} Billion
                    </p>
                    <p className="text-xs text-ed-ink-2">
                      <strong>{economy.shareOfCaragaPct}%</strong> of Caraga
                      Region’s ₱{economy.caragaGrdp2024Billions}B economy ·
                      accelerated from +{economy.gdpGrowth2023Pct}% (2023)
                    </p>
                  </div>
                  <div className="bg-ed-paper-2 px-2.5 py-1.5 text-right font-mono">
                    <p className="text-[10px] uppercase text-ed-ink-3">
                      Per Resident
                    </p>
                    <p className="text-xs font-bold text-ed-navy">
                      ₱{fmt(economy.impliedPerCapita2024Php)}
                    </p>
                  </div>
                </div>

                {/* 3-sector proportional bar */}
                <div
                  className="mt-3.5 flex h-3.5 w-full overflow-hidden bg-ed-paper-2"
                  aria-label="Economic sector shares: Services 74.0%, Industry 23.7%, Agriculture 2.4%"
                >
                  {economy.sectors.map(sec => (
                    <div
                      key={sec.id}
                      className="h-full"
                      style={{
                        width: `${sec.sharePct}%`,
                        backgroundColor: sec.color,
                      }}
                      title={`${sec.name}: ${sec.sharePct}%`}
                    />
                  ))}
                </div>

                <div className="mt-3 space-y-2.5">
                  {economy.sectors.map(sec => (
                    <div
                      key={sec.id}
                      className="border-b border-ed-rule/70 pb-2 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-xs font-bold text-ed-ink">
                          <span
                            className="h-2.5 w-2.5 shrink-0"
                            style={{ backgroundColor: sec.color }}
                          />
                          {sec.name}
                        </span>
                        <span className="font-mono text-xs font-bold text-ed-ink">
                          {sec.sharePct.toFixed(1)}%
                        </span>
                      </div>
                      <p className="mt-0.5 pl-4 text-[11px] text-ed-ink-3">
                        {sec.drivers}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-3 border-t border-ed-rule pt-2.5 text-[11px] text-ed-ink-3">
                {economy.roundingNote}
              </p>
            </div>

            {/* Right Card: PSA Official Poverty Reduction (2021 -> 2023) */}
            <div className="flex flex-col justify-between border border-ed-rule bg-ed-paper p-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-navy">
                    Poverty Reduction (PSA 2021 → 2023)
                  </span>
                  <div className="flex items-center gap-2.5 font-mono text-[10px]">
                    <span className="inline-flex items-center gap-1 text-ed-ink-3">
                      <span className="h-2 w-2 bg-[#94a3b8]" /> 2021
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#15803d]">
                      <span className="h-2 w-2 bg-[#15803d]" /> 2023
                    </span>
                  </div>
                </div>

                <div className="mt-3 space-y-3">
                  {poverty.comparisons.map(item => (
                    <div key={item.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-1 text-xs">
                        <span className="font-semibold text-ed-ink">
                          {item.label}
                        </span>
                        <span className="font-mono text-[11px]">
                          <span className="text-ed-ink-3 line-through">
                            {item.pct2021}%
                          </span>{' '}
                          →{' '}
                          <strong className="text-[#15803d]">
                            {item.pct2023}%
                          </strong>{' '}
                          <span className="text-[10px] text-ed-ink-3">
                            ({fmt(item.count2023)} {item.unit})
                          </span>
                        </span>
                      </div>
                      {/* Paired horizontal before/after bars on common 0..max baseline */}
                      <div className="mt-1 space-y-1">
                        <div className="h-2 w-full bg-ed-paper-2">
                          <div
                            className="h-full bg-[#94a3b8]"
                            style={{
                              width: `${(item.pct2021 / maxPovertyPct) * 100}%`,
                            }}
                            title={`2021: ${item.pct2021}% (${fmt(item.count2021)} ${item.unit})`}
                          />
                        </div>
                        <div className="h-2 w-full bg-ed-paper-2">
                          <div
                            className="h-full bg-[#15803d]"
                            style={{
                              width: `${(item.pct2023 / maxPovertyPct) * 100}%`,
                            }}
                            title={`2023: ${item.pct2023}% (${fmt(item.count2023)} ${item.unit})`}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3.5 border-t border-ed-rule pt-2.5 text-[11px] leading-relaxed text-ed-ink-2">
                <strong>What the 2023 PSA threshold means:</strong> A family of
                5 in Butuan needed at least{' '}
                <strong>₱{fmt(poverty.familyOf5MonthlyPoverty2023Php)}/mo</strong>{' '}
                (₱{fmt(poverty.perCapitaThreshold2023Php)}/person/yr) for basic
                food &amp; non-food needs, and{' '}
                <strong>₱{fmt(poverty.familyOf5MonthlyFood2023Php)}/mo</strong>{' '}
                for food alone.
              </div>
            </div>
          </div>

          {/* Civic, Fiscal & Competitiveness Scorecard Table */}
          <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                  <th className="w-[24%] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Civic Indicator
                  </th>
                  <th className="w-[22%] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-navy">
                    Latest Official Figure
                  </th>
                  <th className="px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Trend &amp; Context
                  </th>
                  <th className="w-40 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Gov’t Source
                  </th>
                </tr>
              </thead>
              <tbody>
                {civicScorecard.map(row => (
                  <tr
                    key={row.id}
                    role={row.linkTo ? 'link' : undefined}
                    tabIndex={row.linkTo ? 0 : undefined}
                    onClick={
                      row.linkTo
                        ? e => handleRowClick(e, () => navigate(row.linkTo!))
                        : undefined
                    }
                    onKeyDown={
                      row.linkTo
                        ? e => handleRowKeyDown(e, () => navigate(row.linkTo!))
                        : undefined
                    }
                    className={`border-b border-ed-rule transition-colors ${
                      row.linkTo
                        ? 'cursor-pointer hover:bg-ed-paper-2/80'
                        : 'hover:bg-ed-paper-2/50'
                    }`}
                  >
                    <td className="px-4 py-2.5 font-display text-sm font-bold text-ed-ink">
                      {row.linkTo ? (
                        <Link
                          to={row.linkTo}
                          className="text-ed-ink no-underline hover:text-ed-navy hover:underline"
                        >
                          {row.indicator} →
                        </Link>
                      ) : (
                        row.indicator
                      )}
                    </td>
                    <td
                      data-label="Latest"
                      className="px-4 py-2.5 font-mono text-xs font-bold text-ed-navy"
                    >
                      {row.value}
                    </td>
                    <td data-stack-label="Context" className="px-4 py-2.5">
                      <p className="font-mono text-[11px] font-semibold text-ed-ink">
                        {row.trend}
                      </p>
                      <p className="mt-0.5 text-xs text-ed-ink-2">
                        {row.meaning}
                      </p>
                    </td>
                    <td
                      data-label="Source"
                      className="px-4 py-2.5 text-right font-mono text-[11px] text-ed-ink-3"
                    >
                      {row.source}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Compact Official Sources Attribution Strip */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-ed-ink-3">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-mono font-semibold uppercase tracking-wider text-ed-ink-2">
            Official Gov’t Sources:
          </span>
          {butuanDemographics.sources.map((src, i) => (
            <span key={src.label}>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-ed-navy"
              >
                {src.label}
              </a>
              {i < butuanDemographics.sources.length - 1 ? ' · ' : ''}
            </span>
          ))}
        </div>
        <Link
          to="/barangays"
          className="font-mono font-semibold text-ed-navy no-underline hover:underline"
        >
          Interactive Barangay &amp; Voter Map →
        </Link>
      </div>
    </Section>
  );
}
