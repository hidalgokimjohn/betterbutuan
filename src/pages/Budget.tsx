import { ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { budgetHighlights, budgetPortals, cityProfile } from '../data/butuan';
import {
  handleRowClick,
  handleRowKeyDown,
  openExternal,
} from '../lib/tableRow';

const fundingChannels = [
  {
    channel: 'National Tax Allotment (NTA)',
    basis: 'RA 7160 / DBM Formula',
    description:
      'Previously known as the IRA, Butuan City’s NTA share is computed by the DBM based on population (385,530 in the 2024 PSA Census), land area (816.62 km²), and equal sharing among cities.',
  },
  {
    channel: 'Local Taxes & Economic Enterprises',
    basis: 'City Treasurer & BPLD',
    description:
      'Real property taxes, local business taxes collected by the City Treasurer’s Office, regulatory fees (BPLD), and revenues from city public markets and utilities.',
  },
  {
    channel: 'Public Audit & Procurement',
    basis: 'COA / PhilGEPS / SAAO',
    description:
      'Quarterly Status of Appropriation, Allotments, and Obligations (SAAO) reports, PhilGEPS bid awards, and annual COA post-audits enable independent citizen verification.',
  },
];

export default function Budget() {
  return (
    <>
      <SEO
        title="Budget & Fiscal Transparency"
        description={`FY 2026 annual budget overview (${cityProfile.fy2026Budget}), mandatory statutory funds, COA audit links, DBM releases, and PhilGEPS procurement records for ${cityProfile.name}.`}
      />

      <section className="border-b border-ed-rule bg-ed-paper-2 py-5 md:py-7">
        <Container>
          <Breadcrumbs
            className="mb-3"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Budget & Transparency', href: '/budget' },
            ]}
          />
          <p className="eyebrow text-[11px] text-ed-navy">
            Fiscal Transparency · {cityProfile.fy2026Budget}
          </p>
          <h1 className="mt-1.5 font-display text-[clamp(24px,3.2vw,34px)] font-bold leading-[1.08] tracking-[-0.02em] text-ed-ink">
            Butuan City Budget &amp; Audit Records
          </h1>
        </Container>
      </section>

      <Section>
        <SectionHeader
          index="01"
          label="Fiscal Snapshot"
          title="Key Budget & Statutory Highlights"
        />

        <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                <th className="w-[24%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Fiscal Item
                </th>
                <th className="w-44 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Figure / Rule
                </th>
                <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Details
                </th>
                <th className="w-48 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Source
                </th>
              </tr>
            </thead>
            <tbody>
              {budgetHighlights.map(item => (
                <tr
                  key={item.label}
                  className="border-b border-ed-rule transition-colors hover:bg-ed-paper-2/60"
                >
                  <td className="px-4 py-3.5 align-top font-display text-sm font-bold text-ed-ink">
                    {item.label}
                  </td>
                  <td data-label="Figure" className="px-4 py-3.5 align-top font-display text-lg font-bold text-ed-navy">
                    {item.value}
                  </td>
                  <td data-stack-label="Details" className="px-4 py-3.5 align-top text-xs leading-relaxed text-ed-ink-2">
                    {item.detail}
                  </td>
                  <td data-label="Source" className="px-4 py-3.5 align-top font-mono text-[11px] text-ed-ink-4">
                    {item.source}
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
          label="RA 7160"
          title="Revenue & Expenditure Cycle"
        />

        <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                <th className="w-[28%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Channel / Mechanism
                </th>
                <th className="w-48 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Authority / Basis
                </th>
                <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  How It Works in Butuan City
                </th>
              </tr>
            </thead>
            <tbody>
              {fundingChannels.map(item => (
                <tr
                  key={item.channel}
                  className="border-b border-ed-rule transition-colors hover:bg-ed-paper-2/60"
                >
                  <td className="px-4 py-3.5 align-top font-display text-base font-bold text-ed-ink">
                    {item.channel}
                  </td>
                  <td data-label="Basis" className="px-4 py-3.5 align-top font-mono text-xs text-ed-navy">
                    {item.basis}
                  </td>
                  <td data-stack-label="Details" className="px-4 py-3.5 align-top text-sm leading-relaxed text-ed-ink-2">
                    {item.description}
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
          label="Primary Sources"
          title="Official Disclosure & Audit Portals"
        />

        <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[740px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                <th className="w-[28%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Portal
                </th>
                <th className="w-44 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Category / Agency
                </th>
                <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  What It Publishes
                </th>
                <th className="w-28 px-4 py-3 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Open
                </th>
              </tr>
            </thead>
            <tbody>
              {budgetPortals.map(portal => (
                <tr
                  key={portal.title}
                  role="link"
                  tabIndex={0}
                  onClick={e =>
                    handleRowClick(e, () => openExternal(portal.url))
                  }
                  onKeyDown={e =>
                    handleRowKeyDown(e, () => openExternal(portal.url))
                  }
                  className="cursor-pointer border-b border-ed-rule transition-colors hover:bg-ed-paper-2/80"
                >
                  <td className="px-4 py-3.5 align-top">
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-base font-bold text-ed-ink no-underline hover:text-ed-navy hover:underline"
                    >
                      {portal.title}
                    </a>
                    <div className="mt-0.5 font-mono text-[11px] text-ed-ink-4">
                      {portal.url.replace(/^https?:\/\//, '')}
                    </div>
                  </td>
                  <td data-label="Agency" className="px-4 py-3.5 align-top font-mono text-xs">
                    <span className="inline-block border border-ed-rule bg-ed-paper-2 px-2 py-0.5 text-[11px] font-semibold text-ed-navy">
                      {portal.category}
                    </span>
                    <div className="mt-1 text-[11px] text-ed-ink-4">
                      {portal.agency}
                    </div>
                  </td>
                  <td data-stack-label="Publishes" className="px-4 py-3.5 align-top text-xs leading-relaxed text-ed-ink-2">
                    {portal.description}
                  </td>
                  <td data-cell="action" className="px-4 py-3.5 align-top text-right">
                    <a
                      href={portal.url}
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
    </>
  );
}
