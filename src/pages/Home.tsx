import { Link, useNavigate } from 'react-router';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Bus,
  ClipboardList,
  Compass,
  FileSpreadsheet,
  Hammer,
  MapPin,
  Scale,
  Users,
} from 'lucide-react';
import Hero from '../components/sections/Hero';
import CityDemographicsSection from '../components/sections/CityDemographicsSection';
import SEO from '../components/SEO';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import { cityProfile } from '../data/butuan';
import { charterOffices } from '../data/charterOffices';
import { handleRowClick, handleRowKeyDown } from '../lib/tableRow';

const featuredOffices = [
  { slug: 'cbpld', count: 12, summary: 'Business permits, renewals & clearances' },
  { slug: 'ccrd', count: 13, summary: 'Birth, marriage, death & civil records' },
  { slug: 'chd', count: 25, summary: 'Health centers, vaccines & sanitary permits' },
  { slug: 'bmc', count: 13, summary: 'Outpatient, CT scan, X-ray & PhilHealth' },
  { slug: 'cswdd', count: 17, summary: 'Senior (OSCA), PWD, Solo Parent & aid' },
  { slug: 'ctd', count: 11, summary: 'Real property tax, cedula & tax clearance' },
  { slug: 'cbmd', count: 18, summary: 'Building, occupancy & electrical permits' },
  { slug: 'casd', count: 17, summary: 'Tax declarations & property assessment' },
];

const transparencyRows = [
  {
    to: '/charter',
    scope: '302 Services',
    title: 'Citizen’s Charter 2026',
    italic: false,
    description: 'Requirements, fees, processing times & printable checklists.',
    icon: <ClipboardList className="h-4 w-4 text-ed-navy" />,
  },
  {
    to: '/routes',
    scope: 'R1–R7 & R14',
    title: 'Lugar lang!',
    italic: true,
    description: 'Interactive Butuan multicab route map & trip planner.',
    icon: <Bus className="h-4 w-4 text-ed-navy" />,
  },
  {
    to: '/tourism',
    scope: '14 Spots · 4 Festivals',
    title: 'Tourism & Heritage',
    italic: false,
    description: 'Museums, Mt. Mayapay, festivals, palagsing & travel guides.',
    icon: <Compass className="h-4 w-4 text-ed-navy" />,
  },
  {
    to: '/officials',
    scope: '2025–2028 Term',
    title: 'City Officials & Offices',
    italic: false,
    description: 'Mayor, Vice Mayor, 17th City Council, 27 committees & 30 offices.',
    icon: <Users className="h-4 w-4 text-ed-navy" />,
  },
  {
    to: '/budget',
    scope: cityProfile.fy2026Budget,
    title: 'Budget & Audit',
    italic: false,
    description: 'Annual appropriations, COA audits, DBM releases & PhilGEPS.',
    icon: <FileSpreadsheet className="h-4 w-4 text-ed-navy" />,
  },
  {
    to: '/projects',
    scope: 'FY 2025–2026',
    title: 'Public Projects',
    italic: false,
    description: 'Flood control, roads, hospital & city infrastructure.',
    icon: <Hammer className="h-4 w-4 text-ed-navy" />,
  },
  {
    to: '/ordinances',
    scope: cityProfile.spNumber,
    title: 'Ordinances & Codes',
    italic: false,
    description: 'Local ordinances, annual appropriations & codified city laws.',
    icon: <Scale className="h-4 w-4 text-ed-navy" />,
  },
  {
    to: '/barangays',
    scope: `${cityProfile.barangayCount} Barangays`,
    title: 'Barangay Directory',
    italic: false,
    description: '27 Poblacion and 59 urban & rural barangays.',
    icon: <MapPin className="h-4 w-4 text-ed-navy" />,
  },
  {
    to: '/contacts',
    scope: '24/7 Emergency',
    title: 'Emergency Hotlines',
    italic: false,
    urgent: true,
    description: '911, CDRRMD Rescue, BFP Fire, PNP Stations 1–5 & City Hall.',
    icon: <AlertTriangle className="h-4 w-4 text-ed-red" />,
  },
];

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <>
      <SEO
        title="Home"
        description="BetterButuan — Independent, community-maintained digital transparency and public services portal for Butuan City, Caraga Region XIII."
        keywords="Butuan City, BetterButuan, BetterGov, Caraga, Agusan del Norte, officials, budget, projects, ordinances, barangays, public services"
      />
      <main className="flex-grow">
        <Hero />

        <CityDemographicsSection />

        <Section tone="tint">
          <SectionHeader
            index="02"
            label="Directory"
            title="Public Records & Services"
          />
          <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                  <th className="w-[26%] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Section
                  </th>
                  <th className="px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Summary
                  </th>
                  <th className="w-36 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Scope
                  </th>
                  <th className="w-20 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Go
                  </th>
                </tr>
              </thead>
              <tbody>
                {transparencyRows.map(row => (
                  <tr
                    key={row.to}
                    role="link"
                    tabIndex={0}
                    onClick={e => handleRowClick(e, () => navigate(row.to))}
                    onKeyDown={e => handleRowKeyDown(e, () => navigate(row.to))}
                    className="cursor-pointer border-b border-ed-rule transition-colors hover:bg-ed-paper-2/80"
                  >
                    <td className="px-4 py-2.5">
                      <Link
                        to={row.to}
                        className="group inline-flex items-center gap-2 no-underline"
                      >
                        <span className="shrink-0">{row.icon}</span>
                        <span
                          className={`font-display text-sm font-bold group-hover:underline ${
                            row.urgent
                              ? 'text-ed-red'
                              : 'text-ed-ink group-hover:text-ed-navy'
                          }${row.italic ? ' italic' : ''}`}
                        >
                          {row.title}
                        </span>
                      </Link>
                    </td>
                    <td className="px-4 py-2.5 text-xs text-ed-ink-2">
                      {row.description}
                    </td>
                    <td
                      data-label="Scope"
                      className="px-4 py-2.5 font-mono text-[11px]"
                    >
                      <span
                        className={`inline-block border px-2 py-0.5 font-semibold ${
                          row.urgent
                            ? 'border-ed-red/40 bg-ed-red/5 text-ed-red'
                            : 'border-ed-rule bg-ed-paper-2 text-ed-navy'
                        }`}
                      >
                        {row.scope}
                      </span>
                    </td>
                    <td
                      data-cell="action"
                      className="px-4 py-2.5 text-right"
                    >
                      <Link
                        to={row.to}
                        className={`inline-flex items-center gap-1 whitespace-nowrap font-mono text-xs font-semibold no-underline hover:underline ${
                          row.urgent ? 'text-ed-red' : 'text-ed-navy'
                        }`}
                      >
                        Open
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-ed-rule pb-3">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ed-navy">
                03 <span className="text-ed-ink-4">·</span>{' '}
                <span className="text-ed-ink-3">City Hall</span>
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-ed-ink md:text-2xl">
                Frontline City Offices
              </h2>
            </div>
            <Link
              to="/offices"
              className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-ed-navy no-underline hover:underline"
            >
              All 29 Offices
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                  <th className="w-20 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Code
                  </th>
                  <th className="w-[34%] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Office
                  </th>
                  <th className="px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Key Services
                  </th>
                  <th className="w-20 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Count
                  </th>
                  <th className="w-20 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Go
                  </th>
                </tr>
              </thead>
              <tbody>
                {featuredOffices.map(item => {
                  const office = charterOffices[item.slug];
                  const href = `/offices/${item.slug}`;
                  return (
                    <tr
                      key={item.slug}
                      role="link"
                      tabIndex={0}
                      onClick={e => handleRowClick(e, () => navigate(href))}
                      onKeyDown={e => handleRowKeyDown(e, () => navigate(href))}
                      className="cursor-pointer border-b border-ed-rule transition-colors hover:bg-ed-paper-2/80"
                    >
                      <td className="px-4 py-2.5">
                        <span className="inline-block border border-ed-rule bg-ed-paper-2 px-1.5 py-0.5 font-mono text-[11px] font-bold text-ed-navy">
                          {office.acronym}
                        </span>
                      </td>
                      <td className="px-4 py-2.5">
                        <Link
                          to={`/offices/${item.slug}`}
                          className="font-display text-sm font-bold text-ed-ink no-underline hover:text-ed-navy hover:underline"
                        >
                          {office.name}
                        </Link>
                      </td>
                      <td className="px-4 py-2.5 text-xs text-ed-ink-2">
                        {item.summary}
                      </td>
                      <td
                        data-label="Services"
                        className="px-4 py-2.5 text-right font-mono text-xs text-ed-ink-3"
                      >
                        {item.count}
                      </td>
                      <td
                        data-cell="action"
                        className="px-4 py-2.5 text-right"
                      >
                        <Link
                          to={`/offices/${item.slug}`}
                          className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-xs font-semibold text-ed-navy no-underline hover:underline"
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
        </Section>

        <Section tone="tint" className="py-5 md:py-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5 text-xs text-ed-ink-2">
              <Building2 className="h-4 w-4 shrink-0 text-ed-navy" />
              <span>
                Independent BetterGov.ph community portal for Butuan City (₱0
                cost to taxpayers). Official site:{' '}
                <a
                  href={cityProfile.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-ed-navy underline"
                >
                  butuan.gov.ph
                </a>
              </span>
            </div>
            <a
              href="https://lgu.bettergov.ph"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 font-mono text-xs font-semibold text-ed-navy no-underline hover:underline"
            >
              BetterLGU Directory →
            </a>
          </div>
        </Section>
      </main>
    </>
  );
};

export default Home;
