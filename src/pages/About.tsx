import { ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { cityProfile } from '../data/butuan';
import { charterVisionMission } from '../data/charterOffices';

const portalPrinciples = [
  {
    principle: 'Independent & Non-Commercial',
    summary:
      'Built and maintained by civic volunteers and developers, independent of the official City Government of Butuan website (butuan.gov.ph). All original content is public domain at ₱0 cost to taxpayers.',
  },
  {
    principle: 'Verified Public Record Sources',
    summary:
      'Data is compiled strictly from official public records: City Government of Butuan, 2026 Citizen’s Charter, Sangguniang Panlungsod (sp.butuan.gov.ph), PSA 2024 Census, DPWH Region XIII, DBM, COA, DILG, and PhilGEPS.',
  },
  {
    principle: 'Open Source & Community-Maintained',
    summary:
      'Anyone in Butuan City or Caraga can contribute updates—such as new ordinances, quarterly SAAO budget reports, barangay contacts, or Bisaya/Butuanon translations—via Pull Requests on GitHub.',
  },
];

export default function About() {
  return (
    <>
      <SEO
        title="About BetterButuan"
        description="About BetterButuan — an independent, open-source civic transparency portal for Butuan City built under the BetterGov.ph initiative."
      />

      <section className="border-b border-ed-rule bg-ed-paper-2 py-10 md:py-14">
        <Container>
          <Breadcrumbs
            className="mb-6"
            items={[
              { label: 'Home', href: '/' },
              { label: 'About BetterButuan', href: '/about' },
            ]}
          />
          <p className="eyebrow text-ed-navy">BetterGov.ph Civic Initiative</p>
          <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-ink">
            About BetterButuan
          </h1>
          <p className="mt-4 max-w-[760px] text-lg leading-relaxed text-ed-ink-2 max-md:text-base">
            BetterButuan is an independent, community-maintained digital
            transparency and public services portal for {cityProfile.name},{' '}
            {cityProfile.region} — built using the open-source BetterGov.ph LGU
            starter kit.
          </p>
        </Container>
      </section>

      <Section>
        <h2 className="mb-4 font-display text-2xl font-bold text-ed-ink">
          Civic Portal Principles
        </h2>
        <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                <th className="w-[30%] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  Principle
                </th>
                <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                  How BetterButuan Operates
                </th>
              </tr>
            </thead>
            <tbody>
              {portalPrinciples.map(item => (
                <tr key={item.principle} className="border-b border-ed-rule">
                  <td className="px-4 py-3.5 align-top font-display text-base font-bold text-ed-ink">
                    {item.principle}
                  </td>
                  <td className="px-4 py-3.5 align-top text-sm leading-relaxed text-ed-ink-2">
                    {item.summary}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10">
          <span className="eyebrow text-ed-navy">
            {charterVisionMission.edition} · “{charterVisionMission.thrust}”
          </span>
          <h2 className="mt-2 mb-4 font-display text-2xl font-bold text-ed-ink">
            Butuan City Official Vision, Mission &amp; Five Sectoral Goals
          </h2>
          <div className="overflow-x-auto border border-ed-rule bg-ed-paper">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                  <th className="w-48 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Charter Pillar
                  </th>
                  <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Official Statement
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-ed-rule">
                  <td className="px-4 py-3.5 align-top font-mono text-xs font-bold uppercase text-ed-navy">
                    Vision
                  </td>
                  <td className="px-4 py-3.5 align-top text-sm leading-relaxed text-ed-ink">
                    {charterVisionMission.vision}
                  </td>
                </tr>
                <tr className="border-b border-ed-rule">
                  <td className="px-4 py-3.5 align-top font-mono text-xs font-bold uppercase text-ed-navy">
                    Mission
                  </td>
                  <td className="px-4 py-3.5 align-top text-sm leading-relaxed text-ed-ink">
                    {charterVisionMission.mission}
                  </td>
                </tr>
                {charterVisionMission.sectoralGoals.map((goal, idx) => (
                  <tr key={goal} className="border-b border-ed-rule">
                    <td className="px-4 py-3 align-top font-mono text-xs font-semibold text-ed-ink-3">
                      Sectoral Goal 0{idx + 1}
                    </td>
                    <td className="px-4 py-3 align-top text-sm text-ed-ink-2">
                      {goal}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-10 border border-ed-rule bg-ed-paper-2 p-6 md:p-8">
          <span className="eyebrow text-ed-navy">
            BetterLGU Directory Registration
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-ed-ink">
            Part of the BetterGov.ph LGU Network
          </h2>
          <p className="mt-3 max-w-[740px] text-[15px] leading-relaxed text-ed-ink-2">
            BetterButuan follows the official{' '}
            <a
              href="https://lgu.bettergov.ph/guide"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ed-navy underline"
            >
              BetterGov.ph Better LGU Portal Guide
            </a>{' '}
            and uses the BetterGov.ph Design System (<code>@bettergov/kapwa</code>
            ) for accessibility, fast loading, and clear civic typography.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href="https://lgu.bettergov.ph"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-ed-navy bg-ed-navy px-5 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-ed-navy-ink"
            >
              Explore BetterLGU Directory
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/jmacj/better-lgu-directory"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-ed-navy bg-ed-paper px-5 py-3 text-sm font-semibold text-ed-navy no-underline transition-colors hover:bg-ed-navy-tint"
            >
              BetterLGU Directory on GitHub
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
