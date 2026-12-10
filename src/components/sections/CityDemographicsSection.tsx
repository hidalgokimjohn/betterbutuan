import { useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowRight,
  BarChart3,
  GraduationCap,
  MapPin,
  Users,
} from 'lucide-react';
import Section from '../ui/Section';
import { butuanDemographics } from '../../data/butuanDemographics';

type StatsTab = 'overview' | 'age' | 'students';

const fmt = (n: number) => n.toLocaleString('en-PH');

const maxAgeTotal = Math.max(...butuanDemographics.ageBrackets.map(b => b.total));
const maxStudentTotal = Math.max(
  ...butuanDemographics.studentsByLevel.map(s => s.total),
);

export default function CityDemographicsSection() {
  const [activeTab, setActiveTab] = useState<StatsTab>('overview');

  const male = butuanDemographics.sexDistribution[0];
  const female = butuanDemographics.sexDistribution[1];

  return (
    <Section>
      {/* Header + Compact Tab Switcher */}
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-ed-rule pb-3 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ed-navy">
            01 <span className="text-ed-ink-4">·</span>{' '}
            <span className="text-ed-ink-3">City Statistics</span>
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-ed-ink md:text-2xl">
            People, Age &amp; Students of Butuan
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Butuan City demographic views"
          className="flex flex-wrap gap-1.5"
        >
          {(
            [
              {
                id: 'overview',
                label: 'Overview',
                icon: <BarChart3 className="h-3.5 w-3.5" />,
              },
              {
                id: 'age',
                label: 'Age (0–80+)',
                icon: <Users className="h-3.5 w-3.5" />,
              },
              {
                id: 'students',
                label: 'Students (Pre-School–College)',
                icon: <GraduationCap className="h-3.5 w-3.5" />,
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

      {/* TAB 1: COMPACT 3-PILLAR OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Card 1: Male vs. Female */}
          <div className="flex flex-col justify-between border border-ed-rule bg-ed-paper p-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-navy">
                  Male &amp; Female
                </span>
                <span className="font-mono text-[10px] text-ed-ink-3">
                  PSA 2020 CPH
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
                    {male.percent.toFixed(1)}%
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
                    {female.percent.toFixed(1)}%
                  </p>
                </div>
              </div>

              {/* Dual proportional bar */}
              <div
                className="mt-3 flex h-3 w-full overflow-hidden bg-ed-paper-2"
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

              <dl className="mt-3.5 space-y-1.5 border-t border-ed-rule pt-3 text-xs">
                <div className="flex items-center justify-between">
                  <dt className="text-ed-ink-3">Sex Ratio</dt>
                  <dd className="font-mono font-semibold text-ed-ink">
                    {butuanDemographics.sexRatioMalesPer100Females} M / 100 F
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-ed-ink-3">2020 Household Pop.</dt>
                  <dd className="font-mono font-semibold text-ed-ink">
                    {fmt(butuanDemographics.population2020Household)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-ed-ink-3">2024 POPCEN Total</dt>
                  <dd className="font-mono font-semibold text-ed-navy">
                    {fmt(butuanDemographics.population2024)} (+
                    {butuanDemographics.growth2020To2024Pct}%)
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-ed-ink-3">Registered Voters (2025)</dt>
                  <dd className="font-mono font-semibold text-ed-ink">
                    {fmt(butuanDemographics.registeredVoters2025)}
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
                View population across 86 barangays
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* Card 2: Youth to Older */}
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
                      className="flex items-center justify-between gap-2 border-b border-ed-rule/70 pb-2 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-2.5 w-2.5 shrink-0 ${dotColors[idx]}`}
                        />
                        <div>
                          <p className="text-xs font-semibold text-ed-ink">
                            {group.label}{' '}
                            <span className="font-mono text-[11px] font-normal text-ed-ink-3">
                              ({group.range})
                            </span>
                          </p>
                        </div>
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
                    Under Age 30
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-bold text-ed-navy">
                    {fmt(butuanDemographics.under30Count)} (
                    {butuanDemographics.under30Pct}%)
                  </p>
                </div>
                <div className="bg-ed-paper-2 px-2.5 py-2">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ed-ink-3">
                    Seniors (60+)
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-bold text-ed-ink">
                    {fmt(butuanDemographics.age60PlusCount)} (
                    {butuanDemographics.age60PlusPct}%)
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-3.5 border-t border-ed-rule pt-2.5">
              <button
                type="button"
                onClick={() => setActiveTab('age')}
                className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-semibold text-ed-navy hover:underline"
              >
                Full 0–80+ age &amp; sex table
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* Card 3: Students (Pre-School to College) */}
          <div className="flex flex-col justify-between border border-ed-rule bg-ed-paper p-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-navy">
                  Students (Pre-School–College)
                </span>
                <span className="font-mono text-[10px] text-ed-ink-3">
                  DepEd &amp; CHED
                </span>
              </div>

              <div className="mt-2 flex items-baseline justify-between gap-2">
                <p className="font-display text-xl font-bold text-ed-ink">
                  {fmt(butuanDemographics.combinedStudentsTotal)}
                </p>
                <span className="font-mono text-[11px] text-ed-ink-3">
                  {fmt(butuanDemographics.combinedStudentsPublic)} public ·{' '}
                  {fmt(butuanDemographics.combinedStudentsPrivate)} private
                </span>
              </div>

              {/* 5-level mini bars */}
              <div className="mt-3 space-y-2">
                {butuanDemographics.studentsByLevel.map(item => {
                  const widthPct = (item.total / maxStudentTotal) * 100;
                  const pubPct = (item.publicCount / item.total) * 100;
                  return (
                    <div key={item.id}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-ed-ink">
                          {item.shortLabel}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-ed-ink">
                          {fmt(item.total)}
                        </span>
                      </div>
                      <div className="mt-1 h-2 w-full bg-ed-paper-2">
                        <div
                          className="flex h-full overflow-hidden"
                          style={{ width: `${widthPct}%` }}
                        >
                          <div
                            className="h-full bg-[#0a44bd]"
                            style={{ width: `${pubPct}%` }}
                            title={`Public: ${fmt(item.publicCount)}`}
                          />
                          <div
                            className="h-full bg-[#60a5fa]"
                            style={{ width: `${100 - pubPct}%` }}
                            title={`Private: ${fmt(item.privateCount)}`}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-2.5 flex items-center gap-3 font-mono text-[10px] text-ed-ink-3">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 bg-[#0a44bd]" /> Public
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 bg-[#60a5fa]" /> Private
                </span>
              </div>
            </div>

            <div className="mt-3 border-t border-ed-rule pt-2.5">
              <button
                type="button"
                onClick={() => setActiveTab('students')}
                className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-semibold text-ed-navy hover:underline"
              >
                Public vs. private student breakdown
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: FULL AGE DISTRIBUTION (YOUTH TO OLDER) BY SEX */}
      {activeTab === 'age' && (
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ed-ink-2">
            <span>
              Official <strong>PSA 2020 CPH</strong> household population (
              <strong>{fmt(butuanDemographics.population2020Household)}</strong>
              ) across 10-year age cohorts. Over half (
              <strong>{butuanDemographics.under30Pct}%</strong>) are under 30;
              women outnumber men from age 50 onward.
            </span>
            <div className="flex items-center gap-3 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 bg-[#0a44bd]" /> Male (
                {fmt(male.count)})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 bg-[#be185d]" /> Female (
                {fmt(female.count)})
              </span>
            </div>
          </div>

          <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
            <table className="w-full min-w-[660px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                  <th className="w-24 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Age Group
                  </th>
                  <th className="w-36 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Cohort
                  </th>
                  <th className="px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Distribution (Male / Female)
                  </th>
                  <th className="w-24 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Male
                  </th>
                  <th className="w-24 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Female
                  </th>
                  <th className="w-28 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Total (%)
                  </th>
                </tr>
              </thead>
              <tbody>
                {butuanDemographics.ageBrackets.map(row => {
                  const barPct = (row.total / maxAgeTotal) * 100;
                  const maleShare = (row.male / row.total) * 100;
                  return (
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
                      <td data-label="Split" className="px-4 py-2">
                        <div className="h-2.5 w-full bg-ed-paper-2">
                          <div
                            className="flex h-full overflow-hidden"
                            style={{ width: `${barPct}%` }}
                          >
                            <div
                              className="h-full bg-[#0a44bd]"
                              style={{ width: `${maleShare}%` }}
                            />
                            <div
                              className="h-full bg-[#be185d]"
                              style={{ width: `${100 - maleShare}%` }}
                            />
                          </div>
                        </div>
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
                    </tr>
                  );
                })}
                <tr className="border-t-2 border-ed-ink bg-ed-paper-2 font-mono text-xs font-bold text-ed-ink">
                  <td className="px-4 py-2.5">All Ages</td>
                  <td className="px-4 py-2.5 font-sans font-semibold text-ed-ink-2">
                    Household Pop. (2020 CPH)
                  </td>
                  <td data-label="Note" className="px-4 py-2.5 text-[11px] font-normal text-ed-ink-3">
                    2024 POPCEN Total: {fmt(butuanDemographics.population2024)}
                  </td>
                  <td data-label="Male" className="px-4 py-2.5 text-right text-[#0a44bd]">
                    {fmt(male.count)}
                  </td>
                  <td data-label="Female" className="px-4 py-2.5 text-right text-[#be185d]">
                    {fmt(female.count)}
                  </td>
                  <td data-label="Total" className="px-4 py-2.5 text-right">
                    {fmt(butuanDemographics.population2020Household)} (100%)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: STUDENTS (PRE-SCHOOL TO COLLEGE) */}
      {activeTab === 'students' && (
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ed-ink-2">
            <span>
              Official student enrollment from{' '}
              <strong>Pre-School / Kindergarten to College</strong> combining{' '}
              <strong>DepEd SDO Butuan / City Ecological Profile (SY 2024–2025)</strong>{' '}
              and <strong>CHED Caraga Statistical Bulletin (AY 2025–2026)</strong>.
            </span>
            <div className="flex items-center gap-3 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 bg-[#0a44bd]" /> Public (
                {fmt(butuanDemographics.combinedStudentsPublic)})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 bg-[#60a5fa]" /> Private (
                {fmt(butuanDemographics.combinedStudentsPrivate)})
              </span>
            </div>
          </div>

          <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                  <th className="w-[24%] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Education Level
                  </th>
                  <th className="w-24 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Public
                  </th>
                  <th className="w-24 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Private
                  </th>
                  <th className="w-24 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Total
                  </th>
                  <th className="px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Public / Private Mix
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
                      className="px-4 py-2.5 text-right font-mono text-xs font-bold text-ed-navy"
                    >
                      {fmt(row.total)}
                    </td>
                    <td data-label="Public Share" className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="flex h-2.5 flex-1 overflow-hidden bg-ed-paper-2">
                          <div
                            className="h-full bg-[#0a44bd]"
                            style={{ width: `${row.publicSharePct}%` }}
                          />
                          <div
                            className="h-full bg-[#60a5fa]"
                            style={{ width: `${100 - row.publicSharePct}%` }}
                          />
                        </div>
                        <span className="w-16 text-right font-mono text-[11px] text-ed-ink-3">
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
                    Basic Education Subtotal (Pre-School–SHS)
                  </td>
                  <td data-label="Public" className="px-4 py-2 text-right font-semibold text-ed-ink">
                    {fmt(butuanDemographics.basicEducationPublic)}
                  </td>
                  <td data-label="Private" className="px-4 py-2 text-right font-semibold text-ed-ink">
                    {fmt(butuanDemographics.basicEducationPrivate)}
                  </td>
                  <td data-label="Total" className="px-4 py-2 text-right font-bold text-ed-ink">
                    {fmt(butuanDemographics.basicEducationTotal)}
                  </td>
                  <td data-label="Public Share" className="px-4 py-2 text-[11px] text-ed-ink-3">
                    88.7% public · 11.3% private
                  </td>
                  <td data-label="Period" className="px-4 py-2 text-right text-[11px] text-ed-ink-3">
                    SY 2024–2025
                  </td>
                </tr>

                <tr className="border-t-2 border-ed-ink bg-ed-paper-2 font-mono text-xs font-bold text-ed-ink">
                  <td className="px-4 py-2.5 font-sans">
                    Combined Total (Pre-School to College)
                  </td>
                  <td data-label="Public" className="px-4 py-2.5 text-right text-[#0a44bd]">
                    {fmt(butuanDemographics.combinedStudentsPublic)}
                  </td>
                  <td data-label="Private" className="px-4 py-2.5 text-right text-ed-ink">
                    {fmt(butuanDemographics.combinedStudentsPrivate)}
                  </td>
                  <td data-label="Total" className="px-4 py-2.5 text-right text-ed-navy">
                    {fmt(butuanDemographics.combinedStudentsTotal)}
                  </td>
                  <td data-label="Public Share" className="px-4 py-2.5 text-[11px] font-normal text-ed-ink-3">
                    76.9% public · 23.1% private
                  </td>
                  <td data-label="Period" className="px-4 py-2.5 text-right text-[11px] font-normal text-ed-ink-3">
                    Latest Official
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-2.5 text-[11px] leading-relaxed text-ed-ink-3">
            Note: {butuanDemographics.tertiaryGenderNote}
          </p>
        </div>
      )}

      {/* Compact Official Sources Attribution Strip */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-ed-ink-3">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-mono font-semibold uppercase tracking-wider text-ed-ink-2">
            Sources:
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
