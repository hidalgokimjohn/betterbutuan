import type { CharterServiceDetail } from '../../types/charter';
import type { CharterOfficeContact } from '../../data/charterOffices';

interface PrintableChecklistProps {
  service: CharterServiceDetail;
  office?: CharterOfficeContact;
  checkedReqs: Record<number, boolean>;
}

/**
 * Clean, ink-friendly, fillable paper checklist designed for A4/Letter printing.
 * Zero dark fills or web chrome — easy for citizens to read, write on, and bring to City Hall.
 */
export default function PrintableChecklist({
  service,
  office,
  checkedReqs,
}: PrintableChecklistProps) {
  // Keep only numbered citizen-facing steps (concise, easy to follow at City Hall)
  const citizenSteps = service.steps.filter(
    s => !s.isSection && (s.clientStep.trim() || s.agencyAction.trim())
  );
  const compactSteps = citizenSteps
    .filter(s => s.clientStep.trim().length > 0)
    .slice(0, 12);

  return (
    <div className="bg-white text-black font-sans text-[12px] leading-snug">
      {/* Header */}
      <div className="border-b-2 border-black pb-3">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-700">
            Butuan City · Citizen’s Preparation Checklist
          </p>
          <p className="font-mono text-[10px] text-neutral-600">
            2026 Citizen’s Charter (p. {service.pdfPage}) · BetterButuan
          </p>
        </div>
        <h1 className="mt-1.5 font-display text-[20px] font-bold leading-tight text-black">
          {service.title}
        </h1>
        <p className="mt-0.5 text-[12px] font-medium text-neutral-800">
          {service.department} ({service.departmentAcronym})
          {service.division ? ` — ${service.division}` : ''}
        </p>
      </div>

      {/* Clear Unofficial Personal Guide Disclaimer */}
      <div className="mt-2.5 border border-black bg-neutral-100 px-2.5 py-2 text-[10px] leading-snug text-black">
        <strong>PERSONAL PREPARATION GUIDE ONLY — NOT AN OFFICIAL LGU FORM:</strong>{' '}
        This checklist layout is created by BetterButuan (an independent civic
        portal) solely for citizen convenience and personal preparation. It is{' '}
        <strong>not</strong> an official City Government of Butuan application
        form and does not replace forms issued by City Hall. Requirements, fees,
        and steps are sourced from the{' '}
        <em>City Government of Butuan Citizen’s Charter 2026 (1st Edition)</em>;
        please verify any updates with the concerned office.
      </div>

      {/* At-a-Glance Summary Box */}
      <div className="mt-3 grid grid-cols-4 border border-black text-[11px]">
        <div className="border-r border-black p-2">
          <div className="font-mono text-[9px] font-bold uppercase text-neutral-600">
            Estimated Fee
          </div>
          <div className="mt-0.5 font-bold text-black">{service.totalFee}</div>
        </div>
        <div className="border-r border-black p-2">
          <div className="font-mono text-[9px] font-bold uppercase text-neutral-600">
            Processing Time
          </div>
          <div className="mt-0.5 font-bold text-black">
            {service.totalProcessingTime}
          </div>
        </div>
        <div className="border-r border-black p-2">
          <div className="font-mono text-[9px] font-bold uppercase text-neutral-600">
            Classification
          </div>
          <div className="mt-0.5 font-bold text-black">
            {service.classification} ({service.transactionType})
          </div>
        </div>
        <div className="p-2">
          <div className="font-mono text-[9px] font-bold uppercase text-neutral-600">
            Who May Avail
          </div>
          <div className="mt-0.5 font-medium text-black">
            {service.whoMayAvail}
          </div>
        </div>
      </div>

      {/* Fillable Applicant Prep Lines */}
      <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2.5 border border-neutral-400 p-3 text-[11px]">
        <div className="flex items-end gap-2">
          <span className="shrink-0 font-semibold">Applicant Name:</span>
          <span className="flex-1 border-b border-black" />
        </div>
        <div className="flex items-end gap-2">
          <span className="shrink-0 font-semibold">Planned Visit Date:</span>
          <span className="flex-1 border-b border-black" />
        </div>
        <div className="flex items-end gap-2">
          <span className="shrink-0 font-semibold">Barangay / Mobile:</span>
          <span className="flex-1 border-b border-black" />
        </div>
        <div className="flex items-end gap-2">
          <span className="shrink-0 font-semibold">
            Representative (if any):
          </span>
          <span className="flex-1 border-b border-black" />
        </div>
      </div>

      {/* Section 1: Printable Requirements Checklist Table */}
      <div className="mt-4">
        <div className="flex items-baseline justify-between border-b border-black pb-1">
          <h2 className="font-display text-[14px] font-bold uppercase tracking-wide text-black">
            1. Requirements Checklist (Tick as you prepare)
          </h2>
          <span className="text-[10px] text-neutral-600">
            Tip: Bring a valid ID &amp; extra photocopies
          </span>
        </div>

        {service.requirements.length > 0 ? (
          <table className="mt-2 w-full border-collapse border border-black text-[11px]">
            <thead>
              <tr className="bg-neutral-100 text-left">
                <th className="w-10 border border-black px-2 py-1.5 text-center font-mono text-[9px] uppercase">
                  Done
                </th>
                <th className="border border-black px-2.5 py-1.5 font-mono text-[9px] uppercase">
                  Document / Requirement
                </th>
                <th className="w-[34%] border border-black px-2.5 py-1.5 font-mono text-[9px] uppercase">
                  Where to Secure
                </th>
                <th className="w-[16%] border border-black px-2 py-1.5 font-mono text-[9px] uppercase">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody>
              {service.requirements.map((req, idx) =>
                req.isHeading ? (
                  <tr key={idx} className="break-inside-avoid bg-neutral-100">
                    <td
                      colSpan={4}
                      className="border border-black px-2.5 py-1.5 font-bold text-black"
                    >
                      {req.item}
                    </td>
                  </tr>
                ) : (
                  <tr key={idx} className="break-inside-avoid">
                    <td className="border border-black px-2 py-2 text-center align-top">
                      <span
                        aria-hidden
                        className="inline-flex h-4 w-4 items-center justify-center border-[1.5px] border-black font-bold leading-none text-black"
                      >
                        {checkedReqs[idx] ? '✓' : ''}
                      </span>
                    </td>
                    <td className="border border-black px-2.5 py-1.5 align-top font-medium text-black">
                      {req.item}
                    </td>
                    <td className="border border-black px-2.5 py-1.5 align-top text-neutral-800">
                      {req.whereToSecure || '—'}
                    </td>
                    <td className="border border-black px-2 py-1.5 align-top" />
                  </tr>
                )
              )}
            </tbody>
          </table>
        ) : (
          <p className="mt-2 border border-neutral-400 p-2.5 text-[11px]">
            No advance documentary requirements listed. Bring a valid ID and
            proceed directly to the office receiving desk below.
          </p>
        )}
      </div>

      {/* Section 2: Quick Step-by-Step Summary */}
      {compactSteps.length > 0 && (
        <div className="mt-4">
          <h2 className="border-b border-black pb-1 font-display text-[14px] font-bold uppercase tracking-wide text-black">
            2. What to Do at the Office (Quick Steps)
          </h2>
          <ol className="mt-2 space-y-1.5 text-[11px]">
            {compactSteps.map((step, idx) => (
              <li
                key={idx}
                className="flex break-inside-avoid items-start gap-2.5 border-b border-neutral-200 pb-1.5"
              >
                <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center border border-black font-mono text-[9px] font-bold">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <span className="font-semibold text-black">
                    {step.clientStep.replace(/^\d+\.\s*/, '')}
                  </span>
                  {(step.processingTime || step.fee) && (
                    <span className="ml-2 font-mono text-[10px] text-neutral-700">
                      (
                      {[
                        step.processingTime ? `Time: ${step.processingTime}` : '',
                        step.fee ? `Fee: ${step.fee}` : '',
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                      )
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Section 3: Where to Go & Helper Contacts */}
      <div className="mt-4 grid break-inside-avoid grid-cols-2 gap-4 border border-black p-3 text-[11px]">
        <div>
          <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-neutral-600">
            Where to Go &amp; Contact
          </p>
          <p className="mt-1 font-bold text-black">
            {office?.name ?? service.department}
          </p>
          <p className="mt-0.5 text-neutral-800">
            {office?.address ??
              'Butuan City Hall Complex, J.P. Rosales Avenue, Doongan, Butuan City'}
          </p>
          {office?.email && (
            <p className="mt-1 font-mono text-[10px]">
              <strong>Email:</strong> {office.email}
            </p>
          )}
          {office?.phone && (
            <p className="font-mono text-[10px]">
              <strong>Contact:</strong> {office.phone}
            </p>
          )}
          <p className="mt-1 text-[10px] text-neutral-600">
            Hours: Mon–Fri, 8:00 AM – 5:00 PM (Emergency/Hospital: 24/7)
          </p>
        </div>

        <div className="border-l border-neutral-300 pl-3">
          {office?.satellites && office.satellites.length > 0 ? (
            <>
              <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-neutral-600">
                Satellite Offices / Health Centers
              </p>
              <ul className="mt-1 space-y-0.5 text-[10px]">
                {office.satellites.map(sat => (
                  <li key={sat.name}>
                    <strong>{sat.name}:</strong> {sat.address}
                    {sat.contact ? ` (${sat.contact})` : ''}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-neutral-600">
                Feedback &amp; Assistance (ARTA / RA 11032)
              </p>
              <p className="mt-1 text-[10px] text-neutral-800">
                Offices must act on feedback within 3 days. For delays or
                assistance:
              </p>
              <ul className="mt-1 space-y-0.5 font-mono text-[10px]">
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
            </>
          )}
        </div>
      </div>

      {/* Section 4: Blank Personal Notes / Tracking Area */}
      <div className="mt-4 break-inside-avoid text-[11px]">
        <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-neutral-600">
          Personal Notes / Official Receipt (OR) No. / Claiming Stub Reference
        </p>
        <div className="mt-2 space-y-4">
          <div className="border-b border-neutral-400" />
          <div className="border-b border-neutral-400" />
          <div className="border-b border-neutral-400" />
        </div>
      </div>

      {/* Bottom Footer Disclaimer */}
      <p className="mt-4 border-t border-neutral-300 pt-2 text-center font-mono text-[9px] text-neutral-600">
        Unofficial citizen guide generated by BetterButuan (BetterGov.ph civic
        initiative) for personal preparation only — not an official City
        Government of Butuan form.
      </p>
    </div>
  );
}
