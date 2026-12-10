import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router';
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  CheckSquare,
  Clock,
  Eye,
  FileText,
  Mail,
  MapPin,
  MessageSquareWarning,
  Phone,
  Printer,
  Square,
  Users,
  X,
} from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import PrintableChecklist from '../components/charter/PrintableChecklist';
import type {
  CharterDepartmentBundle,
  CharterServiceDetail,
} from '../types/charter';
import { charterOffices, feedbackMechanism } from '../data/charterOffices';

const isFreeFee = (fee: string) => /^none\b|free/i.test(fee.trim());

export default function CharterService() {
  const { deptSlug, serviceSlug } = useParams();
  const [bundle, setBundle] = useState<CharterDepartmentBundle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [checkedReqs, setCheckedReqs] = useState<Record<number, boolean>>({});
  const [showPrintPreview, setShowPrintPreview] = useState(false);

  useEffect(() => {
    if (!deptSlug) return;
    setLoading(true);
    setError(null);
    setCheckedReqs({});

    fetch(`${import.meta.env.BASE_URL}data/charter/${deptSlug}.json`)
      .then(res => {
        if (!res.ok) throw new Error('Department Charter data not found.');
        return res.json();
      })
      .then((json: CharterDepartmentBundle) => setBundle(json))
      .catch(err =>
        setError(
          err instanceof Error ? err.message : 'Failed to load service details.'
        )
      )
      .finally(() => setLoading(false));
  }, [deptSlug, serviceSlug]);

  const service: CharterServiceDetail | undefined = useMemo(
    () => bundle?.services.find(s => s.slug === serviceSlug),
    [bundle, serviceSlug]
  );

  const relatedServices = useMemo(() => {
    if (!bundle || !service) return [];
    return bundle.services
      .filter(s => s.slug !== service.slug && s.scope === service.scope)
      .slice(0, 6);
  }, [bundle, service]);

  const office = deptSlug ? charterOffices[deptSlug] : undefined;

  const checkableIndices = useMemo(() => {
    if (!service) return [];
    return service.requirements
      .map((r, idx) => (!r.isHeading ? idx : -1))
      .filter(idx => idx >= 0);
  }, [service]);

  const checkedCount = checkableIndices.filter(idx => checkedReqs[idx]).length;

  const toggleReq = (idx: number) => {
    setCheckedReqs(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  if (loading) {
    return (
      <Container className="py-16">
        <div className="border border-ed-rule bg-ed-paper-2 p-8 text-sm text-ed-ink-2">
          Loading official Citizen’s Charter guide…
        </div>
      </Container>
    );
  }

  if (error || !service) {
    return (
      <Container className="py-16">
        <div className="border border-ed-rule bg-ed-paper-2 p-8">
          <h1 className="font-display text-2xl font-bold text-ed-ink">
            Service Guide Not Found
          </h1>
          <p className="mt-2 text-sm text-ed-ink-2">
            {error || 'We could not find that Citizen’s Charter service.'}
          </p>
          <Link
            to="/charter"
            className="mt-4 inline-flex items-center gap-2 border border-ed-navy bg-ed-navy px-4 py-2 text-xs font-semibold text-white no-underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Citizen’s Charter
          </Link>
        </div>
      </Container>
    );
  }

  const free = isFreeFee(service.totalFee);

  return (
    <>
      <SEO
        title={`${service.title} — ${service.departmentAcronym}`}
        description={`Official 2026 Citizen’s Charter guide for ${service.title} (${service.department}): requirements checklist, fees (${service.totalFee}), processing time (${service.totalProcessingTime}), and office contacts.`}
      />

      {/* Dedicated Print-Only Paper Worksheet (Hidden on Screen, Only Thing That Prints) */}
      <div className="hidden print:block">
        <PrintableChecklist
          service={service}
          office={office}
          checkedReqs={checkedReqs}
        />
      </div>

      {/* Screen-Only Interactive Web View */}
      <div className="print:hidden">
      {/* Editorial Service Header */}
      <section className="border-b border-ed-rule bg-ed-paper-2 py-8 md:py-12">
        <Container>
          <Breadcrumbs
            className="mb-5"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Citizen’s Charter 2026', href: '/charter' },
              {
                label: service.departmentAcronym,
                href: `/charter?dept=${service.departmentSlug}`,
              },
              {
                label: service.title,
                href: `/charter/${service.departmentSlug}/${service.slug}`,
              },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-ed-navy px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
              {service.departmentAcronym}
            </span>
            <span className="border border-ed-rule-strong bg-ed-paper px-2.5 py-1 font-mono text-[11px] text-ed-ink-2">
              {service.classification}
            </span>
            <span className="border border-ed-rule-strong bg-ed-paper px-2.5 py-1 font-mono text-[11px] text-ed-ink-2">
              {service.scope === 'internal'
                ? 'Internal CGB Service'
                : service.transactionLabel}
            </span>
            <span className="font-mono text-[11px] text-ed-ink-4">
              2026 Charter · Page {service.pdfPage}
            </span>
          </div>

          <h1 className="mt-4 max-w-[920px] font-display text-[clamp(26px,4vw,44px)] font-bold leading-[1.08] tracking-[-0.02em] text-ed-ink">
            {service.title}
          </h1>

          <p className="mt-4 max-w-[820px] text-base leading-relaxed text-ed-ink-2 md:text-lg">
            {service.description}
          </p>

          {/* At-a-Glance Citizen Summary Strip */}
          <dl className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-ed-rule bg-ed-paper p-4">
              <dt className="eyebrow flex items-center gap-1.5 text-[10px] text-ed-ink-4">
                <Clock className="h-3.5 w-3.5 text-ed-navy" />
                Total Processing Time
              </dt>
              <dd className="mt-1.5 font-display text-lg font-bold text-ed-ink">
                {service.totalProcessingTime}
              </dd>
            </div>

            <div className="border border-ed-rule bg-ed-paper p-4">
              <dt className="eyebrow flex items-center gap-1.5 text-[10px] text-ed-ink-4">
                {free ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-ed-sage" />
                ) : (
                  <span className="font-mono font-bold text-ed-navy">₱</span>
                )}
                Fees to be Paid
              </dt>
              <dd
                className={`mt-1.5 font-display text-lg font-bold ${
                  free ? 'text-ed-sage' : 'text-ed-ink'
                }`}
              >
                {service.totalFee}
              </dd>
            </div>

            <div className="border border-ed-rule bg-ed-paper p-4">
              <dt className="eyebrow flex items-center gap-1.5 text-[10px] text-ed-ink-4">
                <Users className="h-3.5 w-3.5 text-ed-navy" />
                Who May Avail
              </dt>
              <dd className="mt-1.5 text-sm font-medium leading-snug text-ed-ink">
                {service.whoMayAvail}
              </dd>
            </div>

            <div className="border border-ed-rule bg-ed-paper p-4">
              <dt className="eyebrow flex items-center gap-1.5 text-[10px] text-ed-ink-4">
                <Building2 className="h-3.5 w-3.5 text-ed-navy" />
                Responsible Office
              </dt>
              <dd className="mt-1.5 text-sm font-medium leading-snug text-ed-ink">
                {service.officeOrDivision}
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      {/* Main Content + Sticky Citizen Helper Sidebar */}
      <Container className="py-10 md:py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
          {/* Left Column: Requirements Checklist + Step-by-Step Guide */}
          <div className="min-w-0 space-y-10">
            {/* 1. Interactive Requirements Checklist */}
            <section>
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ed-ink pb-3">
                <div>
                  <span className="eyebrow text-ed-navy">Step 1 · Prepare</span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-ed-ink">
                    Checklist of Requirements
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-2 print:hidden">
                  {checkableIndices.length > 0 && (
                    <span className="mr-1 font-mono text-xs font-semibold text-ed-navy">
                      {checkedCount} / {checkableIndices.length} ready
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowPrintPreview(true)}
                    className="inline-flex items-center gap-1.5 border border-ed-rule-strong bg-ed-paper px-3 py-1.5 text-xs font-semibold text-ed-ink-2 transition-colors hover:border-ed-navy hover:text-ed-navy"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview Sheet
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 border border-ed-navy bg-ed-navy px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-ed-navy-ink"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Print Checklist
                  </button>
                </div>
              </div>

              <p className="mt-3 border-l-2 border-ed-navy bg-ed-paper-2 px-3.5 py-2 text-xs leading-relaxed text-ed-ink-2">
                <strong className="text-ed-ink">Guide Only:</strong> This
                interactive and printable checklist is formatted by BetterButuan
                for personal preparation only and is{' '}
                <strong>not an official City Government of Butuan form</strong>.
                Content is sourced from the 2026 Citizen’s Charter (p.{' '}
                {service.pdfPage}).
              </p>

              {service.requirements.length > 0 ? (
                <div className="mt-4 divide-y divide-ed-rule border border-ed-rule bg-ed-paper">
                  {service.requirements.map((req, idx) =>
                    req.isHeading ? (
                      <div
                        key={idx}
                        className="bg-ed-paper-2 px-4 py-2.5 font-display text-sm font-bold text-ed-ink"
                      >
                        {req.item}
                      </div>
                    ) : (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => toggleReq(idx)}
                        className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors hover:bg-ed-paper-2 ${
                          checkedReqs[idx] ? 'bg-ed-sage/5' : ''
                        }`}
                      >
                        {checkedReqs[idx] ? (
                          <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-ed-sage" />
                        ) : (
                          <Square className="mt-0.5 h-4 w-4 shrink-0 text-ed-ink-4" />
                        )}
                        <div className="grid min-w-0 flex-1 grid-cols-1 gap-2 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-4">
                          <span
                            className={`text-sm leading-relaxed ${
                              checkedReqs[idx]
                                ? 'text-ed-ink-4 line-through'
                                : 'font-medium text-ed-ink'
                            }`}
                          >
                            {req.item}
                          </span>
                          {req.whereToSecure && (
                            <span className="text-xs leading-relaxed text-ed-ink-3 md:border-l md:border-ed-rule md:pl-4">
                              <span className="eyebrow block text-[9px] text-ed-ink-4">
                                Where to Secure
                              </span>
                              {req.whereToSecure}
                            </span>
                          )}
                        </div>
                      </button>
                    )
                  )}
                </div>
              ) : (
                <div className="mt-4 border border-ed-rule bg-ed-paper-2 p-5 text-sm text-ed-ink-2">
                  No advance documentary requirements listed—bring a valid ID or
                  inquire directly at the receiving counter below.
                </div>
              )}
            </section>

            {/* 2. Step-by-Step Citizen Process */}
            <section>
              <div className="border-b border-ed-ink pb-3">
                <span className="eyebrow text-ed-navy">Step 2 · Process</span>
                <h2 className="mt-1 font-display text-2xl font-bold text-ed-ink">
                  How to Avail (Step-by-Step)
                </h2>
              </div>

              {service.steps.length > 0 ? (
                <div className="mt-4 space-y-3">
                  {service.steps.map((step, idx) =>
                    step.isSection ? (
                      <div
                        key={idx}
                        className="border-l-4 border-ed-navy bg-ed-paper-2 px-4 py-2.5 font-display text-sm font-bold text-ed-ink"
                      >
                        {step.clientStep}
                      </div>
                    ) : (
                      <div
                        key={idx}
                        className="border border-ed-rule bg-ed-paper p-5"
                      >
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
                          <div>
                            <span className="eyebrow text-[10px] text-ed-navy">
                              What You Do (Client Step)
                            </span>
                            <p className="mt-1 text-sm font-semibold leading-relaxed text-ed-ink">
                              {step.clientStep || 'Continue / Wait for processing'}
                            </p>
                          </div>

                          <div className="md:border-l md:border-ed-rule md:pl-4">
                            <span className="eyebrow text-[10px] text-ed-ink-4">
                              What the Office Does (Agency Action)
                            </span>
                            <p className="mt-1 text-sm leading-relaxed text-ed-ink-2">
                              {step.agencyAction || '—'}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-ed-rule pt-3 text-xs text-ed-ink-3">
                          {step.fee && (
                            <span>
                              <strong className="text-ed-ink">Fee:</strong>{' '}
                              {step.fee}
                            </span>
                          )}
                          {step.processingTime && (
                            <span>
                              <strong className="text-ed-ink">Time:</strong>{' '}
                              {step.processingTime}
                            </span>
                          )}
                          {step.personResponsible && (
                            <span>
                              <strong className="text-ed-ink">Desk / Person:</strong>{' '}
                              {step.personResponsible}
                            </span>
                          )}
                        </div>
                      </div>
                    )
                  )}

                  {/* Official Total Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-4 bg-ed-navy-ink px-5 py-4 text-white">
                    <span className="eyebrow text-white/80">
                      Official Charter Total
                    </span>
                    <div className="flex flex-wrap gap-6 text-sm">
                      <span>
                        <span className="text-white/70">Fees:</span>{' '}
                        <strong className="font-mono">{service.totalFee}</strong>
                      </span>
                      <span>
                        <span className="text-white/70">Total Time:</span>{' '}
                        <strong className="font-mono">
                          {service.totalProcessingTime}
                        </strong>
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-4 border border-ed-rule bg-ed-paper-2 p-5 text-sm text-ed-ink-2">
                  For detailed counter-by-counter processing steps for this
                  service (Charter 2026 Page {service.pdfPage}), please
                  coordinate directly with{' '}
                  <strong>{service.department}</strong> using the helper contact
                  card on this page.
                </div>
              )}
            </section>

            {/* 3. Schedule of Fees & Legal Notes (when present) */}
            {service.notes.length > 0 && (
              <section>
                <div className="border-b border-ed-rule pb-2">
                  <span className="eyebrow text-ed-navy">
                    Reference · Fees &amp; Ordinances
                  </span>
                  <h2 className="mt-1 font-display text-xl font-bold text-ed-ink">
                    Additional Notes &amp; Fee Schedules
                  </h2>
                </div>
                <ul className="mt-3 space-y-1.5 border border-ed-rule bg-ed-paper-2 p-5 text-xs leading-relaxed text-ed-ink-2">
                  {service.notes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-ink-4" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Right Sticky Helper Sidebar: Where to Go, Contact, Satellites & ARTA */}
          <aside className="space-y-6 lg:sticky lg:top-[calc(var(--header-height,96px)+1.5rem)]">
            {/* Where to Go & Contact Card */}
            <div className="border-t-4 border-r border-b border-l border-ed-rule border-t-ed-navy bg-ed-paper p-5">
              <span className="eyebrow text-ed-navy">
                Helper Info · Where to Go
              </span>
              <h2 className="mt-2 font-display text-lg font-bold text-ed-ink">
                {office?.name ?? service.department}
              </h2>

              <div className="mt-4 space-y-3 text-sm text-ed-ink-2">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ed-navy" />
                  <span>
                    {office?.address ??
                      'Butuan City Hall Complex, J.P. Rosales Avenue, Doongan, Butuan City'}
                  </span>
                </div>

                {office?.email && (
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

                {office?.phone && (
                  <div className="flex items-start gap-2.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ed-navy" />
                    <span className="font-mono text-xs font-semibold text-ed-ink">
                      {office.phone}
                    </span>
                  </div>
                )}

                <p className="border-t border-ed-rule pt-3 text-xs text-ed-ink-4">
                  Standard Office Hours: Monday – Friday, 8:00 AM – 5:00 PM
                  (excluding holidays; emergency/hospital units operate 24/7).
                </p>
              </div>

              {office?.satellites && office.satellites.length > 0 && (
                <div className="mt-4 border-t border-ed-rule pt-4">
                  <p className="eyebrow text-[10px] text-ed-ink-4">
                    Satellite Offices &amp; Health Centers
                  </p>
                  <ul className="mt-2 space-y-2.5 text-xs">
                    {office.satellites.map(sat => (
                      <li
                        key={sat.name}
                        className="border-l-2 border-ed-navy pl-2.5"
                      >
                        <p className="font-semibold text-ed-ink">{sat.name}</p>
                        <p className="text-ed-ink-2">{sat.address}</p>
                        {sat.contact && (
                          <p className="font-mono text-[11px] font-medium text-ed-navy">
                            {sat.contact}
                          </p>
                        )}
                        {sat.email && (
                          <a
                            href={`mailto:${sat.email}`}
                            className="font-mono text-[11px] text-ed-navy underline"
                          >
                            {sat.email}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Need Help / ARTA Feedback Box */}
            <div className="border border-ed-rule bg-ed-paper-2 p-5">
              <div className="flex items-center gap-2 text-ed-navy">
                <MessageSquareWarning className="h-4 w-4" />
                <span className="eyebrow text-[10px]">
                  Need Help or Feedback?
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ed-ink-2">
                {feedbackMechanism.howToSendFeedback} Offices must reply within{' '}
                <strong>3 days</strong>.
              </p>
              <ul className="mt-3 space-y-1.5 border-t border-ed-rule pt-3 font-mono text-[11px] text-ed-ink">
                <li>
                  <strong>PCC Hotline:</strong> 8888
                </li>
                <li>
                  <strong>ARTA:</strong> complaints@arta.gov.ph · 8478-5093
                </li>
                <li>
                  <strong>CCB SMS:</strong> 0908-881-6565
                </li>
              </ul>
            </div>

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <div className="border border-ed-rule bg-ed-paper p-5">
                <span className="eyebrow text-[10px] text-ed-ink-4">
                  More from {service.departmentAcronym}
                </span>
                <ul className="mt-3 divide-y divide-ed-rule">
                  {relatedServices.map(rel => (
                    <li key={rel.id} className="py-2.5 first:pt-0 last:pb-0">
                      <Link
                        to={`/charter/${rel.departmentSlug}/${rel.slug}`}
                        className="block text-xs font-semibold text-ed-ink no-underline hover:text-ed-navy"
                      >
                        {rel.title}
                      </Link>
                      <span className="mt-0.5 block font-mono text-[10px] text-ed-ink-4">
                        {rel.totalFee} · {rel.totalProcessingTime}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/charter?dept=${service.departmentSlug}`}
                  className="mt-4 inline-block text-xs font-semibold text-ed-navy underline"
                >
                  View all {service.departmentAcronym} services →
                </Link>
              </div>
            )}
          </aside>
        </div>
      </Container>
      </div>

      {/* On-Screen Print Sheet Preview Modal */}
      {showPrintPreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 print:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Printable Checklist Preview"
        >
          <div className="flex max-h-[90vh] w-full max-w-[840px] flex-col border border-ed-rule-strong bg-ed-paper-2 shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-ed-rule bg-ed-paper px-5 py-3.5">
              <div>
                <span className="eyebrow text-[10px] text-ed-navy">
                  Paper Worksheet Preview (A4)
                </span>
                <p className="text-xs text-ed-ink-2">
                  This clean, fillable checklist is what prints—no menus or
                  website clutter.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 bg-ed-navy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-ed-navy-ink"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print Now
                </button>
                <button
                  type="button"
                  onClick={() => setShowPrintPreview(false)}
                  aria-label="Close preview"
                  className="border border-ed-rule-strong bg-ed-paper p-2 text-ed-ink hover:border-ed-navy"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="overflow-y-auto p-4 md:p-6">
              <div className="mx-auto border border-neutral-300 bg-white p-6 shadow-sm md:p-8">
                <PrintableChecklist
                  service={service}
                  office={office}
                  checkedReqs={checkedReqs}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
