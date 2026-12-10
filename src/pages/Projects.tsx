import { useMemo, useState } from 'react';
import { ChevronDown, ExternalLink, MapPin, Search } from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { cityProfile, publicProjects, type PublicProject } from '../data/butuan';
import { handleRowClick, handleRowKeyDown } from '../lib/tableRow';

const SECTORS: Array<'All' | PublicProject['sector']> = [
  'All',
  'Flood Control & Drainage',
  'Roads & Mobility',
  'Health',
  'Education',
  'Public Facilities',
];

export default function Projects() {
  const [selectedSector, setSelectedSector] =
    useState<(typeof SECTORS)[number]>('All');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publicProjects.filter(project => {
      const matchesSector =
        selectedSector === 'All' || project.sector === selectedSector;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.location.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.implementingAgency.toLowerCase().includes(q);
      return matchesSector && matchesQuery;
    });
  }, [selectedSector, query]);

  return (
    <>
      <SEO
        title="Public Infrastructure & Social Projects"
        description={`Track ongoing and multi-phase local government and DPWH Butuan City District Engineering Office infrastructure and social programs in ${cityProfile.name}.`}
      />

      <section className="border-b border-ed-rule bg-ed-paper-2 py-5 md:py-7">
        <Container>
          <Breadcrumbs
            className="mb-3"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Public Projects', href: '/projects' },
            ]}
          />
          <p className="eyebrow text-[11px] text-ed-navy">
            FY 2025–2026 · City Government &amp; DPWH Region XIII
          </p>
          <h1 className="mt-1.5 font-display text-[clamp(24px,3.2vw,34px)] font-bold leading-[1.08] tracking-[-0.02em] text-ed-ink">
            Public Projects in Butuan City
          </h1>
        </Container>
      </section>

      <Section>
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {SECTORS.map(sector => (
              <button
                key={sector}
                type="button"
                onClick={() => setSelectedSector(sector)}
                className={`border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  selectedSector === sector
                    ? 'border-ed-navy bg-ed-navy text-white'
                    : 'border-ed-rule-strong bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                }`}
              >
                {sector}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ed-ink-4" />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search projects or barangay…"
              aria-label="Search public projects"
              className="w-full border border-ed-rule-strong bg-ed-paper py-2 pr-4 pl-10 text-sm text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:outline-none"
            />
          </div>
        </div>

        <p className="mb-3 font-mono text-xs text-ed-ink-4">
          Showing {filtered.length} of {publicProjects.length} projects
        </p>

        <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[840px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                <th className="w-[36%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Project &amp; Scope
                </th>
                <th className="w-40 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Sector
                </th>
                <th className="w-48 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Location
                </th>
                <th className="w-48 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Implementing Agency
                </th>
                <th className="w-36 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Status / Cycle
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(project => {
                const isOpen = expandedId === project.id;
                const toggle = () => setExpandedId(isOpen ? null : project.id);
                return (
                <tr
                  key={project.id}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  onClick={e => handleRowClick(e, toggle)}
                  onKeyDown={e => handleRowKeyDown(e, toggle)}
                  className={`cursor-pointer border-b border-ed-rule transition-colors ${
                    isOpen ? 'bg-ed-paper-2/70' : 'hover:bg-ed-paper-2/80'
                  }`}
                >
                  <td className="px-4 py-3 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-sm font-bold leading-snug text-ed-ink">
                        {project.title}
                      </p>
                      <ChevronDown
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-ink-4 transition-transform ${
                          isOpen ? 'rotate-180 text-ed-navy' : ''
                        }`}
                      />
                    </div>
                    <p
                      className={`mt-1 text-xs leading-relaxed text-ed-ink-2 ${
                        isOpen ? '' : 'line-clamp-1'
                      }`}
                    >
                      {project.summary}
                    </p>
                    {isOpen && (
                      <p className="mt-1.5 font-mono text-[10px] text-ed-ink-4">
                        Source: {project.source}
                      </p>
                    )}
                  </td>
                  <td data-label="Sector" className="px-4 py-3 align-top">
                    <span className="inline-block border border-ed-rule bg-ed-paper-2 px-2 py-0.5 font-mono text-[11px] font-semibold text-ed-navy">
                      {project.sector}
                    </span>
                  </td>
                  <td data-stack-label="Location" className="px-4 py-3 align-top text-xs text-ed-ink-2">
                    <span className="inline-flex items-start gap-1.5">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
                      <span>{project.location}</span>
                    </span>
                  </td>
                  <td data-label="Agency" className="px-4 py-3 align-top text-xs font-medium text-ed-ink">
                    {project.implementingAgency}
                  </td>
                  <td data-label="Status" className="px-4 py-3 align-top font-mono text-xs">
                    <span className="inline-block border border-ed-navy/30 bg-ed-navy-tint px-2 py-0.5 text-[11px] font-semibold text-ed-navy">
                      {project.status}
                    </span>
                    <div className="mt-1 text-[11px] text-ed-ink-4">
                      {project.fiscalCycle}
                    </div>
                  </td>
                </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-sm text-ed-ink-2"
                  >
                    No projects match your current filter. Try clearing the
                    search box or choosing &ldquo;All&rdquo;.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="https://www.dpwh.gov.ph"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-ed-navy px-5 py-3 text-sm font-semibold text-ed-navy no-underline transition-colors hover:bg-ed-navy hover:text-white"
          >
            DPWH Project Portal (dpwh.gov.ph)
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href="https://notices.philgeps.gov.ph"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-ed-rule-strong px-5 py-3 text-sm font-semibold text-ed-ink no-underline transition-colors hover:border-ed-navy hover:text-ed-navy"
          >
            Check PhilGEPS Contracts
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </Section>
    </>
  );
}
