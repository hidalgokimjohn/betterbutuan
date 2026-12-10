import { Link } from 'react-router';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';

export default function Accessibility() {
  return (
    <>
      <SEO
        title="Accessibility Statement"
        description="WCAG 2.1 accessibility commitment for BetterButuan."
      />

      <section className="border-b border-ed-rule bg-ed-paper-2 py-10 md:py-14">
        <Container>
          <Breadcrumbs
            className="mb-6"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Accessibility', href: '/accessibility' },
            ]}
          />
          <p className="eyebrow text-ed-navy">Inclusive Civic Access</p>
          <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-ink">
            Accessibility Statement
          </h1>
          <p className="mt-4 max-w-[740px] text-lg leading-relaxed text-ed-ink-2 max-md:text-base">
            BetterButuan is designed to meet WCAG 2.1 Level AA guidelines so
            every resident of Butuan City can access public information
            regardless of device, connection speed, or assistive technology.
          </p>
        </Container>
      </section>

      <Section>
        <div className="max-w-[760px] space-y-6 text-[15px] leading-relaxed text-ed-ink-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-ed-ink">
              Accessibility Measures
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                High-contrast ink-on-paper color palette following the
                BetterGov.ph Design System.
              </li>
              <li>
                Full keyboard navigation with visible focus rings on all
                interactive controls.
              </li>
              <li>
                Semantic HTML landmarks, ARIA labels, and responsive layouts for
                mobile devices.
              </li>
              <li>
                Multilingual navigation in English, Bisaya (Cebuano), and
                Filipino/Tagalog.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ed-ink">
              Report an Accessibility Issue
            </h2>
            <p className="mt-2">
              If you encounter a barrier while using this portal, please open an
              issue on our GitHub repository or see our{' '}
              <Link to="/about" className="font-semibold text-ed-navy underline">
                About page
              </Link>{' '}
              for community channels.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
