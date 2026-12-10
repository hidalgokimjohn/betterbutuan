import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Phone } from 'lucide-react';
import Container from '../ui/Container';
import { cityProfile } from '../../data/butuan';

const eyebrow = `${cityProfile.classification} · ${cityProfile.province} · ${cityProfile.region}`;

const keyStats = [
  { label: 'Population (2024 PSA)', value: cityProfile.population2024 },
  { label: 'Barangays', value: `${cityProfile.barangayCount} (27 Poblacion)` },
  { label: 'Land Area', value: cityProfile.landAreaSqKm },
  { label: 'FY 2026 Budget', value: cityProfile.fy2026Budget },
];

// Band Navy masthead: flat colour, never a gradient.
export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-ed-navy-2 py-14 text-white md:py-20">
      <Container className="relative">
        {/* Evenly centered faded City of Butuan seal watermark aligned with container */}
        <img
          src={`${import.meta.env.BASE_URL}images/logos/butuan-city-seal-lg.png`}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-[6%] hidden h-[380px] w-[380px] -translate-y-1/2 select-none object-contain opacity-[0.14] brightness-0 invert md:block lg:right-[10%] lg:h-[460px] lg:w-[460px] xl:right-[12%]"
        />
        <div className="relative z-10 max-w-[820px] animate-fade-in">
          <p className="eyebrow text-white/80">{eyebrow}</p>
          <h1 className="mt-5 font-display text-[clamp(36px,6vw,70px)] font-bold leading-[1.02] tracking-[-0.02em] text-white">
            {t('hero.title', cityProfile.name)}
          </h1>
          <p className="mt-5 max-w-[740px] text-lg leading-relaxed text-white/85 max-md:text-base">
            {t('hero.subtitle')}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/charter"
              className="inline-flex items-center gap-2 bg-white px-5 py-3 text-sm font-semibold text-ed-navy-ink no-underline transition-colors hover:bg-ed-navy-tint"
            >
              Browse 302 Citizen’s Charter Services
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/officials"
              className="inline-flex items-center gap-2 border border-white/40 px-5 py-3 text-sm font-semibold text-white no-underline transition-colors hover:border-white hover:bg-white/10"
            >
              City Officials &amp; Offices
            </Link>
            <Link
              to="/budget"
              className="inline-flex items-center gap-2 border border-white/40 px-5 py-3 text-sm font-semibold text-white no-underline transition-colors hover:border-white hover:bg-white/10"
            >
              FY 2026 Budget
            </Link>
            <Link
              to="/contacts"
              className="inline-flex items-center gap-2 border border-white/40 px-5 py-3 text-sm font-semibold text-white no-underline transition-colors hover:border-white hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              Emergency Hotlines
            </Link>
          </div>
        </div>

        <dl className="relative z-10 mt-12 grid grid-cols-2 gap-6 border-t border-white/20 pt-8 md:grid-cols-4">
          {keyStats.map(stat => (
            <div key={stat.label}>
              <dt className="eyebrow text-[10px] text-white/70">
                {stat.label}
              </dt>
              <dd className="mt-1.5 font-display text-xl font-bold text-white md:text-2xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
