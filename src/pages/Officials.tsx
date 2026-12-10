import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Search,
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

function OfficialRow({
  person,
  featured = false,
}: {
  person: OfficialProfile;
  featured?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const extraCount = person.viceChairs.length + person.memberships.length;

  return (
    <tr className="border-b border-ed-rule transition-colors hover:bg-ed-paper-2/60">
      <td className="px-4 py-3.5 align-top">
        <div className="flex items-start gap-3.5">
          <img
            src={`${import.meta.env.BASE_URL}${person.image}`}
            alt={`${person.name} — ${person.title}`}
            loading="lazy"
            className={`${
              featured ? 'h-16 w-16' : 'h-14 w-14'
            } shrink-0 border border-ed-rule bg-ed-paper-2 object-cover object-top`}
          />
          <div className="min-w-0">
            <p className="font-display text-base font-bold leading-snug text-ed-ink">
              {person.name}
            </p>
            <p className="mt-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-ed-navy">
              {person.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ed-ink-2">
              {person.roleDetail}
            </p>
          </div>
        </div>
      </td>

      <td className="px-4 py-3.5 align-top text-xs text-ed-ink">
        {person.chairs.length > 0 ? (
          <ul className="space-y-1 font-medium">
            {person.chairs.map(c => (
              <li key={c} className="leading-snug">
                • {c.replace(/^Committee on /i, '')}
              </li>
            ))}
          </ul>
        ) : (
          <span className="text-ed-ink-4">—</span>
        )}
        {extraCount > 0 && (
          <div className="mt-2">
            <button
              type="button"
              onClick={() => setExpanded(prev => !prev)}
              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-ed-navy hover:underline"
            >
              {expanded
                ? 'Hide other committees'
                : `+ ${extraCount} vice chair / member roles`}
              <ChevronDown
                className={`h-3 w-3 transition-transform ${
                  expanded ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expanded && (
              <div className="mt-2 space-y-2 border-l-2 border-ed-navy/30 pl-3 text-[11px] text-ed-ink-2">
                {person.viceChairs.length > 0 && (
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase text-ed-ink-4">
                      Vice Chairperson
                    </p>
                    <p className="mt-0.5 leading-relaxed">
                      {person.viceChairs
                        .map(c => c.replace(/^Committee on /i, ''))
                        .join(' · ')}
                    </p>
                  </div>
                )}
                {person.memberships.length > 0 && (
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase text-ed-ink-4">
                      Member
                    </p>
                    <p className="mt-0.5 leading-relaxed">
                      {person.memberships
                        .map(c => c.replace(/^Committee on /i, ''))
                        .join(' · ')}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </td>

      <td className="px-4 py-3.5 align-top text-xs text-ed-ink-3">
        <span className="inline-flex items-start gap-1.5">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
          <span>{person.office}</span>
        </span>
      </td>
    </tr>
  );
}

export default function Officials() {
  const [councilFilter, setCouncilFilter] = useState<'all' | 'elected' | 'exofficio'>('all');
  const [deptQuery, setDeptQuery] = useState('');
  const [committeeQuery, setCommitteeQuery] = useState('');

  const topLeaders = useMemo(
    () =>
      officialProfiles.filter(
        o => o.branch === 'Executive' || o.branch === 'Congressional'
      ),
    []
  );
  const councilors = useMemo(
    () => officialProfiles.filter(o => o.branch === 'Legislative'),
    []
  );
  const exOfficio = useMemo(
    () => officialProfiles.filter(o => o.branch === 'Ex-Officio'),
    []
  );

  const visibleCouncil = useMemo(() => {
    if (councilFilter === 'elected') return councilors;
    if (councilFilter === 'exofficio') return exOfficio;
    return [...councilors, ...exOfficio];
  }, [councilFilter, councilors, exOfficio]);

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
                Complete tabular roster of Butuan City’s elected executive,
                legislative, and congressional officials, all 27 Sangguniang
                Panlungsod standing committees, and 30 City Hall offices.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href="#executive"
                  className="border border-ed-rule-strong bg-ed-paper px-3 py-1.5 font-mono text-xs font-medium text-ed-ink no-underline transition-colors hover:border-ed-navy hover:text-ed-navy"
                >
                  01 Executive &amp; District ({topLeaders.length})
                </a>
                <a
                  href="#council"
                  className="border border-ed-rule-strong bg-ed-paper px-3 py-1.5 font-mono text-xs font-medium text-ed-ink no-underline transition-colors hover:border-ed-navy hover:text-ed-navy"
                >
                  02 City Council ({councilors.length + exOfficio.length})
                </a>
                <a
                  href="#committees"
                  className="border border-ed-rule-strong bg-ed-paper px-3 py-1.5 font-mono text-xs font-medium text-ed-ink no-underline transition-colors hover:border-ed-navy hover:text-ed-navy"
                >
                  03 Standing Committees ({standingCommittees.length})
                </a>
                <a
                  href="#departments"
                  className="border border-ed-rule-strong bg-ed-paper px-3 py-1.5 font-mono text-xs font-medium text-ed-ink no-underline transition-colors hover:border-ed-navy hover:text-ed-navy"
                >
                  04 City Offices ({charterOfficeList.length})
                </a>
              </div>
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
      <Section id="executive">
        <SectionHeader
          index="01"
          label="Executive & Congressional"
          title="Chief Executive & District Leadership"
          description="Elected for the 2025–2028 term serving Butuan City and the 1st District of Agusan del Norte."
        />
        <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Official &amp; Role
                </th>
                <th className="w-56 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Branch / Term
                </th>
                <th className="w-72 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Office Location
                </th>
              </tr>
            </thead>
            <tbody>
              {topLeaders.map(person => (
                <tr
                  key={person.name}
                  className="border-b border-ed-rule transition-colors hover:bg-ed-paper-2/60"
                >
                  <td className="px-4 py-4 align-top">
                    <div className="flex items-start gap-4">
                      <img
                        src={`${import.meta.env.BASE_URL}${person.image}`}
                        alt={`${person.name} — ${person.title}`}
                        className="h-16 w-16 shrink-0 border border-ed-rule bg-ed-paper-2 object-cover object-top"
                      />
                      <div>
                        <p className="font-display text-lg font-bold leading-snug text-ed-ink">
                          {person.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-ed-navy">
                          {person.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ed-ink-2">
                          {person.roleDetail}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 align-top font-mono text-xs text-ed-ink-2">
                    <span className="inline-block border border-ed-rule bg-ed-paper-2 px-2 py-0.5 text-[11px] font-semibold text-ed-navy">
                      {person.branch}
                    </span>
                    <div className="mt-1.5 text-[11px] text-ed-ink-4">
                      {cityProfile.term} Term
                    </div>
                  </td>
                  <td className="px-4 py-4 align-top text-xs text-ed-ink-3">
                    <span className="inline-flex items-start gap-1.5">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
                      <span>{person.office}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* 02: 17th Sangguniang Panlungsod */}
      <Section id="council" tone="tint">
        <SectionHeader
          index="02"
          label={cityProfile.spNumber}
          title="Sangguniang Panlungsod (City Council)"
          description="All 12 elected City Councilors and 2 Ex-Officio members presided over by City Vice Mayor Hon. Reynante B. Desiata."
        />

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['all', `All Members (${councilors.length + exOfficio.length})`],
                ['elected', `Elected Councilors (${councilors.length})`],
                ['exofficio', `Ex-Officio (${exOfficio.length})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCouncilFilter(key)}
                className={`border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  councilFilter === key
                    ? 'border-ed-navy bg-ed-navy text-white'
                    : 'border-ed-rule-strong bg-ed-paper text-ed-ink hover:border-ed-navy'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href={cityProfile.spWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-ed-navy bg-ed-paper px-3.5 py-1.5 text-xs font-semibold text-ed-navy no-underline transition-colors hover:bg-ed-navy hover:text-white"
            >
              sp.butuan.gov.ph
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://www.butuan.gov.ph/city-officials/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-ed-rule-strong bg-ed-paper px-3.5 py-1.5 text-xs font-semibold text-ed-ink no-underline transition-colors hover:border-ed-navy hover:text-ed-navy"
            >
              Official Source
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Councilor &amp; Designation
                </th>
                <th className="w-[36%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Chaired Committees &amp; Memberships
                </th>
                <th className="w-60 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Office
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleCouncil.map(member => (
                <OfficialRow key={member.name} person={member} />
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* 03: Standing Committees */}
      <Section id="committees">
        <SectionHeader
          index="03"
          label="Legislative Oversight"
          title={`All ${standingCommittees.length} Standing Committees`}
          description="Find which City Council committee handles appropriations, health, traffic, housing, environment, or local ordinances."
        />

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="relative w-full max-w-md">
            <label htmlFor="committee-search" className="sr-only">
              Search standing committees
            </label>
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ed-ink-4" />
            <input
              id="committee-search"
              type="search"
              value={committeeQuery}
              onChange={e => setCommitteeQuery(e.target.value)}
              placeholder="Search committee or councilor name…"
              className="w-full border border-ed-rule-strong bg-ed-paper py-2 pr-4 pl-10 text-sm text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:outline-none"
            />
          </div>
          <p className="font-mono text-xs text-ed-ink-4">
            Showing {filteredCommittees.length} of {standingCommittees.length}{' '}
            committees
          </p>
        </div>

        <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                <th className="w-12 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  #
                </th>
                <th className="w-[30%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Standing Committee
                </th>
                <th className="w-[20%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Chairman
                </th>
                <th className="w-[20%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Vice Chairman
                </th>
                <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Members
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredCommittees.map((comm, idx) => (
                <tr
                  key={comm.title}
                  className="border-b border-ed-rule transition-colors hover:bg-ed-paper-2/60"
                >
                  <td className="px-4 py-3 align-top font-mono text-xs text-ed-ink-4">
                    {String(idx + 1).padStart(2, '0')}
                  </td>
                  <td className="px-4 py-3 align-top font-display text-sm font-bold leading-snug text-ed-ink">
                    {comm.title}
                  </td>
                  <td className="px-4 py-3 align-top text-xs font-semibold text-ed-navy">
                    {comm.chairman}
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-ed-ink-2">
                    {comm.viceChairman}
                  </td>
                  <td className="px-4 py-3 align-top text-xs leading-relaxed text-ed-ink-3">
                    {comm.members.length > 0 ? comm.members.join(', ') : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* 04: All 30 City Offices */}
      <Section id="departments" tone="tint">
        <SectionHeader
          index="04"
          label="2026 Citizen’s Charter Directory"
          title="All 30 City Offices, Satellite Units & Contacts"
          description="Official office locations, @butuan.gov.ph emails, contact numbers, and direct links to each office’s Citizen’s Charter services."
        />

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="relative w-full max-w-md">
            <label htmlFor="dept-search" className="sr-only">
              Filter city departments
            </label>
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ed-ink-4" />
            <input
              id="dept-search"
              type="search"
              value={deptQuery}
              onChange={e => setDeptQuery(e.target.value)}
              placeholder="Search office, acronym, floor, or email…"
              className="w-full border border-ed-rule-strong bg-ed-paper py-2 pr-4 pl-10 text-sm text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:outline-none"
            />
          </div>
          <p className="font-mono text-xs text-ed-ink-4">
            Showing {filteredDepartments.length} of {charterOfficeList.length}{' '}
            offices
          </p>
        </div>

        <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                <th className="w-24 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Code
                </th>
                <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  City Office &amp; Sector
                </th>
                <th className="w-[28%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Location
                </th>
                <th className="w-[24%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Email &amp; Phone
                </th>
                <th className="w-28 px-4 py-3 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Services
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredDepartments.map(dept => (
                <tr
                  key={dept.slug}
                  className="border-b border-ed-rule transition-colors hover:bg-ed-paper-2/60"
                >
                  <td className="px-4 py-3 align-top">
                    <span className="inline-block border border-ed-rule bg-ed-paper-2 px-2 py-0.5 font-mono text-xs font-bold text-ed-navy">
                      {dept.acronym}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <p className="font-display text-sm font-bold text-ed-ink">
                      {dept.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-ed-ink-4">
                      {dept.topic}
                    </p>
                  </td>
                  <td className="px-4 py-3 align-top text-xs leading-relaxed text-ed-ink-2">
                    {dept.address}
                  </td>
                  <td className="px-4 py-3 align-top text-xs">
                    {dept.email && (
                      <div className="flex items-center gap-1.5">
                        <Mail className="h-3.5 w-3.5 shrink-0 text-ed-navy" />
                        <a
                          href={`mailto:${dept.email}`}
                          className="font-mono text-[11px] text-ed-navy underline break-all"
                        >
                          {dept.email}
                        </a>
                      </div>
                    )}
                    {dept.phone && (
                      <div className="mt-1 flex items-start gap-1.5">
                        <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
                        <span className="font-mono text-[11px] font-medium text-ed-ink">
                          {dept.phone}
                        </span>
                      </div>
                    )}
                    {!dept.email && !dept.phone && (
                      <span className="text-ed-ink-4">Walk-in desk</span>
                    )}
                  </td>
                  <td className="px-4 py-3 align-top text-right">
                    {dept.slug !== 'ocm' ? (
                      <Link
                        to={`/offices/${dept.slug}`}
                        className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-xs font-semibold text-ed-navy no-underline hover:underline"
                      >
                        Open
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <span className="font-mono text-[11px] text-ed-ink-4">
                        Executive
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
