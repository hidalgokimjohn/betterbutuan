import { Link } from 'react-router';
import {
  AlertTriangle,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquareWarning,
  Phone,
} from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { cityProfile, emergencyHotlines } from '../data/butuan';
import { charterOffices, feedbackMechanism } from '../data/charterOffices';

export default function Contacts() {
  const emergencyRows = emergencyHotlines
    .filter(g => g.category !== 'City Hall')
    .flatMap(group =>
      group.numbers.map(entry => ({
        category: group.category,
        agency: group.agency,
        label: entry.label,
        number: entry.number,
        email: group.email,
      }))
    );

  const cityHallGroup = emergencyHotlines.find(g => g.category === 'City Hall');

  const officialPortals = [
    {
      name: 'City Government of Butuan Official Portal',
      scope: 'Executive Announcements & Online Services',
      href: cityProfile.officialWebsite,
    },
    {
      name: 'Sangguniang Panlungsod ng Butuan',
      scope: 'City Ordinances, Resolutions & Sessions',
      href: cityProfile.spWebsite,
    },
    {
      name: 'BetterLGU Directory — BetterGov.ph',
      scope: 'Community Civic Portal Network',
      href: 'https://lgu.bettergov.ph',
    },
    {
      name: 'Freedom of Information Philippines (eFOI)',
      scope: 'Public Records Requests',
      href: 'https://www.foi.gov.ph',
    },
  ];

  const satellites = [
    ...(charterOffices.chd.satellites ?? []).map(s => ({
      ...s,
      parent: 'City Health Department (CHD)',
    })),
    ...(charterOffices.cswdd.satellites ?? []).map(s => ({
      ...s,
      parent: 'City Social Welfare (CSWDD)',
    })),
  ];

  return (
    <>
      <SEO
        title="Contacts & Emergency Hotlines"
        description={`24/7 emergency hotlines (CDRRMD, BFP Fire, PNP Butuan City Police Stations 1–5) and Butuan City Hall contact information.`}
      />

      {/* Alert Red reserved strictly for emergency services */}
      <section className="bg-ed-red py-10 text-white md:py-12">
        <Container>
          <Breadcrumbs
            className="mb-6 text-white/80 [&_a]:text-white/85 [&_span]:text-white"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Contacts & Emergency Hotlines', href: '/contacts' },
            ]}
          />
          <div className="flex items-start gap-4">
            <AlertTriangle className="mt-1 h-8 w-8 shrink-0" aria-hidden />
            <div>
              <p className="eyebrow text-white/85">
                24/7 Emergency Response · Butuan City
              </p>
              <h1 className="mt-2 font-display text-[clamp(30px,5vw,52px)] font-bold leading-[1.05] tracking-[-0.02em] text-white">
                Emergency Hotlines &amp; City Contacts
              </h1>
              <p className="mt-3 max-w-[720px] text-base leading-relaxed text-white/90">
                Save these verified numbers for immediate disaster, medical,
                fire, or police assistance anywhere in Butuan City. National
                Emergency Hotline: <strong>911</strong>.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <SectionHeader
          index="01"
          label="Emergency Services"
          title="Disaster, Medical, Fire & Police Hotlines"
          description="Sourced from official City Government of Butuan (butuan.gov.ph) public directories."
        />

        <div className="overflow-x-auto border border-ed-rule border-t-4 border-t-ed-red bg-ed-paper">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                <th className="w-40 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-red-ink">
                  Category
                </th>
                <th className="w-[26%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Agency
                </th>
                <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Desk / Station
                </th>
                <th className="w-56 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Emergency Number
                </th>
                <th className="w-48 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Email
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-ed-rule bg-ed-red/5">
                <td className="px-4 py-3 font-mono text-xs font-bold uppercase text-ed-red">
                  National
                </td>
                <td className="px-4 py-3 font-display text-sm font-bold text-ed-ink">
                  National Emergency Hotline
                </td>
                <td className="px-4 py-3 text-xs text-ed-ink-2">
                  All Emergencies (Police, Fire, Medical, Rescue)
                </td>
                <td className="px-4 py-3 font-mono text-sm font-bold text-ed-red">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5" />
                    911
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-ed-ink-4">—</td>
              </tr>
              {emergencyRows.map(row => (
                <tr
                  key={`${row.agency}-${row.label}`}
                  className="border-b border-ed-rule transition-colors hover:bg-ed-paper-2/60"
                >
                  <td className="px-4 py-3 align-top">
                    <span className="inline-block border border-ed-red/30 bg-ed-red/5 px-2 py-0.5 font-mono text-[11px] font-semibold text-ed-red-ink">
                      {row.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-top font-display text-sm font-bold text-ed-ink">
                    {row.agency}
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-ed-ink-2">
                    {row.label}
                  </td>
                  <td className="px-4 py-3 align-top font-mono text-sm font-semibold text-ed-ink">
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-ed-red" />
                      {row.number}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-top text-xs">
                    {row.email ? (
                      <a
                        href={`mailto:${row.email}`}
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-ed-navy underline break-all"
                      >
                        <Mail className="h-3 w-3 shrink-0" />
                        {row.email}
                      </a>
                    ) : (
                      <span className="text-ed-ink-4">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="tint">
        <SectionHeader
          index="02"
          label="City Government Offices"
          title="Butuan City Hall & Verified Portals"
          description="For permits, civil registry, tax payments, and non-emergency city services (Mon–Fri, 8:00 AM – 5:00 PM)."
        />

        <div className="mb-6 overflow-x-auto border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                <th className="w-[30%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  City Hall Desk / Detail
                </th>
                <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Information
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-ed-rule">
                <td className="px-4 py-3 font-display text-sm font-bold text-ed-ink">
                  City Hall Complex Address
                </td>
                <td className="px-4 py-3 text-sm text-ed-ink-2">
                  <span className="inline-flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ed-navy" />
                    <span>{cityProfile.cityHallAddress}</span>
                  </span>
                </td>
              </tr>
              {cityHallGroup?.numbers.map(n => (
                <tr key={n.label} className="border-b border-ed-rule">
                  <td className="px-4 py-3 font-display text-sm font-bold text-ed-ink">
                    {n.label}
                  </td>
                  <td className="px-4 py-3 font-mono text-sm font-semibold text-ed-ink">
                    <span className="inline-flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 text-ed-navy" />
                      {n.number}
                    </span>
                  </td>
                </tr>
              ))}
              <tr className="border-b border-ed-rule">
                <td className="px-4 py-3 font-display text-sm font-bold text-ed-ink">
                  Regular Office Hours
                </td>
                <td className="px-4 py-3 text-sm text-ed-ink-2">
                  Monday to Friday, 8:00 AM – 5:00 PM (excluding national and
                  local holidays)
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                <th className="w-[38%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Official Digital Portal
                </th>
                <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Coverage
                </th>
                <th className="w-28 px-4 py-3 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Open
                </th>
              </tr>
            </thead>
            <tbody>
              {officialPortals.map(item => (
                <tr
                  key={item.href}
                  className="border-b border-ed-rule transition-colors hover:bg-ed-paper-2/60"
                >
                  <td className="px-4 py-3 font-display text-sm font-bold text-ed-ink">
                    {item.name}
                  </td>
                  <td className="px-4 py-3 text-xs text-ed-ink-2">
                    {item.scope}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-xs font-semibold text-ed-navy no-underline hover:underline"
                    >
                      Visit
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <SectionHeader
          index="03"
          label="2026 Charter Health & Social Satellites"
          title="Main Health Centers, OSCA & PDAO"
          description="Direct barangay-accessible satellite offices from Pages 1538–1540 of the 2026 Citizen’s Charter."
        />

        <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[740px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                <th className="w-[26%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Satellite Office
                </th>
                <th className="w-48 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Parent Office
                </th>
                <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Address
                </th>
                <th className="w-52 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Contact &amp; Email
                </th>
              </tr>
            </thead>
            <tbody>
              {satellites.map(sat => (
                <tr
                  key={sat.name}
                  className="border-b border-ed-rule transition-colors hover:bg-ed-paper-2/60"
                >
                  <td className="px-4 py-3 align-top font-display text-sm font-bold text-ed-ink">
                    {sat.name}
                  </td>
                  <td className="px-4 py-3 align-top font-mono text-[11px] text-ed-navy">
                    {sat.parent}
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-ed-ink-2">
                    {sat.address}
                  </td>
                  <td className="px-4 py-3 align-top text-xs">
                    {sat.contact && (
                      <div className="font-mono font-semibold text-ed-ink">
                        {sat.contact}
                      </div>
                    )}
                    {sat.email && (
                      <a
                        href={`mailto:${sat.email}`}
                        className="mt-0.5 inline-block font-mono text-[11px] text-ed-navy underline break-all"
                      >
                        {sat.email}
                      </a>
                    )}
                    {!sat.contact && !sat.email && (
                      <span className="text-ed-ink-4">Walk-in desk</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10">
          <div className="mb-4 flex items-center gap-2 text-ed-navy">
            <MessageSquareWarning className="h-5 w-5" />
            <span className="eyebrow">
              Citizen’s Charter Feedback &amp; Complaints (ARTA / RA 11032)
            </span>
          </div>
          <p className="mb-4 max-w-[780px] text-sm leading-relaxed text-ed-ink-2">
            {feedbackMechanism.howToSendFeedback}{' '}
            {feedbackMechanism.processingSla}
          </p>

          <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                  <th className="w-[32%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Feedback / Complaints Agency
                  </th>
                  <th className="w-56 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Hotline / Channel
                  </th>
                  <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Coverage
                  </th>
                </tr>
              </thead>
              <tbody>
                {feedbackMechanism.nationalHotlines.map(item => (
                  <tr
                    key={item.agency}
                    className="border-b border-ed-rule transition-colors hover:bg-ed-paper-2/60"
                  >
                    <td className="px-4 py-3 font-display text-sm font-bold text-ed-ink">
                      {item.agency}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-bold text-ed-navy">
                      {item.contact}
                    </td>
                    <td className="px-4 py-3 text-xs text-ed-ink-2">
                      {item.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6">
            <Link
              to="/offices"
              className="inline-flex items-center gap-2 border border-ed-navy bg-ed-paper px-4 py-2.5 text-xs font-semibold text-ed-navy no-underline transition-colors hover:bg-ed-navy hover:text-white"
            >
              View All 29 City Offices &amp; Services →
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
