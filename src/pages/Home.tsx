import { Link } from 'react-router';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Bus,
  ClipboardList,
  FileSpreadsheet,
  Hammer,
  MapPin,
  Scale,
  Users,
} from 'lucide-react';
import Hero from '../components/sections/Hero';
import GovernmentActivitySection from '../components/home/GovernmentActivitySection';
import SEO from '../components/SEO';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import { cityProfile } from '../data/butuan';
import { charterOffices } from '../data/charterOffices';

const featuredOffices = [
  { slug: 'cbpld', count: 12, summary: 'New business permits, annual renewals, Mayor’s Clearance, occupational & special permits.' },
  { slug: 'ccrd', count: 13, summary: 'Birth, marriage & death registrations, marriage licenses, RA 9048/10172 petitions & annotations.' },
  { slug: 'chd', count: 25, summary: 'Consultations, vaccines, maternal care, TB-DOTS, sanitary permits & 5 Main Health Centers.' },
  { slug: 'bmc', count: 13, summary: 'CT Scan, Ultrasound, X-ray, Animal Bite, Outpatient Clinic, PhilHealth & Medical Social Welfare.' },
  { slug: 'cswdd', count: 17, summary: 'OSCA Senior Citizen ID, PWD ID, Solo Parent, PhilHealth/POS, social pension & financial aid.' },
  { slug: 'ctd', count: 11, summary: 'Real Property Tax billing & clearance, transfer tax, cedula, professional tax & weights/measures.' },
  { slug: 'cbmd', count: 18, summary: 'Building permits, occupancy certificates, electrical, fencing, demolition & signage permits.' },
  { slug: 'casd', count: 17, summary: 'New land/building/machinery assessment, CTC of Tax Declarations, property trace & transfers.' },
];

const transparencyRows = [
  {
    to: '/charter',
    scope: '302 Services · 29 Offices',
    title: 'Citizen’s Charter 2026',
    italic: false,
    description:
      'Search all 302 official Butuan City services—requirements checklists, fees, processing times, printable sheets, office floors, and emails.',
    icon: <ClipboardList className="h-4 w-4 text-ed-navy" />,
  },
  {
    to: '/routes',
    scope: 'R1–R7 & R14 · 45 Stops',
    title: 'Lugar lang!',
    italic: true,
    description:
      'Interactive Butuan City multicab route map & commuter trip planner (LPTRP Oct 2026) — City Hall, SM, Robinsons, CSU, Airport & BMC.',
    icon: <Bus className="h-4 w-4 text-ed-navy" />,
  },
  {
    to: '/officials',
    scope: '2025–2028 Term · 17 Officials',
    title: 'City Officials & 29 Departments',
    italic: false,
    description:
      'City Mayor Hon. Law Fortun, Vice Mayor Hon. Reyn Desiata, Rep. Joboy Aquino II, 17th SP councilors, 27 committees, and office directory.',
    icon: <Users className="h-4 w-4 text-ed-navy" />,
  },
  {
    to: '/budget',
    scope: cityProfile.fy2026Budget,
    title: 'Budget & Fiscal Transparency',
    italic: false,
    description:
      'Annual appropriations overview, 20% Development Fund, 5% LDRRMF, COA annual audit reports, DBM releases, and PhilGEPS notices.',
    icon: <FileSpreadsheet className="h-4 w-4 text-ed-navy" />,
  },
  {
    to: '/projects',
    scope: 'FY 2025–2026',
    title: 'Public Projects & Infrastructure',
    italic: false,
    description:
      'Lower Agusan flood control, urban drainage phases, local road concreting, Butuan Medical Center upgrades, and heritage restorations.',
    icon: <Hammer className="h-4 w-4 text-ed-navy" />,
  },
  {
    to: '/ordinances',
    scope: cityProfile.spNumber,
    title: 'Ordinances & Local Codes',
    italic: false,
    description:
      'FY 2026 Annual Appropriations, SGBV immediate assistance ordinance, traffic, revenue, market, environment, and children’s welfare codes.',
    icon: <Scale className="h-4 w-4 text-ed-navy" />,
  },
  {
    to: '/barangays',
    scope: `${cityProfile.barangayCount} Barangays`,
    title: 'Barangay Directory',
    italic: false,
    description:
      'Searchable directory of all 86 Butuan City barangays across 27 Poblacion (Barangays 1–27) and 59 non-poblacion urban and rural communities.',
    icon: <MapPin className="h-4 w-4 text-ed-navy" />,
  },
  {
    to: '/contacts',
    scope: '24/7 Emergency',
    title: 'Emergency Hotlines & City Hall',
    italic: false,
    urgent: true,
    description:
      'Verified emergency numbers for CDRRMD Disaster & Medical Rescue, BFP Fire Central Station (160), PNP BCPO Stations 1–5, and City Hall.',
    icon: <AlertTriangle className="h-4 w-4 text-ed-red" />,
  },
];

const Home: React.FC = () => {
  return (
    <>
      <SEO
        title="Home"
        description="BetterButuan — Independent, community-maintained digital transparency and public services portal for Butuan City, Caraga Region XIII."
        keywords="Butuan City, BetterButuan, BetterGov, Caraga, Agusan del Norte, officials, budget, projects, ordinances, barangays, public services"
      />
      <main className="flex-grow">
        <Hero />

        <Section tone="tint">
          <SectionHeader
            index="01"
            label="Transparency Hub"
            title="Public Records & Portal Directory"
            description="Quick tabular navigation to Butuan City’s Citizen’s Charter, commuter route map, elected officials, budget, projects, laws, barangays, and emergency hotlines."
          />
          <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                  <th className="w-[26%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Section
                  </th>
                  <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    What You Can Find
                  </th>
                  <th className="w-48 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Coverage
                  </th>
                  <th className="w-24 px-4 py-3 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Open
                  </th>
                </tr>
              </thead>
              <tbody>
                {transparencyRows.map(row => (
                  <tr
                    key={row.to}
                    className="border-b border-ed-rule transition-colors hover:bg-ed-paper-2/60"
                  >
                    <td className="px-4 py-3.5 align-top">
                      <Link
                        to={row.to}
                        className="group inline-flex items-center gap-2.5 no-underline"
                      >
                        <span className="shrink-0">{row.icon}</span>
                        <span
                          className={`font-display text-base font-bold group-hover:underline ${
                            row.urgent ? 'text-ed-red' : 'text-ed-ink group-hover:text-ed-navy'
                          }${row.italic ? ' italic' : ''}`}
                        >
                          {row.title}
                        </span>
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 align-top text-sm leading-relaxed text-ed-ink-2">
                      {row.description}
                    </td>
                    <td className="px-4 py-3.5 align-top font-mono text-xs text-ed-ink-3">
                      <span
                        className={`inline-block border px-2 py-0.5 text-[11px] font-semibold ${
                          row.urgent
                            ? 'border-ed-red/40 bg-ed-red/5 text-ed-red'
                            : 'border-ed-rule bg-ed-paper-2 text-ed-navy'
                        }`}
                      >
                        {row.scope}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 align-top text-right">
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
          <SectionHeader
            index="02"
            label="City Offices & Services"
            title="Frontline Butuan City Hall Offices"
            description="Jump straight into high-traffic City Government departments to view office location, email, phone, and corresponding 2026 Citizen’s Charter services."
          />
          <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                  <th className="w-24 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Code
                  </th>
                  <th className="w-[28%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    City Office
                  </th>
                  <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Key Public Services
                  </th>
                  <th className="w-28 px-4 py-3 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Services
                  </th>
                  <th className="w-24 px-4 py-3 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Open
                  </th>
                </tr>
              </thead>
              <tbody>
                {featuredOffices.map(item => {
                  const office = charterOffices[item.slug];
                  return (
                    <tr
                      key={item.slug}
                      className="border-b border-ed-rule transition-colors hover:bg-ed-paper-2/60"
                    >
                      <td className="px-4 py-3.5 align-top">
                        <span className="inline-block border border-ed-rule bg-ed-paper-2 px-2 py-0.5 font-mono text-xs font-bold text-ed-navy">
                          {office.acronym}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <Link
                          to={`/offices/${item.slug}`}
                          className="font-display text-base font-bold text-ed-ink no-underline hover:text-ed-navy hover:underline"
                        >
                          {office.name}
                        </Link>
                      </td>
                      <td className="px-4 py-3.5 align-top text-xs leading-relaxed text-ed-ink-2">
                        {item.summary}
                      </td>
                      <td className="px-4 py-3.5 align-top text-right font-mono text-xs font-semibold text-ed-ink">
                        {item.count}
                      </td>
                      <td className="px-4 py-3.5 align-top text-right">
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
          <div className="mt-6">
            <Link
              to="/offices"
              className="inline-flex items-center gap-2 border border-ed-navy bg-ed-paper px-5 py-3 text-sm font-semibold text-ed-navy no-underline transition-colors hover:bg-ed-navy hover:text-white"
            >
              Explore All 29 City Offices &amp; Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Section>

        <GovernmentActivitySection />

        <Section>
          <div className="flex flex-col justify-between gap-6 border border-ed-rule bg-ed-paper-2 p-6 md:flex-row md:items-center md:p-8">
            <div className="max-w-[740px]">
              <div className="flex items-center gap-2 text-ed-navy">
                <Building2 className="h-4 w-4" />
                <span className="eyebrow">Independent Civic Portal</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-ed-ink">
                Built by the community under BetterGov.ph
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
                BetterButuan is an open-source, volunteer-maintained portal
                independent of the official City Government website (
                <a
                  href={cityProfile.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-ed-navy underline"
                >
                  butuan.gov.ph
                </a>
                ). Cost to the people of Butuan City: <strong>₱0</strong>.
              </p>
            </div>
            <a
              href="https://lgu.bettergov.ph"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center border border-ed-navy bg-ed-paper px-5 py-3 text-sm font-semibold text-ed-navy no-underline transition-colors hover:bg-ed-navy hover:text-white"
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
