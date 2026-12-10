import { ExternalLink, GitBranch, HeartHandshake, ShieldCheck } from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { cityProfile } from '../data/butuan';
import { charterVisionMission } from '../data/charterOffices';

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
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="border border-ed-rule bg-ed-paper p-6">
            <ShieldCheck className="h-6 w-6 text-ed-navy" />
            <h2 className="mt-4 font-display text-xl font-bold text-ed-ink">
              Independent &amp; Non-Commercial
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
              This portal is built and maintained by civic-minded volunteers and
              developers, independent of the official City Government of Butuan
              website (
              <a
                href={cityProfile.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ed-navy underline"
              >
                butuan.gov.ph
              </a>
              ). All original content is public domain and free to use (₱0 cost
              to taxpayers).
            </p>
          </div>

          <div className="border border-ed-rule bg-ed-paper p-6">
            <GitBranch className="h-6 w-6 text-ed-navy" />
            <h2 className="mt-4 font-display text-xl font-bold text-ed-ink">
              Verified Public Record Sources
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
              Data published on BetterButuan is compiled strictly from official
              public records: City Government of Butuan, Sangguniang Panlungsod
              (sp.butuan.gov.ph), PSA 2024 Census, DPWH Region XIII, DBM, COA,
              DILG Full Disclosure Policy, and PhilGEPS.
            </p>
          </div>

          <div className="border border-ed-rule bg-ed-paper p-6">
            <HeartHandshake className="h-6 w-6 text-ed-navy" />
            <h2 className="mt-4 font-display text-xl font-bold text-ed-ink">
              Open Source &amp; Community-Maintained
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
              Anyone in Butuan City or Caraga can contribute updates—such as new
              ordinances, quarterly SAAO budget reports, barangay contacts, or
              Bisaya/Butuanon translations—via Pull Requests on GitHub.
            </p>
          </div>
        </div>

        <div className="mt-10 border border-ed-rule bg-ed-paper p-6 md:p-8">
          <span className="eyebrow text-ed-navy">
            {charterVisionMission.edition} · “{charterVisionMission.thrust}”
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-ed-ink">
            Butuan City Official Vision, Mission &amp; Five Sectoral Goals
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border-l-4 border-ed-navy bg-ed-paper-2 p-4">
              <h3 className="eyebrow text-ed-navy">Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-ed-ink">
                {charterVisionMission.vision}
              </p>
            </div>
            <div className="border-l-4 border-ed-navy bg-ed-paper-2 p-4">
              <h3 className="eyebrow text-ed-navy">Mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-ed-ink">
                {charterVisionMission.mission}
              </p>
            </div>
          </div>
          <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {charterVisionMission.sectoralGoals.map((goal, idx) => (
              <li
                key={goal}
                className="border border-ed-rule bg-ed-paper-2 p-3.5 text-xs leading-relaxed text-ed-ink-2"
              >
                <span className="font-mono text-[11px] font-bold text-ed-navy">
                  0{idx + 1}
                </span>
                <p className="mt-1 font-medium text-ed-ink">{goal}</p>
              </li>
            ))}
          </ol>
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
