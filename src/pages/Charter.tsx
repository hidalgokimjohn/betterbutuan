import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  FileCheck2,
  Mail,
  MapPin,
  MessageSquareWarning,
  Phone,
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

const POPULAR_SEARCHES = [
  { label: 'Business Permit', query: 'business permit' },
  { label: 'Birth Certificate', query: 'live birth' },
  { label: 'Marriage License', query: 'marriage' },
  { label: 'Senior / OSCA ID', query: 'OSCA' },
  { label: 'PWD ID', query: 'Persons with Disabilities' },
  { label: 'Building Permit', query: 'building permit' },
  { label: 'Real Property Tax', query: 'real property tax' },
  { label: 'Health & Vaccines', query: 'immunization' },
  { label: 'Butuan Medical Center', query: 'CT Scan' },
  { label: 'Anti-Rabies / Pets', query: 'rabies' },
  { label: 'Scholarships', query: 'scholar' },
  { label: 'Motorela / Tricycle', query: 'motorela' },
];

const isFreeFee = (fee: string) => /^none\b|free/i.test(fee.trim());

export default function Charter() {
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
    document
      .getElementById('charter-results')
      ?.scrollIntoView({ behavior: 'smooth' });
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

      {/* Flat Band Navy Citizen Search Hero */}
      <section className="bg-ed-navy-2 py-12 text-white md:py-16">
        <Container>
          <Breadcrumbs
            className="mb-6 text-white/80 [&_a]:text-white/85 [&_span]:text-white"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Citizen’s Charter 2026', href: '/charter' },
            ]}
          />
          <div className="max-w-[860px]">
            <p className="eyebrow text-white/80">
              City Government of Butuan · Citizen’s Charter 2026 (1st Edition)
            </p>
            <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.04] tracking-[-0.02em] text-white">
              What city service do you need today?
            </h1>
            <p className="mt-4 max-w-[720px] text-base leading-relaxed text-white/85 md:text-lg">
              Browse all{' '}
              <strong>{data?.totalServices ?? 302} official services</strong>{' '}
              across <strong>{data?.totalDepartments ?? 29} departments</strong>
              —complete with document checklists, fees, processing times,
              office floors, emails, and contact numbers.
            </p>

            {/* Primary Search Input */}
            <div className="mt-7 max-w-[680px]">
              <label htmlFor="charter-search" className="sr-only">
                Search Butuan City Citizen’s Charter services
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-ed-ink-4" />
                <input
                  id="charter-search"
                  type="search"
                  value={query}
                  onChange={e => {
                    setQuery(e.target.value);
                    setViewMode('services');
                  }}
                  placeholder="Search e.g. birth certificate, business permit, OSCA, PWD, rabies, CT scan…"
                  className="w-full bg-white py-3.5 pr-11 pl-12 text-base text-ed-ink shadow-sm placeholder:text-ed-ink-4 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 -translate-y-1/2 p-1 text-ed-ink-4 hover:text-ed-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Popular Citizen Quick-Searches */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white/75">
                <Sparkles className="h-3.5 w-3.5" />
                Popular:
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
                    document
                      .getElementById('charter-results')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-white hover:text-ed-navy-ink"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Life-Event Topic Strip (Plain-language citizen browsing) */}
      <Section tone="tint" className="py-10 md:py-12">
        <div className="flex flex-col justify-between gap-4 border-b border-ed-rule pb-5 md:flex-row md:items-end">
          <div>
            <span className="eyebrow text-ed-navy">Browse by Topic</span>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-ed-ink">
              Find services without guessing department names
            </h2>
          </div>

          <div className="inline-flex border border-ed-rule-strong bg-ed-paper p-1">
            <button
              type="button"
              onClick={() => setViewMode('services')}
              className={`px-4 py-2 text-xs font-semibold transition-colors ${
                viewMode === 'services'
                  ? 'bg-ed-navy text-white'
                  : 'text-ed-ink-2 hover:text-ed-navy'
              }`}
            >
              Services ({data?.totalServices ?? 302})
            </button>
            <button
              type="button"
              onClick={() => setViewMode('offices')}
              className={`px-4 py-2 text-xs font-semibold transition-colors ${
                viewMode === 'offices'
                  ? 'bg-ed-navy text-white'
                  : 'text-ed-ink-2 hover:text-ed-navy'
              }`}
            >
              29 Offices &amp; Contacts
            </button>
          </div>
        </div>

        {viewMode === 'services' && (
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
                    document
                      .getElementById('charter-results')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`flex flex-col justify-between border p-4 text-left transition-colors ${
                    active
                      ? 'border-ed-navy bg-ed-navy text-white'
                      : 'border-ed-rule bg-ed-paper text-ed-ink hover:border-ed-navy'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-[15px] font-bold">
                        {topic.label}
                      </span>
                      <span
                        className={`font-mono text-xs font-semibold ${
                          active ? 'text-white/90' : 'text-ed-navy'
                        }`}
                      >
                        {count}
                      </span>
                    </div>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed ${
                        active ? 'text-white/85' : 'text-ed-ink-2'
                      }`}
                    >
                      {topic.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </Section>

      {/* Main Content Area: Services Explorer OR 29 Offices Directory */}
      <Section id="charter-results">
        {loading && (
          <div className="border border-ed-rule bg-ed-paper-2 p-10 text-center text-sm text-ed-ink-2">
            Loading all 302 official Butuan City Citizen’s Charter services…
          </div>
        )}

        {error && (
          <div className="border border-ed-red bg-ed-paper p-6 text-sm text-ed-red-ink">
            {error}
          </div>
        )}

        {!loading && !error && data && viewMode === 'services' && (
          <>
            {/* Scope Tabs & Secondary Filters */}
            <div className="flex flex-col gap-4 border-b border-ed-rule pb-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ['external', `Public / External (${data.externalCount})`],
                      ['internal', `Internal CGB Staff (${data.internalCount})`],
                      ['all', `All Services (${data.totalServices})`],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setScope(val)}
                      className={`border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        scope === val
                          ? 'border-ed-navy bg-ed-navy text-white'
                          : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ed-navy underline"
                  >
                    <X className="h-3.5 w-3.5" />
                    Reset all filters
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label
                    htmlFor="dept-filter"
                    className="eyebrow block text-[10px] text-ed-ink-4"
                  >
                    Department / Office
                  </label>
                  <select
                    id="dept-filter"
                    value={selectedDept}
                    onChange={e => setSelectedDept(e.target.value)}
                    className="mt-1 w-full border border-ed-rule-strong bg-ed-paper px-3 py-2 text-sm text-ed-ink focus:border-ed-navy focus:outline-none"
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
                </div>

                <div>
                  <label
                    htmlFor="topic-filter"
                    className="eyebrow block text-[10px] text-ed-ink-4"
                  >
                    Citizen Topic
                  </label>
                  <select
                    id="topic-filter"
                    value={selectedTopic}
                    onChange={e => setSelectedTopic(e.target.value)}
                    className="mt-1 w-full border border-ed-rule-strong bg-ed-paper px-3 py-2 text-sm text-ed-ink focus:border-ed-navy focus:outline-none"
                  >
                    <option value="All">All Topics</option>
                    {CHARTER_TOPICS.map(t => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="class-filter"
                    className="eyebrow block text-[10px] text-ed-ink-4"
                  >
                    Classification
                  </label>
                  <select
                    id="class-filter"
                    value={selectedClass}
                    onChange={e => setSelectedClass(e.target.value)}
                    className="mt-1 w-full border border-ed-rule-strong bg-ed-paper px-3 py-2 text-sm text-ed-ink focus:border-ed-navy focus:outline-none"
                  >
                    <option value="All">All Classifications</option>
                    <option value="Simple">Simple (up to 3 days)</option>
                    <option value="Complex">Complex (up to 7 days)</option>
                    <option value="Highly Technical">
                      Highly Technical (up to 20 days)
                    </option>
                  </select>
                </div>

                <div className="flex items-end">
                  <label className="flex w-full cursor-pointer items-center gap-2.5 border border-ed-rule-strong bg-ed-paper px-3.5 py-2 text-sm font-medium text-ed-ink hover:border-ed-navy">
                    <input
                      type="checkbox"
                      checked={freeOnly}
                      onChange={e => setFreeOnly(e.target.checked)}
                      className="h-4 w-4 accent-ed-navy"
                    />
                    Free / No Fee Services Only
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-6 mb-5 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs text-ed-ink-3">
                Showing <strong>{filteredServices.length}</strong> official{' '}
                {scope === 'external'
                  ? 'public/external'
                  : scope === 'internal'
                    ? 'internal'
                    : ''}{' '}
                services
                {selectedTopic !== 'All' ? ` in ${selectedTopic}` : ''}
                {selectedDept !== 'All'
                  ? ` · ${charterOffices[selectedDept]?.acronym ?? selectedDept.toUpperCase()}`
                  : ''}
              </p>
              <span className="font-mono text-[11px] text-ed-ink-4">
                Click any service for requirements checklist, steps &amp; office
                contact
              </span>
            </div>

            {/* Scannable Service Cards */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredServices.map(service => {
                const office = charterOffices[service.departmentSlug];
                const free = isFreeFee(service.totalFee);
                return (
                  <Link
                    key={service.id}
                    to={`/charter/${service.departmentSlug}/${service.slug}`}
                    className="group flex flex-col justify-between border border-ed-rule bg-ed-paper p-5 no-underline transition-colors hover:border-ed-navy"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="eyebrow text-[10px] text-ed-navy">
                          {service.departmentAcronym} ·{' '}
                          {service.scope === 'internal'
                            ? 'Internal (CGB)'
                            : service.transactionType}
                        </span>
                        <span className="border border-ed-rule bg-ed-paper-2 px-2 py-0.5 font-mono text-[10px] text-ed-ink-2">
                          {service.classification}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-ed-ink group-hover:text-ed-navy">
                        {service.title}
                      </h3>

                      <p className="mt-1 text-xs text-ed-ink-4">
                        {service.department}
                        {service.division ? ` — ${service.division}` : ''}
                      </p>

                      {/* At-a-Glance Citizen Metrics */}
                      <div className="mt-4 flex flex-wrap gap-2 text-xs">
                        <span
                          className={`inline-flex items-center gap-1 border px-2.5 py-1 font-medium ${
                            free
                              ? 'border-ed-sage/40 bg-ed-sage/10 text-ed-sage'
                              : 'border-ed-rule bg-ed-paper-2 text-ed-ink-2'
                          }`}
                        >
                          {free ? (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          ) : (
                            <span className="font-mono font-bold">₱</span>
                          )}
                          <span className="max-w-[200px] truncate">
                            {service.totalFee}
                          </span>
                        </span>

                        <span className="inline-flex items-center gap-1 border border-ed-rule bg-ed-paper-2 px-2.5 py-1 text-ed-ink-2">
                          <Clock className="h-3.5 w-3.5 text-ed-navy" />
                          <span className="max-w-[200px] truncate">
                            {service.totalProcessingTime}
                          </span>
                        </span>

                        {service.requirementsCount > 0 && (
                          <span className="inline-flex items-center gap-1 border border-ed-rule bg-ed-paper-2 px-2.5 py-1 text-ed-ink-2">
                            <FileCheck2 className="h-3.5 w-3.5 text-ed-navy" />
                            {service.requirementsCount} req.
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Office Helper Footer */}
                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-ed-rule pt-3 text-xs text-ed-ink-3">
                      <span className="flex min-w-0 items-center gap-1.5 truncate">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-ed-ink-4" />
                        <span className="truncate">
                          {office?.address ?? 'Butuan City Hall Complex, Doongan'}
                        </span>
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-ed-navy">
                        Guide
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

            {filteredServices.length === 0 && (
              <div className="border border-ed-rule bg-ed-paper-2 p-10 text-center">
                <p className="font-display text-lg font-bold text-ed-ink">
                  No matching services found
                </p>
                <p className="mt-1 text-sm text-ed-ink-2">
                  Try searching with a broader term (e.g. &ldquo;permit&rdquo;,
                  &ldquo;certificate&rdquo;, &ldquo;health&rdquo;) or switching
                  to <strong>All Services (302)</strong>.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 border border-ed-navy bg-ed-navy px-4 py-2 text-xs font-semibold text-white"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </>
        )}

        {/* 29 Offices & Satellite Health Centers Directory View */}
        {!loading && !error && data && viewMode === 'offices' && (
          <div>
            <div className="mb-6">
              <span className="eyebrow text-ed-navy">
                Official 2026 Charter Directory
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-ed-ink">
                All 29 City Departments, Satellite Offices &amp; Health Centers
              </h2>
              <p className="mt-1 text-sm text-ed-ink-2">
                Direct office locations, official <code>@butuan.gov.ph</code>{' '}
                emails, and contact numbers from Pages 1538–1542 of the 2026
                Citizen’s Charter.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {data.departments.map(dept => {
                const contact = charterOffices[dept.slug];
                return (
                  <article
                    key={dept.slug}
                    className="flex flex-col justify-between border border-ed-rule bg-ed-paper p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="eyebrow text-ed-navy">
                          {dept.acronym}
                        </span>
                        <span className="font-mono text-xs text-ed-ink-4">
                          {dept.externalCount} public
                          {dept.internalCount > 0
                            ? ` · ${dept.internalCount} internal`
                            : ''}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold text-ed-ink">
                        {dept.name}
                      </h3>

                      {contact && (
                        <div className="mt-3 space-y-2 text-xs text-ed-ink-2">
                          <div className="flex items-start gap-2">
                            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
                            <span>{contact.address}</span>
                          </div>
                          {contact.email && (
                            <div className="flex items-center gap-2">
                              <Mail className="h-3.5 w-3.5 shrink-0 text-ed-navy" />
                              <a
                                href={`mailto:${contact.email}`}
                                className="font-mono text-ed-navy underline"
                              >
                                {contact.email}
                              </a>
                            </div>
                          )}
                          {contact.phone && (
                            <div className="flex items-start gap-2">
                              <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
                              <span className="font-mono font-medium text-ed-ink">
                                {contact.phone}
                              </span>
                            </div>
                          )}
                          {contact.satellites && contact.satellites.length > 0 && (
                            <div className="mt-3 border-t border-ed-rule pt-2.5">
                              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ed-ink-4">
                                Satellite / Health Centers (
                                {contact.satellites.length})
                              </p>
                              <ul className="mt-1.5 space-y-1">
                                {contact.satellites.map(sat => (
                                  <li key={sat.name} className="text-[11px]">
                                    <strong className="text-ed-ink">
                                      {sat.name}:
                                    </strong>{' '}
                                    {sat.address}
                                    {sat.contact ? ` (${sat.contact})` : ''}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => updateDeptFilter(dept.slug)}
                      className="mt-5 inline-flex items-center justify-between border border-ed-navy px-3.5 py-2 text-xs font-semibold text-ed-navy transition-colors hover:bg-ed-navy hover:text-white"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5" />
                        View {dept.totalCount} Charter Services
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </Section>

      {/* Citizen Feedback & Complaints Mechanism Banner (Official Page 1537) */}
      <Section tone="tint">
        <div className="border border-ed-rule bg-ed-paper p-6 md:p-8">
          <div className="flex items-center gap-2 text-ed-navy">
            <MessageSquareWarning className="h-5 w-5" />
            <span className="eyebrow">
              Feedback &amp; Complaints Mechanism (ARTA / RA 11032)
            </span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-ed-ink">
            Experiencing delays or need help with a city service?
          </h2>
          <p className="mt-2 max-w-[780px] text-sm leading-relaxed text-ed-ink-2">
            {feedbackMechanism.processingSla}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {feedbackMechanism.nationalHotlines.map(item => (
              <div
                key={item.agency}
                className="border border-ed-rule bg-ed-paper-2 p-4"
              >
                <p className="eyebrow text-[10px] text-ed-navy">
                  {item.agency}
                </p>
                <p className="mt-1.5 font-mono text-sm font-bold text-ed-ink">
                  {item.contact}
                </p>
                <p className="mt-1 text-xs text-ed-ink-2">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
