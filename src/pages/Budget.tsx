import { ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { budgetHighlights, budgetPortals, cityProfile } from '../data/butuan';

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

      <section className="border-b border-ed-rule bg-ed-paper-2 py-10 md:py-14">
        <Container>
          <Breadcrumbs
            className="mb-6"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Budget & Transparency', href: '/budget' },
            ]}
          />
          <p className="eyebrow text-ed-navy">
            Fiscal Transparency · Public Finance
          </p>
          <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-ink">
            Butuan City Budget &amp; Financial Records
          </h1>
          <p className="mt-4 max-w-[760px] text-lg leading-relaxed text-ed-ink-2 max-md:text-base">
            Access annual appropriations, statutory development and calamity
            fund rules, and direct links to verified financial disclosures from
            the City Budget Office, Commission on Audit (COA), DBM, and DILG.
          </p>
        </Container>
      </section>

      <Section>
        <SectionHeader
          index="01"
          label="Fiscal Snapshot"
          title="Key Budget & Statutory Highlights"
          description="Every figure below cites official public sources from the City Government of Butuan, DBM, and COA."
        />

        <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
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
                  <td className="px-4 py-3.5 align-top font-display text-lg font-bold text-ed-navy">
                    {item.value}
                  </td>
                  <td className="px-4 py-3.5 align-top text-xs leading-relaxed text-ed-ink-2">
                    {item.detail}
                  </td>
                  <td className="px-4 py-3.5 align-top font-mono text-[11px] text-ed-ink-4">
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
          label="How Local Funds Work"
          title="Revenue & Expenditure Cycle (RA 7160)"
          description="How Philippine Highly Urbanized Cities finance public services and report expenditures."
        />

        <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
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
                  <td className="px-4 py-3.5 align-top font-mono text-xs text-ed-navy">
                    {item.basis}
                  </td>
                  <td className="px-4 py-3.5 align-top text-sm leading-relaxed text-ed-ink-2">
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
          title="Official Financial Disclosure & Audit Portals"
          description="Verify raw budget releases, audit findings, and active procurement notices directly from official repositories."
        />

        <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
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
                  className="border-b border-ed-rule transition-colors hover:bg-ed-paper-2/60"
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
                  <td className="px-4 py-3.5 align-top font-mono text-xs">
                    <span className="inline-block border border-ed-rule bg-ed-paper-2 px-2 py-0.5 text-[11px] font-semibold text-ed-navy">
                      {portal.category}
                    </span>
                    <div className="mt-1 text-[11px] text-ed-ink-4">
                      {portal.agency}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 align-top text-xs leading-relaxed text-ed-ink-2">
                    {portal.description}
                  </td>
                  <td className="px-4 py-3.5 align-top text-right">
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
