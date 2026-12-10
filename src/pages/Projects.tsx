import { useMemo, useState } from 'react';
import { ExternalLink, MapPin, Search } from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { cityProfile, publicProjects, type PublicProject } from '../data/butuan';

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

      <section className="border-b border-ed-rule bg-ed-paper-2 py-10 md:py-14">
        <Container>
          <Breadcrumbs
            className="mb-6"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Public Projects', href: '/projects' },
            ]}
          />
          <p className="eyebrow text-ed-navy">
            FY 2025–2026 Infrastructure &amp; Convergence
          </p>
          <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-ink">
            Public Projects in Butuan City
          </h1>
          <p className="mt-4 max-w-[760px] text-lg leading-relaxed text-ed-ink-2 max-md:text-base">
            Overview of major local development projects and national
            convergence works implemented by the City Government of Butuan,
            DPWH Region XIII, and the Butuan City District Engineering Office.
          </p>
        </Container>
      </section>

      <Section>
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {SECTORS.map(sector => (
              <button
                key={sector}
                type="button"
                onClick={() => setSelectedSector(sector)}
                className={`border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  selectedSector === sector
                    ? 'border-ed-navy bg-ed-navy text-white'
                    : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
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

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map(project => (
            <article
              key={project.id}
              className="flex flex-col justify-between border border-ed-rule bg-ed-paper p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="eyebrow text-ed-navy">{project.sector}</span>
                  <span className="border border-ed-rule bg-ed-paper-2 px-2.5 py-0.5 font-mono text-[11px] text-ed-ink-2">
                    {project.status} · {project.fiscalCycle}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-xl font-bold leading-snug text-ed-ink">
                  {project.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ed-ink-2">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 space-y-2 border-t border-ed-rule pt-4 text-xs text-ed-ink-3">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
                  <span>{project.location}</span>
                </div>
                <p>
                  <strong className="text-ed-ink">Implementing Agency:</strong>{' '}
                  {project.implementingAgency}
                </p>
                <p className="font-mono text-[11px] text-ed-ink-4">
                  Source: {project.source}
                </p>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="border border-ed-rule bg-ed-paper-2 p-8 text-center text-sm text-ed-ink-2">
            No projects match your current filter. Try clearing the search box
            or choosing &ldquo;All&rdquo;.
          </div>
        )}

        <div className="mt-10 flex flex-wrap gap-4 border-t border-ed-rule pt-8">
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
