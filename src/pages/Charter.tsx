import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageSquareWarning,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import type { CharterIndex } from '../types/charter';
import {
  CHARTER_TOPICS,
  charterOffices,
  feedbackMechanism,
} from '../data/charterOffices';
import { handleRowClick, handleRowKeyDown } from '../lib/tableRow';

const POPULAR_SEARCHES = [
  { label: 'Business Permit', query: 'business permit' },
  { label: 'Birth Certificate', query: 'live birth' },
  { label: 'OSCA / Senior ID', query: 'OSCA' },
  { label: 'PWD ID', query: 'Persons with Disabilities' },
  { label: 'Building Permit', query: 'building permit' },
  { label: 'Real Property Tax', query: 'real property tax' },
];

const isFreeFee = (fee: string) => /^none\b|free/i.test(fee.trim());

export default function Charter() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState<CharterIndex | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [viewMode, setViewMode] = useState<'services' | 'offices'>(
    searchParams.get('view') === 'offices' ? 'offices' : 'services'
  );
  const [scope, setScope] = useState<'external' | 'internal' | 'all'>(
    (searchParams.get('scope') as 'external' | 'internal' | 'all') || 'external'
  );
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedTopic, setSelectedTopic] = useState(
    searchParams.get('topic') || 'All'
  );
  const [selectedDept, setSelectedDept] = useState(
    searchParams.get('dept') || 'All'
  );
  const [selectedClass, setSelectedClass] = useState('All');
  const [freeOnly, setFreeOnly] = useState(false);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/charter-index.json`)
      .then(res => {
        if (!res.ok) throw new Error('Unable to load Citizen’s Charter index.');
        return res.json();
      })
      .then((json: CharterIndex) => setData(json))
      .catch(err =>
        setError(err instanceof Error ? err.message : 'Failed to load data.')
      )
      .finally(() => setLoading(false));
  }, []);

  const updateDeptFilter = (deptSlug: string) => {
    setSelectedDept(deptSlug);
    setSelectedTopic('All');
    setViewMode('services');
    const next = new URLSearchParams(searchParams);
    if (deptSlug === 'All') next.delete('dept');
    else next.set('dept', deptSlug);
    next.delete('view');
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedTopic('All');
    setSelectedDept('All');
    setSelectedClass('All');
    setFreeOnly(false);
    setSearchParams({}, { replace: true });
  };

  const topicCounts = useMemo(() => {
    if (!data) return new Map<string, number>();
    const map = new Map<string, number>();
    for (const s of data.services) {
      if (scope !== 'all' && s.scope !== scope) continue;
      map.set(s.topic, (map.get(s.topic) || 0) + 1);
    }
    return map;
  }, [data, scope]);

  const filteredServices = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    return data.services.filter(s => {
      if (scope !== 'all' && s.scope !== scope) return false;
      if (selectedTopic !== 'All' && s.topic !== selectedTopic) return false;
      if (selectedDept !== 'All' && s.departmentSlug !== selectedDept)
        return false;
      if (selectedClass !== 'All' && s.classification !== selectedClass)
        return false;
      if (freeOnly && !isFreeFee(s.totalFee)) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q) ||
        s.departmentAcronym.toLowerCase().includes(q) ||
        s.topic.toLowerCase().includes(q) ||
        (s.division && s.division.toLowerCase().includes(q)) ||
        s.transactionType.toLowerCase().includes(q)
      );
    });
  }, [data, scope, selectedTopic, selectedDept, selectedClass, freeOnly, query]);

  const hasActiveFilters =
    Boolean(query.trim()) ||
    selectedTopic !== 'All' ||
    selectedDept !== 'All' ||
    selectedClass !== 'All' ||
    freeOnly;

  return (
    <>
      <SEO
        title="Citizen’s Charter 2026 (All 302 Services)"
        description="Search all 302 official City Government of Butuan Citizen’s Charter 2026 services across 29 departments—requirements checklists, fees, processing times, and office contacts."
      />

      {/* Compact Band Navy Search Header */}
      <section className="relative overflow-hidden bg-ed-navy-2 py-5 text-white md:py-7">
        <img
          src={`${import.meta.env.BASE_URL}images/tourism/city-hall-night.jpg`}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[center_45%] opacity-60 brightness-110"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08286e]/90 via-[#0a44bd]/65 to-[#0a44bd]/25"
        />
        <Container className="relative z-10">
          <Breadcrumbs
            className="mb-3 text-white/80 [&_a]:text-white/85 [&_span]:text-white"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Citizen’s Charter 2026', href: '/charter' },
            ]}
          />
          <div className="max-w-[760px]">
            <p className="eyebrow text-[11px] text-white/75">
              2026 Citizen’s Charter · {data?.totalServices ?? 302} Services ·{' '}
              {data?.totalDepartments ?? 29} Offices
            </p>
            <h1 className="mt-1.5 font-display text-[clamp(24px,3.2vw,34px)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
              Citizen’s Charter Directory
            </h1>

            <div className="mt-3.5 max-w-[620px]">
              <label htmlFor="charter-search" className="sr-only">
                Search Butuan City Citizen’s Charter services
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ed-ink-4" />
                <input
                  id="charter-search"
                  type="search"
                  value={query}
                  onChange={e => {
                    setQuery(e.target.value);
                    setViewMode('services');
                  }}
                  placeholder="Search service, permit, ID, or office…"
                  className="w-full bg-white py-2.5 pr-10 pl-10 text-sm text-ed-ink shadow-sm placeholder:text-ed-ink-4 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-ed-ink-4 hover:text-ed-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/70">
                <Sparkles className="h-3 w-3" />
                Quick:
              </span>
              {POPULAR_SEARCHES.map(item => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setQuery(item.query);
                    setSelectedTopic('All');
                    setSelectedDept('All');
                    setScope('external');
                    setViewMode('services');
                  }}
                  className="border border-white/25 bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white transition-colors hover:bg-white hover:text-ed-navy-ink"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Compact Filters + Clean Tabular Results */}
      <Section id="charter-results" className="py-6 md:py-7">
        {loading && (
          <div className="border border-ed-rule bg-ed-paper-2 p-8 text-center text-sm text-ed-ink-2">
            Loading all 302 official Butuan City Citizen’s Charter services…
          </div>
        )}

        {error && (
          <div className="border border-ed-red bg-ed-paper p-6 text-sm text-ed-red-ink">
            {error}
          </div>
        )}

        {!loading && !error && data && (
          <>
            {/* Top View & Scope Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ed-rule pb-4">
              <div className="flex flex-wrap items-center gap-2">
                {viewMode === 'services' &&
                  (
                    [
                      ['external', `Public / External (${data.externalCount})`],
                      ['internal', `Internal CGB (${data.internalCount})`],
                      ['all', `All (${data.totalServices})`],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setScope(val)}
                      className={`border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        scope === val
                          ? 'border-ed-navy bg-ed-navy text-white'
                          : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
              </div>

              <div className="inline-flex border border-ed-rule-strong bg-ed-paper p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode('services')}
                  className={`px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    viewMode === 'services'
                      ? 'bg-ed-navy text-white'
                      : 'text-ed-ink-2 hover:text-ed-navy'
                  }`}
                >
                  Services Table ({data.totalServices})
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('offices')}
                  className={`px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    viewMode === 'offices'
                      ? 'bg-ed-navy text-white'
                      : 'text-ed-ink-2 hover:text-ed-navy'
                  }`}
                >
                  29 Offices Table
                </button>
              </div>
            </div>

            {viewMode === 'services' ? (
              <>
                {/* Compact Topic Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedTopic('All')}
                    className={`border px-2.5 py-1 text-xs font-medium transition-colors ${
                      selectedTopic === 'All'
                        ? 'border-ed-navy bg-ed-navy-tint text-ed-navy font-semibold'
                        : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy'
                    }`}
                  >
                    All Topics
                  </button>
                  {CHARTER_TOPICS.map(topic => {
                    const count = topicCounts.get(topic.id) ?? 0;
                    const active = selectedTopic === topic.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => {
                          setSelectedTopic(active ? 'All' : topic.id);
                          setSelectedDept('All');
                        }}
                        className={`border px-2.5 py-1 text-xs font-medium transition-colors ${
                          active
                            ? 'border-ed-navy bg-ed-navy text-white'
                            : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy'
                        }`}
                      >
                        {topic.label}{' '}
                        <span className="font-mono text-[10px] opacity-75">
                          ({count})
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Secondary Filters Row */}
                <div className="mt-4 grid grid-cols-1 gap-3 border-b border-ed-rule pb-5 sm:grid-cols-2 lg:grid-cols-4">
                  <select
                    aria-label="Filter by Department"
                    value={selectedDept}
                    onChange={e => setSelectedDept(e.target.value)}
                    className="w-full border border-ed-rule-strong bg-ed-paper px-3 py-2 text-xs font-medium text-ed-ink focus:border-ed-navy focus:outline-none"
                  >
                    <option value="All">
                      All {data.totalDepartments} Departments
                    </option>
                    {data.departments.map(d => (
                      <option key={d.slug} value={d.slug}>
                        {d.acronym} — {d.name} ({d.totalCount})
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Filter by Classification"
                    value={selectedClass}
                    onChange={e => setSelectedClass(e.target.value)}
                    className="w-full border border-ed-rule-strong bg-ed-paper px-3 py-2 text-xs font-medium text-ed-ink focus:border-ed-navy focus:outline-none"
                  >
                    <option value="All">All Classifications</option>
                    <option value="Simple">Simple (up to 3 days)</option>
                    <option value="Complex">Complex (up to 7 days)</option>
                    <option value="Highly Technical">
                      Highly Technical (up to 20 days)
                    </option>
                  </select>

                  <label className="flex cursor-pointer items-center gap-2 border border-ed-rule-strong bg-ed-paper px-3 py-2 text-xs font-medium text-ed-ink hover:border-ed-navy">
                    <input
                      type="checkbox"
                      checked={freeOnly}
                      onChange={e => setFreeOnly(e.target.checked)}
                      className="h-3.5 w-3.5 accent-ed-navy"
                    />
                    Free / No Fee Services Only
                  </label>

                  <div className="flex items-center justify-between text-xs text-ed-ink-3">
                    <span className="font-mono">
                      <strong>{filteredServices.length}</strong> services found
                    </span>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="inline-flex items-center gap-1 font-semibold text-ed-navy underline"
                      >
                        <X className="h-3 w-3" />
                        Reset
                      </button>
                    )}
                  </div>
                </div>

                {/* Editorial Services Table */}
                <div className="ed-table-wrap mt-5 overflow-x-auto border border-ed-rule bg-ed-paper">
                  <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-ed-ink bg-ed-paper-2 font-mono text-[11px] uppercase tracking-wider text-ed-ink-3">
                        <th className="px-4 py-3 font-semibold">
                          Service &amp; Office
                        </th>
                        <th className="w-36 px-3 py-3 font-semibold">Type</th>
                        <th className="w-40 px-3 py-3 font-semibold">Fee</th>
                        <th className="w-44 px-3 py-3 font-semibold">
                          Processing Time
                        </th>
                        <th className="w-20 px-3 py-3 text-center font-semibold">
                          Req.
                        </th>
                        <th className="w-28 px-4 py-3 text-right font-semibold">
                          Guide
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ed-rule">
                      {filteredServices.map(service => {
                        const free = isFreeFee(service.totalFee);
                        const href = `/charter/${service.departmentSlug}/${service.slug}`;
                        return (
                          <tr
                            key={service.id}
                            role="link"
                            tabIndex={0}
                            onClick={e => handleRowClick(e, () => navigate(href))}
                            onKeyDown={e => handleRowKeyDown(e, () => navigate(href))}
                            className="cursor-pointer transition-colors hover:bg-ed-paper-2/80"
                          >
                            <td className="px-4 py-3 align-top">
                              <Link
                                to={`/charter/${service.departmentSlug}/${service.slug}`}
                                className="font-display text-[15px] font-bold leading-snug text-ed-ink no-underline hover:text-ed-navy hover:underline"
                              >
                                {service.title}
                              </Link>
                              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ed-ink-4">
                                <Link
                                  to={`/offices/${service.departmentSlug}`}
                                  className="font-mono font-semibold text-ed-navy no-underline hover:underline"
                                >
                                  {service.departmentAcronym}
                                </Link>
                                <span>·</span>
                                <span>{service.department}</span>
                              </div>
                            </td>
                            <td data-label="Type" className="px-3 py-3 align-top">
                              <span className="block font-mono text-xs font-medium text-ed-ink-2">
                                {service.classification}
                              </span>
                              <span className="font-mono text-[10px] text-ed-ink-4">
                                {service.scope === 'internal'
                                  ? 'Internal (CGB)'
                                  : service.transactionType}
                              </span>
                            </td>
                            <td data-label="Fee" className="px-3 py-3 align-top text-xs">
                              {free ? (
                                <span className="inline-flex items-center gap-1 font-semibold text-ed-sage">
                                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                                  None (Free)
                                </span>
                              ) : (
                                <span className="text-ed-ink-2">
                                  {service.totalFee}
                                </span>
                              )}
                            </td>
                            <td data-label="Time" className="px-3 py-3 align-top font-mono text-xs text-ed-ink-2">
                              {service.totalProcessingTime}
                            </td>
                            <td data-label="Req." className="px-3 py-3 text-center align-top font-mono text-xs text-ed-ink-3">
                              {service.requirementsCount || '—'}
                            </td>
                            <td data-cell="action" className="px-4 py-3 text-right align-top">
                              <Link
                                to={`/charter/${service.departmentSlug}/${service.slug}`}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-ed-navy no-underline hover:underline"
                              >
                                Open
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {filteredServices.length === 0 && (
                  <div className="mt-4 border border-ed-rule bg-ed-paper-2 p-8 text-center text-sm text-ed-ink-2">
                    No services match your filters.{' '}
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="font-semibold text-ed-navy underline"
                    >
                      Clear filters
                    </button>
                  </div>
                )}
              </>
            ) : (
              /* Editorial 29 Offices Table */
              <div className="ed-table-wrap mt-5 overflow-x-auto border border-ed-rule bg-ed-paper">
                <table className="w-full min-w-[780px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-ed-ink bg-ed-paper-2 font-mono text-[11px] uppercase tracking-wider text-ed-ink-3">
                      <th className="w-24 px-4 py-3 font-semibold">Code</th>
                      <th className="px-3 py-3 font-semibold">Office</th>
                      <th className="px-3 py-3 font-semibold">Location</th>
                      <th className="px-3 py-3 font-semibold">
                        Email &amp; Phone
                      </th>
                      <th className="w-28 px-3 py-3 text-center font-semibold">
                        Services
                      </th>
                      <th className="w-28 px-4 py-3 text-right font-semibold">
                        Filter
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ed-rule">
                    {data.departments.map(dept => {
                      const contact = charterOffices[dept.slug];
                      return (
                        <tr
                          key={dept.slug}
                          role="button"
                          tabIndex={0}
                          onClick={e =>
                            handleRowClick(e, () => updateDeptFilter(dept.slug))
                          }
                          onKeyDown={e =>
                            handleRowKeyDown(e, () => updateDeptFilter(dept.slug))
                          }
                          className="cursor-pointer transition-colors hover:bg-ed-paper-2/80"
                        >
                          <td className="px-4 py-3 align-top font-mono text-xs font-bold text-ed-navy">
                            {dept.acronym}
                          </td>
                          <td className="px-3 py-3 align-top">
                            <Link
                              to={`/offices/${dept.slug}`}
                              className="font-display font-bold text-ed-ink no-underline hover:text-ed-navy hover:underline"
                            >
                              {dept.name}
                            </Link>
                            <span className="mt-0.5 block font-mono text-[10px] text-ed-ink-4">
                              {dept.topic}
                            </span>
                          </td>
                          <td data-stack-label="Location" className="px-3 py-3 align-top text-xs text-ed-ink-2">
                            {contact?.address}
                          </td>
                          <td data-stack-label="Contact" className="px-3 py-3 align-top text-xs">
                            {contact?.email && (
                              <a
                                href={`mailto:${contact.email}`}
                                className="inline-flex items-center gap-1 font-mono text-ed-navy underline"
                              >
                                <Mail className="h-3 w-3" />
                                {contact.email}
                              </a>
                            )}
                            {contact?.phone && (
                              <span className="mt-0.5 block font-mono text-ed-ink-3">
                                {contact.phone}
                              </span>
                            )}
                          </td>
                          <td data-label="Services" className="px-3 py-3 text-center align-top font-mono text-xs text-ed-ink-2">
                            {dept.totalCount}
                          </td>
                          <td data-cell="action" className="px-4 py-3 text-right align-top">
                            <button
                              type="button"
                              onClick={() => updateDeptFilter(dept.slug)}
                              className="text-xs font-semibold text-ed-navy hover:underline"
                            >
                              View →
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </Section>

      {/* Compact ARTA Feedback Table */}
      <Section tone="tint" className="py-8 md:py-10">
        <div className="flex items-center gap-2 text-ed-navy">
          <MessageSquareWarning className="h-4 w-4" />
          <span className="eyebrow">
            Feedback &amp; Complaints Mechanism (ARTA / RA 11032)
          </span>
        </div>
        <p className="mt-2 max-w-[780px] text-sm text-ed-ink-2">
          {feedbackMechanism.processingSla}
        </p>
        <div className="ed-table-wrap mt-4 overflow-x-auto border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-ed-rule bg-ed-paper-2 font-mono text-[10px] uppercase tracking-wider text-ed-ink-4">
                <th className="px-4 py-2.5">Agency</th>
                <th className="px-4 py-2.5">Hotline / Email</th>
                <th className="px-4 py-2.5">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ed-rule">
              {feedbackMechanism.nationalHotlines.map(item => (
                <tr key={item.agency}>
                  <td className="px-4 py-2.5 font-semibold text-ed-ink">
                    {item.agency}
                  </td>
                  <td data-label="Hotline" className="px-4 py-2.5 font-mono font-bold text-ed-navy">
                    {item.contact}
                  </td>
                  <td data-stack-label="Purpose" className="px-4 py-2.5 text-ed-ink-2">{item.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
