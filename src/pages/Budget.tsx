import { ExternalLink, FileSpreadsheet, Landmark, ShieldCheck } from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { budgetHighlights, budgetPortals, cityProfile } from '../data/butuan';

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

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {budgetHighlights.map(item => (
            <article
              key={item.label}
              className="flex flex-col justify-between border border-ed-rule bg-ed-paper p-6"
            >
              <div>
                <span className="eyebrow text-ed-ink-4">{item.label}</span>
                <p className="mt-3 font-display text-[clamp(26px,3vw,36px)] font-bold leading-tight text-ed-navy">
                  {item.value}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-ed-ink-2">
                  {item.detail}
                </p>
              </div>
              <p className="mt-5 border-t border-ed-rule pt-3 font-mono text-xs text-ed-ink-4">
                Source: {item.source}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="tint">
        <SectionHeader
          index="02"
          label="How Local Funds Work"
          title="Understanding Butuan City’s Revenue & Expenditure Cycle"
          description="Under the Local Government Code (RA 7160), Philippine Highly Urbanized Cities finance public services through two primary channels."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="border border-ed-rule bg-ed-paper p-6">
            <Landmark className="h-6 w-6 text-ed-navy" />
            <h3 className="mt-4 font-display text-xl font-bold text-ed-ink">
              National Tax Allotment (NTA)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
              Previously known as the IRA, Butuan City’s NTA share is computed
              by the DBM based on population (385,530 in the 2024 PSA Census),
              land area (816.62 km²), and equal sharing among cities.
            </p>
          </div>

          <div className="border border-ed-rule bg-ed-paper p-6">
            <FileSpreadsheet className="h-6 w-6 text-ed-navy" />
            <h3 className="mt-4 font-display text-xl font-bold text-ed-ink">
              Local Taxes &amp; Economic Enterprises
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
              Real property taxes, local business taxes collected by the City
              Treasurer’s Office, regulatory fees (BPLD), and revenues from city
              public markets and utilities.
            </p>
          </div>

          <div className="border border-ed-rule bg-ed-paper p-6">
            <ShieldCheck className="h-6 w-6 text-ed-navy" />
            <h3 className="mt-4 font-display text-xl font-bold text-ed-ink">
              Public Audit &amp; Procurement
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
              Quarterly Status of Appropriation, Allotments, and Obligations
              (SAAO) reports, PhilGEPS bid awards, and annual COA post-audits
              enable independent citizen verification.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader
          index="03"
          label="Primary Sources"
          title="Official Financial Disclosure & Audit Portals"
          description="Verify raw budget releases, audit findings, and active procurement notices directly from official repositories."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {budgetPortals.map(portal => (
            <a
              key={portal.title}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between border border-ed-rule bg-ed-paper p-6 no-underline transition-colors hover:border-ed-navy"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="eyebrow text-ed-navy">
                    {portal.category} · {portal.agency}
                  </span>
                  <ExternalLink className="h-4 w-4 shrink-0 text-ed-ink-4 transition-colors group-hover:text-ed-navy" />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-ed-ink group-hover:text-ed-navy">
                  {portal.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
                  {portal.description}
                </p>
              </div>
              <span className="mt-5 inline-block font-mono text-xs text-ed-navy">
                {portal.url.replace(/^https?:\/\//, '')} →
              </span>
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
