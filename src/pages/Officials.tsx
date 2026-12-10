import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowRight,
  Building2,
  ChevronDown,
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
import { cityProfile } from '../data/butuan';
import { charterOfficeList } from '../data/charterOffices';
import {
  officialProfiles,
  standingCommittees,
  type OfficialProfile,
} from '../data/officialsData';

function OfficialCard({
  person,
  featured = false,
}: {
  person: OfficialProfile;
  featured?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasCommittees =
    person.chairs.length > 0 ||
    person.viceChairs.length > 0 ||
    person.memberships.length > 0;

  return (
    <article className="flex flex-col justify-between border border-ed-rule bg-ed-paper">
      <div>
        <div
          className={`overflow-hidden border-b border-ed-rule bg-ed-paper-2 ${
            featured ? 'aspect-[4/3]' : 'aspect-[4/3]'
          }`}
        >
          <img
            src={`${import.meta.env.BASE_URL}${person.image}`}
            alt={`${person.name} — ${person.title}`}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        </div>

        <div className="p-5">
          <span className="eyebrow text-[10px] text-ed-navy">
            {person.title}
          </span>
          <h3
            className={`mt-1.5 font-display font-bold leading-snug text-ed-ink ${
              featured ? 'text-2xl' : 'text-lg'
            }`}
          >
            {person.name}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ed-ink-2">
            {person.roleDetail}
          </p>

          {person.chairs.length > 0 && (
            <div className="mt-4 border-t border-ed-rule pt-3">
              <p className="eyebrow text-[10px] text-ed-ink-4">Chairperson</p>
              <ul className="mt-1.5 space-y-1 text-xs font-medium text-ed-ink">
                {person.chairs.map(c => (
                  <li key={c} className="leading-snug">
                    • {c.replace(/^Committee on /i, '')}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasCommittees &&
            (person.viceChairs.length > 0 || person.memberships.length > 0) && (
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => setExpanded(prev => !prev)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-ed-navy hover:underline"
                >
                  {expanded
                    ? 'Hide committee roles'
                    : `View all ${
                        person.chairs.length +
                        person.viceChairs.length +
                        person.memberships.length
                      } committees`}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {expanded && (
                  <div className="mt-3 space-y-3 border-t border-ed-rule pt-3 text-xs text-ed-ink-2">
                    {person.viceChairs.length > 0 && (
                      <div>
                        <p className="eyebrow text-[10px] text-ed-ink-4">
                          Vice Chairperson
                        </p>
                        <ul className="mt-1 space-y-1">
                          {person.viceChairs.map(c => (
                            <li key={c}>
                              • {c.replace(/^Committee on /i, '')}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {person.memberships.length > 0 && (
                      <div>
                        <p className="eyebrow text-[10px] text-ed-ink-4">
                          Committee Member
                        </p>
                        <ul className="mt-1 space-y-1">
                          {person.memberships.map(c => (
                            <li key={c}>
                              • {c.replace(/^Committee on /i, '')}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
        </div>
      </div>

      <div className="border-t border-ed-rule bg-ed-paper-2/60 px-5 py-3 text-xs text-ed-ink-3">
        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
          <span>{person.office}</span>
        </div>
      </div>
    </article>
  );
}

export default function Officials() {
  const [deptQuery, setDeptQuery] = useState('');
  const [committeeQuery, setCommitteeQuery] = useState('');

  const executive = officialProfiles.filter(o => o.branch === 'Executive');
  const congressional = officialProfiles.filter(
    o => o.branch === 'Congressional'
  );
  const councilors = officialProfiles.filter(o => o.branch === 'Legislative');
  const exOfficio = officialProfiles.filter(o => o.branch === 'Ex-Officio');

  const filteredCommittees = useMemo(() => {
    const q = committeeQuery.trim().toLowerCase();
    if (!q) return standingCommittees;
    return standingCommittees.filter(
      c =>
        c.title.toLowerCase().includes(q) ||
        c.chairman.toLowerCase().includes(q) ||
        c.viceChairman.toLowerCase().includes(q) ||
        c.members.some(m => m.toLowerCase().includes(q))
    );
  }, [committeeQuery]);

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
        title="City Officials, Standing Committees & Departments"
        description={`Official portraits and directory of elected officials (2025–2028 term), 17th Sangguniang Panlungsod councilors, 27 standing committees, and all 30 City Hall offices of ${cityProfile.name}.`}
      />

      <section className="relative overflow-hidden border-b border-ed-rule bg-ed-paper-2 py-10 md:py-14">
        <Container className="relative">
          {/* Evenly centered faded City of Butuan seal watermark aligned with container */}
          <img
            src={`${import.meta.env.BASE_URL}images/logos/butuan-city-seal-lg.png`}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-[6%] hidden h-[330px] w-[330px] -translate-y-1/2 select-none object-contain opacity-[0.14] mix-blend-multiply md:block lg:right-[11%] lg:h-[390px] lg:w-[390px] xl:right-[13%]"
          />
          <div className="relative z-10">
            <Breadcrumbs
              className="mb-6"
              items={[
                { label: 'Home', href: '/' },
                { label: 'Officials & Departments', href: '/officials' },
              ]}
            />
            <div className="max-w-[740px]">
              <p className="eyebrow text-ed-navy">
                {cityProfile.term} Term · {cityProfile.spNumber}
              </p>
              <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-ink">
                City Officials &amp; Departments
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-ed-ink-2 max-md:text-base">
                Complete roster of Butuan City’s elected executive, legislative,
                and congressional officials, all 27 Sangguniang Panlungsod
                standing committees, and 30 City Hall offices.
              </p>
              <p className="mt-3 font-mono text-xs text-ed-ink-4">
                Official portraits, city seal, and committee assignments sourced
                from{' '}
                <a
                  href="https://www.butuan.gov.ph/city-officials/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ed-navy underline"
                >
                  butuan.gov.ph/city-officials
                </a>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 01: Executive & Congressional */}
      <Section>
        <SectionHeader
          index="01"
          label="Executive & Congressional"
          title="Chief Executive & District Leadership"
          description="Elected for the 2025–2028 term serving Butuan City and the 1st District of Agusan del Norte."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[...executive, ...congressional].map(person => (
            <OfficialCard key={person.name} person={person} featured />
          ))}
        </div>
      </Section>

      {/* 02: 17th Sangguniang Panlungsod */}
      <Section tone="tint">
        <SectionHeader
          index="02"
          label={cityProfile.spNumber}
          title="Sangguniang Panlungsod (City Council)"
          description="All 12 elected City Councilors and 2 Ex-Officio members presided over by City Vice Mayor Hon. Reynante B. Desiata."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {councilors.map(member => (
            <OfficialCard key={member.name} person={member} />
          ))}
        </div>

        <h3 className="mt-12 flex items-center gap-2 font-display text-2xl font-bold text-ed-ink">
          <Users className="h-5 w-5 text-ed-navy" />
          Ex-Officio SP Members
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {exOfficio.map(member => (
            <OfficialCard key={member.name} person={member} />
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={cityProfile.spWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-ed-navy bg-ed-paper px-5 py-3 text-sm font-semibold text-ed-navy no-underline transition-colors hover:bg-ed-navy hover:text-white"
          >
            Official Sangguniang Panlungsod Portal (sp.butuan.gov.ph)
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href="https://www.butuan.gov.ph/city-officials/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-ed-rule-strong bg-ed-paper px-5 py-3 text-sm font-semibold text-ed-ink no-underline transition-colors hover:border-ed-navy hover:text-ed-navy"
          >
            View Source on butuan.gov.ph
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </Section>

      {/* 03: Standing Committees */}
      <Section>
        <SectionHeader
          index="03"
          label="Legislative Oversight"
          title={`All ${standingCommittees.length} Standing Committees`}
          description="Find which City Council committee handles appropriations, health, traffic, housing, environment, or local ordinances."
        />

        <div className="mb-6 max-w-md">
          <label htmlFor="committee-search" className="sr-only">
            Search standing committees
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ed-ink-4" />
            <input
              id="committee-search"
              type="search"
              value={committeeQuery}
              onChange={e => setCommitteeQuery(e.target.value)}
              placeholder="Search committee or councilor name…"
              className="w-full border border-ed-rule-strong bg-ed-paper py-2.5 pr-4 pl-10 text-sm text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredCommittees.map(comm => (
            <article
              key={comm.title}
              className="border border-ed-rule bg-ed-paper p-5"
            >
              <h3 className="font-display text-base font-bold leading-snug text-ed-ink">
                {comm.title}
              </h3>
              <dl className="mt-3 space-y-1.5 border-t border-ed-rule pt-3 text-xs">
                <div>
                  <dt className="inline font-mono text-[10px] uppercase text-ed-navy">
                    Chairman:{' '}
                  </dt>
                  <dd className="inline font-semibold text-ed-ink">
                    {comm.chairman}
                  </dd>
                </div>
                <div>
                  <dt className="inline font-mono text-[10px] uppercase text-ed-ink-4">
                    Vice Chairman:{' '}
                  </dt>
                  <dd className="inline text-ed-ink-2">{comm.viceChairman}</dd>
                </div>
                {comm.members.length > 0 && (
                  <div className="pt-1 text-ed-ink-3">
                    <span className="font-mono text-[10px] uppercase text-ed-ink-4">
                      Members:{' '}
                    </span>
                    {comm.members.join(', ')}
                  </div>
                )}
              </dl>
            </article>
          ))}
        </div>
      </Section>

      {/* 04: All 30 City Offices */}
      <Section tone="tint">
        <SectionHeader
          index="04"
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
                    to={`/offices/${dept.slug}`}
                    className="mt-2 inline-flex items-center gap-1 pt-1 font-semibold text-ed-navy no-underline hover:underline"
                  >
                    View Office &amp; Services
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
