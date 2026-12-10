import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Mail, Search, X } from 'lucide-react';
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

      <section className="bg-ed-navy-2 py-10 text-white md:py-14">
        <Container>
          <Breadcrumbs
            className="mb-5 text-white/80 [&_a]:text-white/85 [&_span]:text-white"
            items={[
              { label: 'Home', href: '/' },
              { label: 'City Offices', href: '/offices' },
            ]}
          />
          <div className="max-w-[840px]">
            <p className="eyebrow text-white/80">
              City Government of Butuan · 29 Departments &amp; Satellite Offices
            </p>
            <h1 className="mt-3 font-display text-[clamp(30px,5vw,52px)] font-bold leading-[1.05] tracking-[-0.02em] text-white">
              City Offices &amp; Their Services
            </h1>
            <p className="mt-3 max-w-[740px] text-base leading-relaxed text-white/85">
              Select any Butuan City Hall office to view its location, official
              email, contact numbers, satellite offices, and all corresponding
              2026 Citizen’s Charter services.
            </p>

            <div className="mt-6 max-w-[640px]">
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
                  className="w-full bg-white py-3 pr-11 pl-12 text-sm text-ed-ink shadow-sm placeholder:text-ed-ink-4 focus:outline-none md:text-base"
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

      <Section className="py-8 md:py-10">
        {/* Compact Topic Filter Chips */}
        <div className="mb-5 flex flex-wrap gap-1.5 border-b border-ed-rule pb-4">
          <button
            type="button"
            onClick={() => setSelectedTopic('All')}
            className={`border px-2.5 py-1 text-xs font-semibold transition-colors ${
              selectedTopic === 'All'
                ? 'border-ed-navy bg-ed-navy text-white'
                : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy'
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
              className={`border px-2.5 py-1 text-xs font-medium transition-colors ${
                selectedTopic === t.id
                  ? 'border-ed-navy bg-ed-navy text-white'
                  : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {loading && (
          <div className="border border-ed-rule bg-ed-paper-2 p-8 text-center text-sm text-ed-ink-2">
            Loading all 29 City Offices…
          </div>
        )}

        {error && (
          <div className="border border-ed-red bg-ed-paper p-6 text-sm text-ed-red-ink">
            {error}
          </div>
        )}

        {!loading && !error && data && (
          <>
            <p className="mb-3 font-mono text-xs text-ed-ink-4">
              Showing <strong>{filteredDepartments.length}</strong> of{' '}
              {data.totalDepartments} City Offices
            </p>

            <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
              <table className="w-full min-w-[860px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-ed-ink bg-ed-paper-2 font-mono text-[11px] uppercase tracking-wider text-ed-ink-3">
                    <th className="w-24 px-4 py-3 font-semibold">Code</th>
                    <th className="px-3 py-3 font-semibold">
                      Office &amp; Sample Services
                    </th>
                    <th className="w-60 px-3 py-3 font-semibold">Location</th>
                    <th className="w-56 px-3 py-3 font-semibold">
                      Email &amp; Phone
                    </th>
                    <th className="w-28 px-3 py-3 text-center font-semibold">
                      Services
                    </th>
                    <th className="w-28 px-4 py-3 text-right font-semibold">
                      Open
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ed-rule">
                  {filteredDepartments.map(dept => {
                    const contact = charterOffices[dept.slug];
                    const deptServices = servicesByDept.get(dept.slug) || [];
                    const sample = (
                      deptServices.filter(s => s.scope === 'external').length > 0
                        ? deptServices.filter(s => s.scope === 'external')
                        : deptServices
                    ).slice(0, 2);

                    return (
                      <tr
                        key={dept.slug}
                        className="transition-colors hover:bg-ed-paper-2/80"
                      >
                        <td className="px-4 py-3.5 align-top">
                          <span className="inline-block bg-ed-navy-tint px-2 py-0.5 font-mono text-xs font-bold text-ed-navy">
                            {dept.acronym}
                          </span>
                        </td>
                        <td className="px-3 py-3.5 align-top">
                          <Link
                            to={`/offices/${dept.slug}`}
                            className="font-display text-[15px] font-bold text-ed-ink no-underline hover:text-ed-navy hover:underline"
                          >
                            {dept.name}
                          </Link>
                          <span className="mt-0.5 block font-mono text-[10px] text-ed-ink-4">
                            {dept.topic}
                          </span>
                          {sample.length > 0 && (
                            <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-ed-ink-3">
                              {sample.map(svc => (
                                <Link
                                  key={svc.id}
                                  to={`/charter/${svc.departmentSlug}/${svc.slug}`}
                                  className="max-w-[280px] truncate text-ed-ink-2 no-underline hover:text-ed-navy hover:underline"
                                >
                                  • {svc.title}
                                </Link>
                              ))}
                            </div>
                          )}
                        </td>
                        <td className="px-3 py-3.5 align-top text-xs leading-relaxed text-ed-ink-2">
                          {contact?.address}
                          {contact?.satellites && contact.satellites.length > 0 && (
                            <span className="mt-1 block font-mono text-[10px] text-ed-navy">
                              +{contact.satellites.length} satellite office
                              {contact.satellites.length > 1 ? 's' : ''}
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-3.5 align-top text-xs">
                          {contact?.email && (
                            <a
                              href={`mailto:${contact.email}`}
                              className="inline-flex items-center gap-1 font-mono text-ed-navy underline"
                            >
                              <Mail className="h-3 w-3 shrink-0" />
                              {contact.email}
                            </a>
                          )}
                          {contact?.phone && (
                            <span className="mt-1 block font-mono text-[11px] text-ed-ink-3">
                              {contact.phone}
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-3.5 text-center align-top font-mono text-xs text-ed-ink">
                          <strong>{dept.totalCount}</strong>
                          <span className="block text-[10px] text-ed-ink-4">
                            {dept.externalCount} public
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right align-top">
                          <Link
                            to={`/offices/${dept.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-ed-navy no-underline hover:underline"
                          >
                            Services
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {filteredDepartments.length === 0 && (
              <div className="mt-4 border border-ed-rule bg-ed-paper-2 p-8 text-center text-sm text-ed-ink-2">
                No offices match &ldquo;{query}&rdquo;.
              </div>
            )}
          </>
        )}
      </Section>
    </>
  );
}
