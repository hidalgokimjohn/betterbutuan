import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowRight,
  Building2,
  ClipboardList,
  Mail,
  MapPin,
  Phone,
  Search,
  X,
} from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import type { CharterIndex } from '../types/charter';
import { CHARTER_TOPICS, charterOffices } from '../data/charterOffices';

export default function Offices() {
  const [data, setData] = useState<CharterIndex | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/charter-index.json`)
      .then(res => {
        if (!res.ok) throw new Error('Unable to load offices directory.');
        return res.json();
      })
      .then((json: CharterIndex) => setData(json))
      .catch(err =>
        setError(err instanceof Error ? err.message : 'Failed to load data.')
      )
      .finally(() => setLoading(false));
  }, []);

  const servicesByDept = useMemo(() => {
    const map = new Map<string, CharterIndex['services']>();
    if (!data) return map;
    for (const s of data.services) {
      const list = map.get(s.departmentSlug) || [];
      list.push(s);
      map.set(s.departmentSlug, list);
    }
    return map;
  }, [data]);

  const filteredDepartments = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    return data.departments.filter(dept => {
      if (selectedTopic !== 'All' && dept.topic !== selectedTopic) return false;
      if (!q) return true;
      const contact = charterOffices[dept.slug];
      const deptServices = servicesByDept.get(dept.slug) || [];
      return (
        dept.name.toLowerCase().includes(q) ||
        dept.acronym.toLowerCase().includes(q) ||
        dept.topic.toLowerCase().includes(q) ||
        (contact?.address.toLowerCase().includes(q) ?? false) ||
        (contact?.email?.toLowerCase().includes(q) ?? false) ||
        deptServices.some(s => s.title.toLowerCase().includes(q))
      );
    });
  }, [data, query, selectedTopic, servicesByDept]);

  return (
    <>
      <SEO
        title="City Offices & Corresponding Services"
        description="Browse all 29 City Government of Butuan departments and offices, their exact floor/location, emails, phone numbers, satellite health centers, and corresponding 2026 Citizen’s Charter services."
      />

      {/* Editorial Header */}
      <section className="bg-ed-navy-2 py-12 text-white md:py-16">
        <Container>
          <Breadcrumbs
            className="mb-6 text-white/80 [&_a]:text-white/85 [&_span]:text-white"
            items={[
              { label: 'Home', href: '/' },
              { label: 'City Offices', href: '/offices' },
            ]}
          />
          <div className="max-w-[840px]">
            <p className="eyebrow text-white/80">
              City Government of Butuan · 29 Departments &amp; Satellite Offices
            </p>
            <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.04] tracking-[-0.02em] text-white">
              City Offices &amp; Their Services
            </h1>
            <p className="mt-4 max-w-[740px] text-base leading-relaxed text-white/85 md:text-lg">
              Select any Butuan City Hall office or hospital unit to see its
              location, official email, contact numbers, satellite offices, and
              all corresponding 2026 Citizen’s Charter services.
            </p>

            {/* Search by office OR by service */}
            <div className="mt-7 max-w-[640px]">
              <label htmlFor="office-search" className="sr-only">
                Search city offices or services
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-ed-ink-4" />
                <input
                  id="office-search"
                  type="search"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search office name, acronym (CBPLD, CCRD, CHD), or service…"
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
          </div>
        </Container>
      </section>

      <Section>
        {/* Topic filter chips */}
        <div className="mb-8 flex flex-wrap gap-2 border-b border-ed-rule pb-5">
          <button
            type="button"
            onClick={() => setSelectedTopic('All')}
            className={`border px-3 py-1.5 text-xs font-semibold transition-colors ${
              selectedTopic === 'All'
                ? 'border-ed-navy bg-ed-navy text-white'
                : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
            }`}
          >
            All Offices ({data?.totalDepartments ?? 29})
          </button>
          {CHARTER_TOPICS.map(t => (
            <button
              key={t.id}
              type="button"
              onClick={() =>
                setSelectedTopic(selectedTopic === t.id ? 'All' : t.id)
              }
              className={`border px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedTopic === t.id
                  ? 'border-ed-navy bg-ed-navy text-white'
                  : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {loading && (
          <div className="border border-ed-rule bg-ed-paper-2 p-10 text-center text-sm text-ed-ink-2">
            Loading all 29 City Offices and their corresponding services…
          </div>
        )}

        {error && (
          <div className="border border-ed-red bg-ed-paper p-6 text-sm text-ed-red-ink">
            {error}
          </div>
        )}

        {!loading && !error && data && (
          <>
            <p className="mb-5 font-mono text-xs text-ed-ink-4">
              Showing <strong>{filteredDepartments.length}</strong> of{' '}
              {data.totalDepartments} City Offices
            </p>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredDepartments.map(dept => {
                const contact = charterOffices[dept.slug];
                const deptServices = servicesByDept.get(dept.slug) || [];
                const previewServices = deptServices
                  .filter(s => s.scope === 'external')
                  .slice(0, 3);
                const fallbackPreview =
                  previewServices.length > 0
                    ? previewServices
                    : deptServices.slice(0, 3);

                return (
                  <article
                    key={dept.slug}
                    className="flex flex-col justify-between border border-ed-rule bg-ed-paper transition-colors hover:border-ed-navy"
                  >
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="bg-ed-navy-tint px-2 py-0.5 font-mono text-[11px] font-bold text-ed-navy">
                          {dept.acronym}
                        </span>
                        <span className="font-mono text-[11px] text-ed-ink-4">
                          {dept.externalCount} public
                          {dept.internalCount > 0
                            ? ` · ${dept.internalCount} internal`
                            : ''}
                        </span>
                      </div>

                      <Link
                        to={`/offices/${dept.slug}`}
                        className="mt-2.5 block font-display text-lg font-bold leading-snug text-ed-ink no-underline hover:text-ed-navy"
                      >
                        {dept.name}
                      </Link>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ed-ink-4">
                        {dept.topic}
                      </p>

                      {/* Contact Quick Info */}
                      {contact && (
                        <div className="mt-3 space-y-1.5 border-t border-ed-rule pt-3 text-xs text-ed-ink-2">
                          <div className="flex items-start gap-2">
                            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
                            <span>{contact.address}</span>
                          </div>
                          {contact.email && (
                            <div className="flex items-center gap-2">
                              <Mail className="h-3.5 w-3.5 shrink-0 text-ed-navy" />
                              <a
                                href={`mailto:${contact.email}`}
                                className="font-mono text-[11px] text-ed-navy underline"
                              >
                                {contact.email}
                              </a>
                            </div>
                          )}
                          {contact.phone && (
                            <div className="flex items-start gap-2">
                              <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
                              <span className="font-mono text-[11px] font-medium text-ed-ink">
                                {contact.phone}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Corresponding Services Preview */}
                      {fallbackPreview.length > 0 && (
                        <div className="mt-4 border-t border-ed-rule pt-3">
                          <p className="eyebrow flex items-center gap-1 text-[10px] text-ed-ink-4">
                            <ClipboardList className="h-3 w-3 text-ed-navy" />
                            Sample Services
                          </p>
                          <ul className="mt-2 space-y-1.5">
                            {fallbackPreview.map(svc => (
                              <li key={svc.id}>
                                <Link
                                  to={`/charter/${svc.departmentSlug}/${svc.slug}`}
                                  className="block truncate text-xs font-medium text-ed-ink-2 no-underline hover:text-ed-navy hover:underline"
                                  title={svc.title}
                                >
                                  • {svc.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-ed-rule bg-ed-paper-2 px-5 py-3">
                      <Link
                        to={`/offices/${dept.slug}`}
                        className="inline-flex w-full items-center justify-between text-xs font-semibold text-ed-navy no-underline hover:underline"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 className="h-3.5 w-3.5" />
                          View all {dept.totalCount} services &amp; office info
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            {filteredDepartments.length === 0 && (
              <div className="border border-ed-rule bg-ed-paper-2 p-10 text-center text-sm text-ed-ink-2">
                No offices match &ldquo;{query}&rdquo;. Try clearing your filter.
              </div>
            )}
          </>
        )}
      </Section>
    </>
  );
}
