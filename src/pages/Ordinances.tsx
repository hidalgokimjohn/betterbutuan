import { useMemo, useState } from 'react';
import { ExternalLink, FileText, Search } from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import {
  cityProfile,
  ordinancesList,
  type OrdinanceRecord,
} from '../data/butuan';

const CATEGORIES: Array<'All' | OrdinanceRecord['category']> = [
  'All',
  'Appropriations',
  'Social Protection',
  'Codified Local Law',
];

export default function Ordinances() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ordinancesList.filter(ord => {
      const matchesCat =
        selectedCategory === 'All' || ord.category === selectedCategory;
      const matchesQuery =
        !q ||
        ord.title.toLowerCase().includes(q) ||
        ord.number.toLowerCase().includes(q) ||
        ord.summary.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <>
      <SEO
        title="Ordinances & Resolutions"
        description={`City ordinances, codified local laws, and 17th Sangguniang Panlungsod legislative records for ${cityProfile.name}.`}
      />

      <section className="border-b border-ed-rule bg-ed-paper-2 py-10 md:py-14">
        <Container>
          <Breadcrumbs
            className="mb-6"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Ordinances & Resolutions', href: '/ordinances' },
            ]}
          />
          <p className="eyebrow text-ed-navy">{cityProfile.spNumber}</p>
          <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-ink">
            City Ordinances &amp; Local Codes
          </h1>
          <p className="mt-4 max-w-[760px] text-lg leading-relaxed text-ed-ink-2 max-md:text-base">
            Curated index of recent Sangguniang Panlungsod enactments and
            codified municipal laws governing Butuan City. Full PDF copies and
            session journals are hosted on the official SP portal.
          </p>
        </Container>
      </section>

      <Section>
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(category => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  selectedCategory === category
                    ? 'border-ed-navy bg-ed-navy text-white'
                    : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ed-ink-4" />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search ordinances or codes…"
              aria-label="Search ordinances"
              className="w-full border border-ed-rule-strong bg-ed-paper py-2 pr-4 pl-10 text-sm text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:outline-none"
            />
          </div>
        </div>

        <div className="divide-y divide-ed-rule border border-ed-rule bg-ed-paper">
          {filtered.map(ord => (
            <article
              key={ord.title}
              className="flex flex-col justify-between gap-4 p-6 md:flex-row md:items-start"
            >
              <div className="max-w-[760px]">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="eyebrow text-ed-navy">{ord.category}</span>
                  <span className="font-mono text-xs text-ed-ink-4">
                    {ord.number} · {ord.year}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-ed-ink">
                  {ord.title}
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-ed-ink-2">
                  {ord.summary}
                </p>
                <p className="mt-3 font-mono text-xs text-ed-ink-4">
                  {ord.term}
                </p>
              </div>

              <a
                href={ord.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 border border-ed-navy px-4 py-2.5 text-xs font-semibold text-ed-navy no-underline transition-colors hover:bg-ed-navy hover:text-white"
              >
                <FileText className="h-3.5 w-3.5" />
                Official SP Archive
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-8 border border-ed-rule bg-ed-paper-2 p-6">
          <h3 className="font-display text-lg font-bold text-ed-ink">
            Looking for a specific ordinance number or resolution?
          </h3>
          <p className="mt-2 max-w-[700px] text-sm leading-relaxed text-ed-ink-2">
            Browse the full searchable database of 16th and 17th Sangguniang
            Panlungsod ordinances, resolutions, and committee hearing updates
            directly on{' '}
            <a
              href={cityProfile.spWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ed-navy underline"
            >
              sp.butuan.gov.ph
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
