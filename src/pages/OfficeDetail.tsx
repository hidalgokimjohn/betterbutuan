import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  FileCheck2,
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

const isFreeFee = (fee: string) => /^none\b|free/i.test(fee.trim());

export default function OfficeDetail() {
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
          <p className="mt-2 text-sm text-ed-ink-2">
            We couldn’t find that City Hall office. Browse all 29 offices below.
          </p>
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

      {/* Office Header */}
      <section className="border-b border-ed-rule bg-ed-paper-2 py-10 md:py-14">
        <Container>
          <Breadcrumbs
            className="mb-5"
            items={[
              { label: 'Home', href: '/' },
              { label: 'City Offices', href: '/offices' },
              {
                label: office?.acronym ?? officeSlug ?? '',
                href: `/offices/${officeSlug}`,
              },
            ]}
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-ed-navy px-2.5 py-1 font-mono text-xs font-bold uppercase text-white">
                  {office?.acronym}
                </span>
                {office?.topic && (
                  <span className="border border-ed-rule-strong bg-ed-paper px-2.5 py-1 font-mono text-xs text-ed-ink-2">
                    {office.topic}
                  </span>
                )}
              </div>

              <h1 className="mt-3 font-display text-[clamp(28px,4.5vw,48px)] font-bold leading-[1.06] tracking-[-0.02em] text-ed-ink">
                {office?.name}
              </h1>

              <p className="mt-4 max-w-[700px] text-base leading-relaxed text-ed-ink-2">
                Browse all{' '}
                <strong>{bundle?.services.length ?? '…'} official services</strong>{' '}
                offered by this office under the City Government of Butuan
                Citizen’s Charter 2026—complete with document checklists, fees,
                and processing times.
              </p>

              <div className="mt-5 flex flex-wrap gap-3 text-xs font-mono text-ed-ink-3">
                <span className="border border-ed-rule bg-ed-paper px-3 py-1.5">
                  <strong className="text-ed-navy">{externalCount}</strong>{' '}
                  Public / External Services
                </span>
                {internalCount > 0 && (
                  <span className="border border-ed-rule bg-ed-paper px-3 py-1.5">
                    <strong className="text-ed-ink">{internalCount}</strong>{' '}
                    Internal CGB Services
                  </span>
                )}
              </div>
            </div>

            {/* Office Contact Helper Box */}
            {office && (
              <div className="border-t-4 border-r border-b border-l border-ed-rule border-t-ed-navy bg-ed-paper p-5">
                <span className="eyebrow flex items-center gap-1.5 text-[10px] text-ed-navy">
                  <Building2 className="h-3.5 w-3.5" />
                  Office Location &amp; Contact
                </span>
                <div className="mt-3 space-y-2.5 text-sm text-ed-ink-2">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ed-navy" />
                    <span>{office.address}</span>
                  </div>
                  {office.email && (
                    <div className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 shrink-0 text-ed-navy" />
                      <a
                        href={`mailto:${office.email}`}
                        className="break-all font-mono text-xs font-semibold text-ed-navy underline"
                      >
                        {office.email}
                      </a>
                    </div>
                  )}
                  {office.phone && (
                    <div className="flex items-start gap-2.5">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ed-navy" />
                      <span className="font-mono text-xs font-semibold text-ed-ink">
                        {office.phone}
                      </span>
                    </div>
                  )}
                  <p className="border-t border-ed-rule pt-2.5 text-xs text-ed-ink-4">
                    Office Hours: Monday – Friday, 8:00 AM – 5:00 PM
                  </p>
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Satellite Offices / Health Centers (when applicable) */}
      {office?.satellites && office.satellites.length > 0 && (
        <Section className="border-b border-ed-rule py-8 md:py-10">
          <span className="eyebrow text-ed-navy">
            Satellite Offices &amp; Health Centers
          </span>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {office.satellites.map(sat => (
              <div
                key={sat.name}
                className="border border-ed-rule bg-ed-paper-2 p-4 text-xs"
              >
                <p className="font-display text-sm font-bold text-ed-ink">
                  {sat.name}
                </p>
                <p className="mt-1 text-ed-ink-2">{sat.address}</p>
                {sat.contact && (
                  <p className="mt-1.5 font-mono font-semibold text-ed-navy">
                    {sat.contact}
                  </p>
                )}
                {sat.email && (
                  <a
                    href={`mailto:${sat.email}`}
                    className="mt-1 inline-block font-mono text-ed-navy underline"
                  >
                    {sat.email}
                  </a>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Corresponding Services List */}
      <Section>
        <div className="mb-6 flex flex-col gap-4 border-b border-ed-rule pb-5 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="eyebrow text-ed-navy">
              2026 Citizen’s Charter
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-ed-ink">
              Corresponding Services ({filteredServices.length})
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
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
                    className={`border px-3 py-1.5 text-xs font-semibold transition-colors ${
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

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ed-ink-4" />
              <input
                type="search"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Filter services in this office…"
                aria-label="Filter services in this office"
                className="w-full border border-ed-rule-strong bg-ed-paper py-2 pr-3 pl-9 text-sm text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:outline-none"
              />
            </div>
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
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredServices.map(service => {
              const free = isFreeFee(service.totalFee);
              const reqCount = service.requirements.filter(
                r => !r.isHeading
              ).length;
              return (
                <Link
                  key={service.id}
                  to={`/charter/${service.departmentSlug}/${service.slug}`}
                  className="group flex flex-col justify-between border border-ed-rule bg-ed-paper p-5 no-underline transition-colors hover:border-ed-navy"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="eyebrow text-[10px] text-ed-navy">
                        {service.scope === 'internal'
                          ? 'Internal CGB Service'
                          : service.transactionType}
                        {service.division ? ` · ${service.division}` : ''}
                      </span>
                      <span className="border border-ed-rule bg-ed-paper-2 px-2 py-0.5 font-mono text-[10px] text-ed-ink-2">
                        {service.classification}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold leading-snug text-ed-ink group-hover:text-ed-navy">
                      {service.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ed-ink-2">
                      {service.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2 text-xs">
                      <span
                        className={`inline-flex items-center gap-1 border px-2.5 py-1 font-medium ${
                          free
                            ? 'border-ed-sage/40 bg-ed-sage/10 text-ed-sage'
                            : 'border-ed-rule bg-ed-paper-2 text-ed-ink-2'
                        }`}
                      >
                        {free ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : (
                          <span className="font-mono font-bold">₱</span>
                        )}
                        <span className="max-w-[200px] truncate">
                          {service.totalFee}
                        </span>
                      </span>

                      <span className="inline-flex items-center gap-1 border border-ed-rule bg-ed-paper-2 px-2.5 py-1 text-ed-ink-2">
                        <Clock className="h-3.5 w-3.5 text-ed-navy" />
                        <span className="max-w-[200px] truncate">
                          {service.totalProcessingTime}
                        </span>
                      </span>

                      {reqCount > 0 && (
                        <span className="inline-flex items-center gap-1 border border-ed-rule bg-ed-paper-2 px-2.5 py-1 text-ed-ink-2">
                          <FileCheck2 className="h-3.5 w-3.5 text-ed-navy" />
                          {reqCount} req.
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-ed-rule pt-3 text-xs">
                    <span className="font-mono text-[11px] text-ed-ink-4">
                      Charter p. {service.pdfPage}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-ed-navy">
                      Requirements &amp; Checklist
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* ARTA Feedback Reminder */}
        <div className="mt-10 border border-ed-rule bg-ed-paper-2 p-5 text-xs text-ed-ink-2">
          <div className="flex items-center gap-2 font-semibold text-ed-navy">
            <MessageSquareWarning className="h-4 w-4" />
            <span>Feedback &amp; Service Complaints (3-Day Reply SLA)</span>
          </div>
          <p className="mt-1.5 leading-relaxed">
            {feedbackMechanism.processingSla} National Hotlines:{' '}
            <strong className="font-mono text-ed-ink">PCC 8888</strong> ·{' '}
            <strong className="font-mono text-ed-ink">
              ARTA complaints@arta.gov.ph (8478-5093)
            </strong>{' '}
            ·{' '}
            <strong className="font-mono text-ed-ink">
              CCB 0908-881-6565
            </strong>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
