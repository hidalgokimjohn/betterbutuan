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
import LinkCard from '../components/ui/LinkCard';
import { cityProfile } from '../data/butuan';
import { charterOffices } from '../data/charterOffices';

const featuredOffices = [
  { slug: 'cbpld', count: '12 services', summary: 'New business permits, annual renewals, Mayor’s Clearance, occupational & special permits.' },
  { slug: 'ccrd', count: '13 services', summary: 'Birth, marriage & death registrations, marriage licenses, RA 9048/10172 petitions & annotations.' },
  { slug: 'chd', count: '25 services', summary: 'Consultations, vaccines, maternal care, TB-DOTS, sanitary permits & 5 Main Health Centers.' },
  { slug: 'bmc', count: '13 services', summary: 'CT Scan, Ultrasound, X-ray, Animal Bite, Outpatient Clinic, PhilHealth & Medical Social Welfare.' },
  { slug: 'cswdd', count: '17 services', summary: 'OSCA Senior Citizen ID, PWD ID, Solo Parent, PhilHealth/POS, social pension & financial aid.' },
  { slug: 'ctd', count: '11 services', summary: 'Real Property Tax billing & clearance, transfer tax, cedula, professional tax & weights/measures.' },
  { slug: 'cbmd', count: '18 services', summary: 'Building permits, occupancy certificates, electrical, fencing, demolition & signage permits.' },
  { slug: 'casd', count: '17 services', summary: 'New land/building/machinery assessment, CTC of Tax Declarations, property trace & transfers.' },
];

const transparencyCards = [
  {
    to: '/charter',
    eyebrow: '2026 Charter · 302 Services',
    title: 'Citizen’s Charter 2026',
    description:
      'Search all 302 official Butuan City services across 29 departments—requirements checklists, fees, processing times, office floors, and emails.',
    icon: <ClipboardList className="h-6 w-6" />,
  },
  {
    to: '/routes',
    eyebrow: 'Commuter Map · R1–R7 & R14',
    title: 'Lugar lang!',
    description:
      'Interactive Butuan City multicab route map & trip planner (LPTRP Oct 2026) — find which route goes to City Hall, SM, Robinsons, CSU, Airport & BMC.',
    icon: <Bus className="h-6 w-6" />,
  },
  {
    to: '/officials',
    eyebrow: '2025–2028 Term',
    title: 'City Officials & 29 Departments',
    description:
      'City Mayor Hon. Law Fortun, Vice Mayor Hon. Reyn Desiata, Rep. Joboy Aquino II, 17th Sangguniang Panlungsod councilors, and official office directory.',
    icon: <Users className="h-6 w-6" />,
  },
  {
    to: '/budget',
    eyebrow: cityProfile.fy2026Budget,
    title: 'Budget & Fiscal Transparency',
    description:
      'Annual appropriations overview, 20% Development Fund, 5% LDRRMF, COA annual audit reports, DBM releases, and PhilGEPS notices.',
    icon: <FileSpreadsheet className="h-6 w-6" />,
  },
  {
    to: '/projects',
    eyebrow: 'FY 2025–2026',
    title: 'Public Projects & Infrastructure',
    description:
      'Lower Agusan flood control, urban drainage phases, local road concreting, Butuan Medical Center upgrades, and heritage school restorations.',
    icon: <Hammer className="h-6 w-6" />,
  },
  {
    to: '/ordinances',
    eyebrow: cityProfile.spNumber,
    title: 'Ordinances & Local Codes',
    description:
      'FY 2026 Annual Appropriations, SGBV immediate assistance ordinance, traffic, revenue, market, environment, and children’s welfare codes.',
    icon: <Scale className="h-6 w-6" />,
  },
  {
    to: '/barangays',
    eyebrow: `${cityProfile.barangayCount} Barangays`,
    title: 'Barangay Directory',
    description:
      'Searchable directory of all 86 Butuan City barangays across 27 Poblacion (Barangays 1–27) and 59 non-poblacion urban and rural communities.',
    icon: <MapPin className="h-6 w-6" />,
  },
  {
    to: '/contacts',
    eyebrow: '24/7 Hotlines',
    title: 'Emergency Hotlines & City Hall',
    description:
      'Verified emergency numbers for CDRRMD Disaster & Medical Rescue, BFP Fire Central Station (160), PNP BCPO Stations 1–5, and City Hall.',
    icon: <AlertTriangle className="h-6 w-6 text-ed-red" />,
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
            title="Public Records & Accountability"
            description="Quick access to elected officials, annual budgets, infrastructure projects, local laws, barangays, and emergency hotlines in Butuan City."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {transparencyCards.map(card => (
              <LinkCard
                key={card.to}
                to={card.to}
                eyebrow={card.eyebrow}
                icon={card.icon}
                title={card.title}
                description={card.description}
              />
            ))}
          </div>
        </Section>

        <Section>
          <SectionHeader
            index="02"
            label="City Offices & Services"
            title="Browse by Butuan City Hall Office"
            description="Jump straight into any City Government department to view its floor/location, email, contact number, and all corresponding 2026 Citizen’s Charter services."
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredOffices.map(item => {
              const office = charterOffices[item.slug];
              return (
                <LinkCard
                  key={item.slug}
                  to={`/offices/${item.slug}`}
                  eyebrow={`${office.acronym} · ${item.count}`}
                  title={office.name}
                  description={item.summary}
                />
              );
            })}
          </div>
          <div className="mt-8">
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
