import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { ArrowRight, Mail, Search, X } from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import type { CharterIndex } from '../types/charter';
import { CHARTER_TOPICS, charterOffices } from '../data/charterOffices';
import { handleRowClick, handleRowKeyDown } from '../lib/tableRow';

export default function Offices() {
  const navigate = useNavigate();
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
              { label: 'City Offices', href: '/offices' },
            ]}
          />
          <div className="max-w-[720px]">
            <p className="eyebrow text-[11px] text-white/75">
              Butuan City Hall · 29 Departments
            </p>
            <h1 className="mt-1.5 font-display text-[clamp(24px,3.2vw,34px)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
              City Offices &amp; Services
            </h1>

            <div className="mt-3.5 max-w-[560px]">
              <label htmlFor="office-search" className="sr-only">
                Search city offices or services
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ed-ink-4" />
                <input
                  id="office-search"
                  type="search"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search office, code (CBPLD, CCRD, CHD), or service…"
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
          </div>
        </Container>
      </section>

      <Section className="py-6 md:py-7">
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

            <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
              <table className="w-full min-w-[860px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-ed-ink bg-ed-paper-2 font-mono text-[11px] uppercase tracking-wider text-ed-ink-3">
                    <th className="w-20 px-4 py-2.5 font-semibold">Code</th>
                    <th className="px-3 py-2.5 font-semibold">Office</th>
                    <th className="w-56 px-3 py-2.5 font-semibold">Location</th>
                    <th className="w-52 px-3 py-2.5 font-semibold">Contact</th>
                    <th className="w-24 px-3 py-2.5 text-center font-semibold">
                      Services
                    </th>
                    <th className="w-24 px-4 py-2.5 text-right font-semibold">
                      Open
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ed-rule">
                  {filteredDepartments.map(dept => {
                    const contact = charterOffices[dept.slug];
                    const href = `/offices/${dept.slug}`;

                    return (
                      <tr
                        key={dept.slug}
                        role="link"
                        tabIndex={0}
                        onClick={e => handleRowClick(e, () => navigate(href))}
                        onKeyDown={e => handleRowKeyDown(e, () => navigate(href))}
                        className="cursor-pointer transition-colors hover:bg-ed-paper-2/80"
                      >
                        <td className="px-4 py-2.5 align-top">
                          <span className="inline-block bg-ed-navy-tint px-2 py-0.5 font-mono text-[11px] font-bold text-ed-navy">
                            {dept.acronym}
                          </span>
                        </td>
                        <td className="px-3 py-2.5 align-top">
                          <Link
                            to={`/offices/${dept.slug}`}
                            className="font-display text-sm font-bold text-ed-ink no-underline hover:text-ed-navy hover:underline"
                          >
                            {dept.name}
                          </Link>
                          <span className="mt-0.5 block font-mono text-[10px] text-ed-ink-4">
                            {dept.topic}
                          </span>
                        </td>
                        <td data-stack-label="Location" className="px-3 py-2.5 align-top text-xs text-ed-ink-2">
                          <span className="line-clamp-2">{contact?.address}</span>
                          {contact?.satellites && contact.satellites.length > 0 && (
                            <span className="mt-0.5 block font-mono text-[10px] text-ed-navy">
                              +{contact.satellites.length} satellite
                              {contact.satellites.length > 1 ? 's' : ''}
                            </span>
                          )}
                        </td>
                        <td data-stack-label="Contact" className="px-3 py-2.5 align-top text-xs">
                          {contact?.email && (
                            <a
                              href={`mailto:${contact.email}`}
                              className="inline-flex items-center gap-1 font-mono text-[11px] text-ed-navy underline"
                            >
                              <Mail className="h-3 w-3 shrink-0" />
                              {contact.email}
                            </a>
                          )}
                          {contact?.phone && (
                            <span className="mt-0.5 block font-mono text-[11px] text-ed-ink-3">
                              {contact.phone}
                            </span>
                          )}
                        </td>
                        <td data-label="Services" className="px-3 py-2.5 text-center align-top font-mono text-xs text-ed-ink">
                          <strong>{dept.totalCount}</strong>
                        </td>
                        <td data-cell="action" className="px-4 py-2.5 text-right align-top">
                          <Link
                            to={`/offices/${dept.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-ed-navy no-underline hover:underline"
                          >
                            View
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
