import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router';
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
import { handleRowClick, handleRowKeyDown } from '../lib/tableRow';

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
    <tr
      role={extraCount > 0 ? 'button' : undefined}
      tabIndex={extraCount > 0 ? 0 : undefined}
      onClick={
        extraCount > 0
          ? e => handleRowClick(e, () => setExpanded(prev => !prev))
          : undefined
      }
      onKeyDown={
        extraCount > 0
          ? e => handleRowKeyDown(e, () => setExpanded(prev => !prev))
          : undefined
      }
      className={`border-b border-ed-rule transition-colors hover:bg-ed-paper-2/80${
        extraCount > 0 ? ' cursor-pointer' : ''
      }`}
    >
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
            <p className="font-display text-sm font-bold leading-snug text-ed-ink">
              {person.name}
            </p>
            <p className="mt-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-ed-navy">
              {person.title}
            </p>
          </div>
        </div>
      </td>

      <td
        data-stack-label="Chaired Committees"
        className="px-4 py-3.5 align-top text-xs text-ed-ink"
      >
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

      <td
        data-stack-label="Office"
        className="px-4 py-3.5 align-top text-xs text-ed-ink-3"
      >
        <span className="inline-flex items-start gap-1.5">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
          <span>{person.office}</span>
        </span>
      </td>
    </tr>
  );
}

export default function Officials() {
  const navigate = useNavigate();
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

      <section className="relative overflow-hidden border-b border-ed-rule bg-ed-paper-2 py-5 md:py-7">
        <Container className="relative">
          {/* Evenly centered faded City of Butuan seal watermark aligned with container */}
          <img
            src={`${import.meta.env.BASE_URL}images/logos/butuan-city-seal-lg.png`}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-[6%] hidden h-[180px] w-[180px] -translate-y-1/2 select-none object-contain opacity-[0.14] mix-blend-multiply md:block lg:right-[11%] lg:h-[210px] lg:w-[210px] xl:right-[13%]"
          />
          <div className="relative z-10">
            <Breadcrumbs
              className="mb-3"
              items={[
                { label: 'Home', href: '/' },
                { label: 'Officials & Departments', href: '/officials' },
              ]}
            />
            <div className="max-w-[700px]">
              <p className="eyebrow text-[11px] text-ed-navy">
                {cityProfile.term} Term · {cityProfile.spNumber}
              </p>
              <h1 className="mt-1.5 font-display text-[clamp(24px,3.2vw,34px)] font-bold leading-[1.08] tracking-[-0.02em] text-ed-ink">
                City Officials &amp; Departments
              </h1>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <a
                  href="#executive"
                  className="border border-ed-rule-strong bg-ed-paper px-2.5 py-1 font-mono text-[11px] font-medium text-ed-ink no-underline transition-colors hover:border-ed-navy hover:text-ed-navy"
                >
                  01 Executive ({topLeaders.length})
                </a>
                <a
                  href="#council"
                  className="border border-ed-rule-strong bg-ed-paper px-2.5 py-1 font-mono text-[11px] font-medium text-ed-ink no-underline transition-colors hover:border-ed-navy hover:text-ed-navy"
                >
                  02 City Council ({councilors.length + exOfficio.length})
                </a>
                <a
                  href="#committees"
                  className="border border-ed-rule-strong bg-ed-paper px-2.5 py-1 font-mono text-[11px] font-medium text-ed-ink no-underline transition-colors hover:border-ed-navy hover:text-ed-navy"
                >
                  03 Committees ({standingCommittees.length})
                </a>
                <a
                  href="#departments"
                  className="border border-ed-rule-strong bg-ed-paper px-2.5 py-1 font-mono text-[11px] font-medium text-ed-ink no-underline transition-colors hover:border-ed-navy hover:text-ed-navy"
                >
                  04 City Offices ({charterOfficeList.length})
                </a>
              </div>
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
        />
        <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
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
                  <td
                    data-label="Branch"
                    className="px-4 py-4 align-top font-mono text-xs text-ed-ink-2"
                  >
                    <span className="inline-block border border-ed-rule bg-ed-paper-2 px-2 py-0.5 text-[11px] font-semibold text-ed-navy">
                      {person.branch}
                    </span>
                    <div className="mt-1.5 text-[11px] text-ed-ink-4">
                      {cityProfile.term} Term
                    </div>
                  </td>
                  <td
                    data-stack-label="Office"
                    className="px-4 py-4 align-top text-xs text-ed-ink-3"
                  >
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

        <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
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

        <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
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
                  role="button"
                  tabIndex={0}
                  onClick={e =>
                    handleRowClick(e, () => setCommitteeQuery(comm.chairman))
                  }
                  onKeyDown={e =>
                    handleRowKeyDown(e, () => setCommitteeQuery(comm.chairman))
                  }
                  title={`Filter committees chaired or joined by ${comm.chairman}`}
                  className="cursor-pointer border-b border-ed-rule transition-colors hover:bg-ed-paper-2/80"
                >
                  <td
                    data-cell="hide-mobile"
                    className="px-4 py-3 align-top font-mono text-xs text-ed-ink-4"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </td>
                  <td className="px-4 py-3 align-top font-display text-sm font-bold leading-snug text-ed-ink">
                    {comm.title}
                  </td>
                  <td
                    data-label="Chairman"
                    className="px-4 py-3 align-top text-xs font-semibold text-ed-navy"
                  >
                    {comm.chairman}
                  </td>
                  <td
                    data-label="Vice Chair"
                    className="px-4 py-3 align-top text-xs text-ed-ink-2"
                  >
                    {comm.viceChairman}
                  </td>
                  <td
                    data-stack-label="Members"
                    className="px-4 py-3 align-top text-xs leading-relaxed text-ed-ink-3"
                  >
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
          label="2026 Citizen’s Charter"
          title="All 30 City Offices & Contacts"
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

        <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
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
              {filteredDepartments.map(dept => {
                const href = dept.slug !== 'ocm' ? `/offices/${dept.slug}` : null;
                return (
                <tr
                  key={dept.slug}
                  role={href ? 'link' : undefined}
                  tabIndex={href ? 0 : undefined}
                  onClick={
                    href ? e => handleRowClick(e, () => navigate(href)) : undefined
                  }
                  onKeyDown={
                    href
                      ? e => handleRowKeyDown(e, () => navigate(href))
                      : undefined
                  }
                  className={`border-b border-ed-rule transition-colors hover:bg-ed-paper-2/80${
                    href ? ' cursor-pointer' : ''
                  }`}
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
                  <td
                    data-stack-label="Location"
                    className="px-4 py-3 align-top text-xs leading-relaxed text-ed-ink-2"
                  >
                    {dept.address}
                  </td>
                  <td
                    data-stack-label="Contact"
                    className="px-4 py-3 align-top text-xs"
                  >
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
                  <td
                    data-cell="action"
                    className="px-4 py-3 align-top text-right"
                  >
                    {href ? (
                      <Link
                        to={href}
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
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
