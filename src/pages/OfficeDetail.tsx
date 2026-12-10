import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquareWarning,
  Phone,
  Search,
} from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import type { CharterDepartmentBundle } from '../types/charter';
import { charterOffices, feedbackMechanism } from '../data/charterOffices';
import { handleRowClick, handleRowKeyDown } from '../lib/tableRow';

const isFreeFee = (fee: string) => /^none\b|free/i.test(fee.trim());

export default function OfficeDetail() {
  const navigate = useNavigate();
  const { officeSlug } = useParams();
  const [bundle, setBundle] = useState<CharterDepartmentBundle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [scope, setScope] = useState<'all' | 'external' | 'internal'>('all');
  const [query, setQuery] = useState('');

  const office = officeSlug ? charterOffices[officeSlug] : undefined;

  useEffect(() => {
    if (!officeSlug) return;
    setLoading(true);
    setError(null);
    setQuery('');
    setScope('all');

    fetch(`${import.meta.env.BASE_URL}data/charter/${officeSlug}.json`)
      .then(res => {
        if (!res.ok) throw new Error('Office services data not found.');
        return res.json();
      })
      .then((json: CharterDepartmentBundle) => {
        setBundle(json);
        const hasExt = json.services.some(s => s.scope === 'external');
        const hasInt = json.services.some(s => s.scope === 'internal');
        if (hasExt && hasInt) setScope('external');
      })
      .catch(err =>
        setError(
          err instanceof Error ? err.message : 'Failed to load office services.'
        )
      )
      .finally(() => setLoading(false));
  }, [officeSlug]);

  const externalCount = useMemo(
    () => bundle?.services.filter(s => s.scope === 'external').length ?? 0,
    [bundle]
  );
  const internalCount = useMemo(
    () => bundle?.services.filter(s => s.scope === 'internal').length ?? 0,
    [bundle]
  );

  const filteredServices = useMemo(() => {
    if (!bundle) return [];
    const q = query.trim().toLowerCase();
    return bundle.services.filter(s => {
      if (scope !== 'all' && s.scope !== scope) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        (s.division && s.division.toLowerCase().includes(q)) ||
        s.classification.toLowerCase().includes(q)
      );
    });
  }, [bundle, scope, query]);

  if (!office && !loading) {
    return (
      <Container className="py-16">
        <div className="border border-ed-rule bg-ed-paper-2 p-8">
          <h1 className="font-display text-2xl font-bold text-ed-ink">
            Office Not Found
          </h1>
          <Link
            to="/offices"
            className="mt-4 inline-flex items-center gap-2 border border-ed-navy bg-ed-navy px-4 py-2 text-xs font-semibold text-white no-underline"
          >
            <ArrowLeft className="h-4 w-4" />
            All 29 City Offices
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <>
      <SEO
        title={`${office?.name ?? 'Office'} (${office?.acronym ?? ''}) — Services & Contact`}
        description={`Official office location, contact email, phone numbers, satellite offices, and all corresponding 2026 Citizen’s Charter services of ${office?.name ?? 'Butuan City Office'}.`}
      />

      <section className="border-b border-ed-rule bg-ed-paper-2 py-5 md:py-7">
        <Container>
          <Breadcrumbs
            className="mb-3"
            items={[
              { label: 'Home', href: '/' },
              { label: 'City Offices', href: '/offices' },
              {
                label: office?.acronym ?? officeSlug ?? '',
                href: `/offices/${officeSlug}`,
              },
            ]}
          />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-ed-navy px-2 py-0.5 font-mono text-[11px] font-bold uppercase text-white">
                  {office?.acronym}
                </span>
                {office?.topic && (
                  <span className="font-mono text-xs text-ed-ink-4">
                    {office.topic} · {bundle?.services.length ?? '…'} services
                  </span>
                )}
              </div>
              <h1 className="mt-2 font-display text-[clamp(22px,3vw,32px)] font-bold leading-[1.1] tracking-[-0.02em] text-ed-ink">
                {office?.name}
              </h1>
            </div>

            {office && (
              <div className="border-l-4 border-ed-navy bg-ed-paper px-3.5 py-2.5 text-xs text-ed-ink-2">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
                  <span>{office.address}</span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                  {office.email && (
                    <a
                      href={`mailto:${office.email}`}
                      className="inline-flex items-center gap-1 font-mono font-semibold text-ed-navy underline"
                    >
                      <Mail className="h-3 w-3 shrink-0" />
                      {office.email}
                    </a>
                  )}
                  {office.phone && (
                    <span className="inline-flex items-center gap-1 font-mono font-semibold text-ed-ink">
                      <Phone className="h-3 w-3 shrink-0 text-ed-navy" />
                      {office.phone}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Satellite Offices Table (if any) */}
      {office?.satellites && office.satellites.length > 0 && (
        <Section className="border-b border-ed-rule py-6 md:py-8">
          <span className="eyebrow text-ed-navy">
            Satellite Offices &amp; Health Centers
          </span>
          <div className="ed-table-wrap mt-3 overflow-x-auto border border-ed-rule bg-ed-paper">
            <table className="w-full min-w-[600px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-ed-rule bg-ed-paper-2 font-mono text-[10px] uppercase tracking-wider text-ed-ink-4">
                  <th className="px-4 py-2.5">Satellite / Health Center</th>
                  <th className="px-4 py-2.5">Address</th>
                  <th className="px-4 py-2.5">Contact / Email</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ed-rule">
                {office.satellites.map(sat => (
                  <tr key={sat.name}>
                    <td className="px-4 py-2.5 font-semibold text-ed-ink">
                      {sat.name}
                    </td>
                    <td data-stack-label="Address" className="px-4 py-2.5 text-ed-ink-2">{sat.address}</td>
                    <td data-label="Contact" className="px-4 py-2.5 font-mono text-ed-navy">
                      {sat.contact || sat.email || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}

      {/* Corresponding Services Table */}
      <Section className="py-8 md:py-10">
        <div className="mb-5 flex flex-col gap-3 border-b border-ed-rule pb-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-display text-xl font-bold text-ed-ink">
              Corresponding Services ({filteredServices.length})
            </h2>
            {externalCount > 0 && internalCount > 0 && (
              <div className="flex gap-1.5">
                {(
                  [
                    ['external', `Public (${externalCount})`],
                    ['internal', `Internal (${internalCount})`],
                    ['all', `All (${externalCount + internalCount})`],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setScope(val)}
                    className={`border px-2.5 py-1 text-xs font-semibold transition-colors ${
                      scope === val
                        ? 'border-ed-navy bg-ed-navy text-white'
                        : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ed-ink-4" />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Filter services in this office…"
              aria-label="Filter services in this office"
              className="w-full border border-ed-rule-strong bg-ed-paper py-1.5 pr-3 pl-9 text-sm text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:outline-none"
            />
          </div>
        </div>

        {loading && (
          <div className="border border-ed-rule bg-ed-paper-2 p-8 text-sm text-ed-ink-2">
            Loading office services…
          </div>
        )}

        {error && (
          <div className="border border-ed-red bg-ed-paper p-6 text-sm text-ed-red-ink">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ed-ink bg-ed-paper-2 font-mono text-[11px] uppercase tracking-wider text-ed-ink-3">
                  <th className="px-4 py-3 font-semibold">Service</th>
                  <th className="w-32 px-3 py-3 font-semibold">Type</th>
                  <th className="w-40 px-3 py-3 font-semibold">Fee</th>
                  <th className="w-44 px-3 py-3 font-semibold">Time</th>
                  <th className="w-16 px-3 py-3 text-center font-semibold">
                    Req.
                  </th>
                  <th className="w-28 px-4 py-3 text-right font-semibold">
                    Checklist
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ed-rule">
                {filteredServices.map(service => {
                  const free = isFreeFee(service.totalFee);
                  const reqCount = service.requirements.filter(
                    r => !r.isHeading
                  ).length;
                  return (
                    <tr
                      key={service.id}
                      role="link"
                      tabIndex={0}
                      onClick={e =>
                        handleRowClick(e, () =>
                          navigate(
                            `/charter/${service.departmentSlug}/${service.slug}`
                          )
                        )
                      }
                      onKeyDown={e =>
                        handleRowKeyDown(e, () =>
                          navigate(
                            `/charter/${service.departmentSlug}/${service.slug}`
                          )
                        )
                      }
                      className="cursor-pointer transition-colors hover:bg-ed-paper-2/80"
                    >
                      <td className="px-4 py-3 align-top">
                        <Link
                          to={`/charter/${service.departmentSlug}/${service.slug}`}
                          className="font-display text-[15px] font-bold leading-snug text-ed-ink no-underline hover:text-ed-navy hover:underline"
                        >
                          {service.title}
                        </Link>
                        {service.division && (
                          <span className="mt-0.5 block font-mono text-[10px] text-ed-ink-4">
                            {service.division}
                          </span>
                        )}
                      </td>
                      <td data-label="Type" className="px-3 py-3 align-top font-mono text-xs text-ed-ink-2">
                        {service.classification}
                        <span className="block text-[10px] text-ed-ink-4">
                          {service.scope === 'internal'
                            ? 'Internal'
                            : service.transactionType}
                        </span>
                      </td>
                      <td data-label="Fee" className="px-3 py-3 align-top text-xs">
                        {free ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-ed-sage">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                            None (Free)
                          </span>
                        ) : (
                          <span className="text-ed-ink-2">
                            {service.totalFee}
                          </span>
                        )}
                      </td>
                      <td data-label="Time" className="px-3 py-3 align-top font-mono text-xs text-ed-ink-2">
                        {service.totalProcessingTime}
                      </td>
                      <td data-label="Req." className="px-3 py-3 text-center align-top font-mono text-xs text-ed-ink-3">
                        {reqCount || '—'}
                      </td>
                      <td data-cell="action" className="px-4 py-3 text-right align-top">
                        <Link
                          to={`/charter/${service.departmentSlug}/${service.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-ed-navy no-underline hover:underline"
                        >
                          Open
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-8 border border-ed-rule bg-ed-paper-2 p-4 text-xs text-ed-ink-2">
          <div className="flex items-center gap-2 font-semibold text-ed-navy">
            <MessageSquareWarning className="h-4 w-4" />
            <span>Feedback &amp; Complaints (3-Day Reply SLA)</span>
          </div>
          <p className="mt-1">
            {feedbackMechanism.processingSla} Hotlines:{' '}
            <strong className="font-mono text-ed-ink">PCC 8888</strong> ·{' '}
            <strong className="font-mono text-ed-ink">
              ARTA complaints@arta.gov.ph (8478-5093)
            </strong>{' '}
            ·{' '}
            <strong className="font-mono text-ed-ink">CCB 0908-881-6565</strong>.
          </p>
        </div>
      </Section>
    </>
  );
}
