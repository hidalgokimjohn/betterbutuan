import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowRight,
  Building2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Search,
  Users,
} from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { cityOfficials, cityProfile } from '../data/butuan';
import { charterOfficeList } from '../data/charterOffices';

export default function Officials() {
  const [deptQuery, setDeptQuery] = useState('');

  const executive = cityOfficials.filter(o => o.branch === 'Executive');
  const congressional = cityOfficials.filter(o => o.branch === 'Congressional');
  const councilors = cityOfficials.filter(o => o.branch === 'Legislative');
  const exOfficio = cityOfficials.filter(o => o.branch === 'Ex-Officio');

  const filteredDepartments = useMemo(() => {
    const q = deptQuery.trim().toLowerCase();
    if (!q) return charterOfficeList;
    return charterOfficeList.filter(
      d =>
        d.name.toLowerCase().includes(q) ||
        d.acronym.toLowerCase().includes(q) ||
        d.address.toLowerCase().includes(q) ||
        d.topic.toLowerCase().includes(q) ||
        (d.email && d.email.toLowerCase().includes(q))
    );
  }, [deptQuery]);

  return (
    <>
      <SEO
        title="City Officials & Departments"
        description={`Elected officials (2025–2028 term), 17th Sangguniang Panlungsod councilors, Lone District Representative, and City Hall departments of ${cityProfile.name}.`}
      />

      <section className="border-b border-ed-rule bg-ed-paper-2 py-10 md:py-14">
        <Container>
          <Breadcrumbs
            className="mb-6"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Officials & Departments', href: '/officials' },
            ]}
          />
          <p className="eyebrow text-ed-navy">
            {cityProfile.term} Term · {cityProfile.spNumber}
          </p>
          <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-ink">
            Officials &amp; City Departments
          </h1>
          <p className="mt-4 max-w-[740px] text-lg leading-relaxed text-ed-ink-2 max-md:text-base">
            Directory of elected executive, legislative, and congressional
            officials serving {cityProfile.name}, alongside core City Hall
            departments and their public service mandates.
          </p>
        </Container>
      </section>

      <Section>
        <SectionHeader
          index="01"
          label="Executive & Congressional"
          title="Chief Executive & District Leadership"
          description="Elected during the May 2025 Philippine National and Local Elections for the 2025–2028 term."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[...executive, ...congressional].map(person => (
            <article
              key={person.name}
              className="flex flex-col justify-between border border-ed-rule bg-ed-paper p-6"
            >
              <div>
                <span className="eyebrow text-ed-navy">{person.title}</span>
                <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-ed-ink">
                  {person.name}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ed-ink-2">
                  {person.roleDetail}
                </p>
              </div>
              <div className="mt-6 border-t border-ed-rule pt-4 text-xs text-ed-ink-3">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
                  <span>{person.office}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="tint">
        <SectionHeader
          index="02"
          label={cityProfile.spNumber}
          title="Sangguniang Panlungsod (City Council)"
          description="Presided over by City Vice Mayor Hon. Reynante B. Desiata. Official legislative records are published at sp.butuan.gov.ph."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {councilors.map(member => (
            <div
              key={member.name}
              className="border border-ed-rule bg-ed-paper p-5"
            >
              <span className="eyebrow text-ed-ink-4">{member.title}</span>
              <h3 className="mt-2 font-display text-lg font-bold text-ed-ink">
                {member.name}
              </h3>
              <p className="mt-1 text-sm text-ed-ink-2">{member.roleDetail}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-10 font-display text-xl font-bold text-ed-ink">
          Ex-Officio Members
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {exOfficio.map(member => (
            <div
              key={member.name}
              className="flex items-start gap-4 border border-ed-rule bg-ed-paper p-5"
            >
              <Users className="mt-1 h-5 w-5 shrink-0 text-ed-navy" />
              <div>
                <span className="eyebrow text-ed-navy">{member.title}</span>
                <h4 className="mt-1 font-display text-lg font-bold text-ed-ink">
                  {member.name}
                </h4>
                <p className="mt-1 text-sm text-ed-ink-2">
                  {member.roleDetail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <a
            href={cityProfile.spWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-ed-navy bg-ed-paper px-5 py-3 text-sm font-semibold text-ed-navy no-underline transition-colors hover:bg-ed-navy hover:text-white"
          >
            Visit Official Sangguniang Panlungsod Portal (sp.butuan.gov.ph)
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </Section>

      <Section>
        <SectionHeader
          index="03"
          label="2026 Citizen’s Charter Directory"
          title="All 30 City Offices, Satellite Units & Contacts"
          description="Official office locations, @butuan.gov.ph emails, contact numbers, and satellite health centers from the 2026 Citizen’s Charter."
        />

        <div className="mb-6 max-w-md">
          <label htmlFor="dept-search" className="sr-only">
            Filter city departments
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ed-ink-4" />
            <input
              id="dept-search"
              type="search"
              value={deptQuery}
              onChange={e => setDeptQuery(e.target.value)}
              placeholder="Search office, acronym, floor, or email…"
              className="w-full border border-ed-rule-strong bg-ed-paper py-2.5 pr-4 pl-10 text-sm text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredDepartments.map(dept => (
            <article
              key={dept.slug}
              className="flex flex-col justify-between border border-ed-rule bg-ed-paper p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="eyebrow text-ed-navy">{dept.acronym}</span>
                  <Building2 className="h-4 w-4 text-ed-ink-4" />
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-ed-ink">
                  {dept.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-ed-ink-4">
                  {dept.topic}
                </p>
              </div>
              <div className="mt-4 space-y-2 border-t border-ed-rule pt-3 text-xs text-ed-ink-3">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-ink-4" />
                  <span>{dept.address}</span>
                </div>
                {dept.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-ed-navy" />
                    <a
                      href={`mailto:${dept.email}`}
                      className="font-mono text-ed-navy underline"
                    >
                      {dept.email}
                    </a>
                  </div>
                )}
                {dept.phone && (
                  <div className="flex items-start gap-2">
                    <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
                    <span className="font-mono font-medium text-ed-ink">
                      {dept.phone}
                    </span>
                  </div>
                )}
                {dept.slug !== 'ocm' && (
                  <Link
                    to={`/charter?dept=${dept.slug}`}
                    className="mt-2 inline-flex items-center gap-1 pt-1 font-semibold text-ed-navy no-underline hover:underline"
                  >
                    View Charter Services
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
