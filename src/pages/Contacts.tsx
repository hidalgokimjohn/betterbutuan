import { Link } from 'react-router';
import {
  AlertTriangle,
  Building2,
  ExternalLink,
  HeartPulse,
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
  const emergencyGroups = emergencyHotlines.filter(
    g => g.category !== 'City Hall'
  );
  const cityHallGroup = emergencyHotlines.find(g => g.category === 'City Hall');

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

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {emergencyGroups.map(group => (
            <article
              key={group.agency}
              className="flex flex-col justify-between border-t-4 border-r border-b border-l border-ed-rule border-t-ed-red bg-ed-paper p-6"
            >
              <div>
                <span className="eyebrow text-ed-red-ink">
                  {group.category}
                </span>
                <h2 className="mt-2 font-display text-xl font-bold text-ed-ink">
                  {group.agency}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
                  {group.description}
                </p>

                <ul className="mt-5 divide-y divide-ed-rule border-t border-ed-rule">
                  {group.numbers.map(entry => (
                    <li
                      key={entry.label}
                      className="flex flex-col gap-0.5 py-3"
                    >
                      <span className="text-xs text-ed-ink-4">
                        {entry.label}
                      </span>
                      <span className="flex items-center gap-2 font-mono text-sm font-semibold text-ed-ink">
                        <Phone className="h-3.5 w-3.5 text-ed-red" />
                        {entry.number}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {group.email && (
                <div className="mt-4 flex items-center gap-2 border-t border-ed-rule pt-4 text-xs text-ed-ink-2">
                  <Mail className="h-3.5 w-3.5 text-ed-navy" />
                  <a
                    href={`mailto:${group.email}`}
                    className="font-mono text-ed-navy underline"
                  >
                    {group.email}
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section tone="tint">
        <SectionHeader
          index="02"
          label="City Government Offices"
          title="Butuan City Hall & Official Channels"
          description="For permits, civil registry, tax payments, and non-emergency city services."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="border border-ed-rule bg-ed-paper p-6">
            <div className="flex items-center gap-2 text-ed-navy">
              <Building2 className="h-5 w-5" />
              <span className="eyebrow">City Hall Complex</span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold text-ed-ink">
              Office of the City Mayor &amp; City Hall
            </h3>
            <div className="mt-4 space-y-3 text-sm text-ed-ink-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ed-navy" />
                <span>{cityProfile.cityHallAddress}</span>
              </div>
              {cityHallGroup?.numbers.map(n => (
                <div key={n.label} className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-ed-navy" />
                  <span>
                    <strong className="text-ed-ink">{n.label}:</strong>{' '}
                    <span className="font-mono">{n.number}</span>
                  </span>
                </div>
              ))}
              <p className="pt-2 text-xs text-ed-ink-4">
                Office Hours: Monday to Friday, 8:00 AM – 5:00 PM (excluding
                national and local holidays).
              </p>
            </div>
          </div>

          <div className="border border-ed-rule bg-ed-paper p-6">
            <span className="eyebrow text-ed-navy">Official LGU Websites</span>
            <h3 className="mt-3 font-display text-2xl font-bold text-ed-ink">
              Verified Digital Portals
            </h3>
            <ul className="mt-4 divide-y divide-ed-rule">
              {[
                {
                  name: 'City Government of Butuan Official Portal',
                  href: cityProfile.officialWebsite,
                },
                {
                  name: 'Sangguniang Panlungsod ng Butuan (Ordinances)',
                  href: cityProfile.spWebsite,
                },
                {
                  name: 'BetterLGU Directory — BetterGov.ph',
                  href: 'https://lgu.bettergov.ph',
                },
                {
                  name: 'Freedom of Information Philippines (eFOI)',
                  href: 'https://www.foi.gov.ph',
                },
              ].map(item => (
                <li key={item.href} className="py-3">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 text-sm font-semibold text-ed-navy no-underline hover:underline"
                  >
                    <span>{item.name}</span>
                    <ExternalLink className="h-4 w-4 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section>
        <SectionHeader
          index="03"
          label="2026 Charter Health & Social Satellites"
          title="Main Health Centers, OSCA & PDAO"
          description="Direct barangay-accessible satellite offices from Pages 1538–1540 of the 2026 Citizen’s Charter."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ...(charterOffices.chd.satellites ?? []),
            ...(charterOffices.cswdd.satellites ?? []),
          ].map(sat => (
            <div
              key={sat.name}
              className="border border-ed-rule bg-ed-paper p-5"
            >
              <div className="flex items-center gap-2 text-ed-navy">
                <HeartPulse className="h-4 w-4" />
                <span className="eyebrow text-[10px]">Satellite Office</span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-ed-ink">
                {sat.name}
              </h3>
              <p className="mt-1.5 text-xs text-ed-ink-2">{sat.address}</p>
              {sat.contact && (
                <p className="mt-2 font-mono text-xs font-semibold text-ed-ink">
                  {sat.contact}
                </p>
              )}
              {sat.email && (
                <a
                  href={`mailto:${sat.email}`}
                  className="mt-2 inline-block font-mono text-xs text-ed-navy underline"
                >
                  {sat.email}
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 border border-ed-rule bg-ed-paper-2 p-6 md:p-8">
          <div className="flex items-center gap-2 text-ed-navy">
            <MessageSquareWarning className="h-5 w-5" />
            <span className="eyebrow">
              Citizen’s Charter Feedback &amp; Complaints (ARTA / RA 11032)
            </span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold text-ed-ink">
            File Feedback or Report Service Delays
          </h3>
          <p className="mt-2 max-w-[760px] text-sm leading-relaxed text-ed-ink-2">
            {feedbackMechanism.howToSendFeedback}{' '}
            {feedbackMechanism.processingSla}
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {feedbackMechanism.nationalHotlines.map(item => (
              <div
                key={item.agency}
                className="border border-ed-rule bg-ed-paper p-4"
              >
                <p className="eyebrow text-[10px] text-ed-navy">
                  {item.agency}
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-ed-ink">
                  {item.contact}
                </p>
                <p className="mt-1 text-xs text-ed-ink-2">{item.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link
              to="/charter?view=offices"
              className="inline-flex items-center gap-2 border border-ed-navy bg-ed-paper px-4 py-2.5 text-xs font-semibold text-ed-navy no-underline transition-colors hover:bg-ed-navy hover:text-white"
            >
              View All 29 City Offices &amp; Emails →
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
