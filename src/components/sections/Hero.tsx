import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Phone } from 'lucide-react';
import Container from '../ui/Container';
import { cityProfile } from '../../data/butuan';

const eyebrow = `${cityProfile.classification} · ${cityProfile.province} · ${cityProfile.region}`;

const keyStats = [
  { label: 'Population (2024)', value: cityProfile.population2024 },
  { label: 'Barangays', value: `${cityProfile.barangayCount}` },
  { label: 'Land Area', value: cityProfile.landAreaSqKm },
  { label: 'FY 2026 Budget', value: cityProfile.fy2026Budget },
];

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-ed-navy-2 py-7 text-white md:py-9">
      {/* Faded / blended Butuan City Plaza (Guingona Park) background photo */}
      <img
        src={`${import.meta.env.BASE_URL}images/hero-butuan-plaza.jpg`}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[center_42%] opacity-40"
      />
      {/* Directional Band Navy blend scrim for crisp text legibility on the left, open plaza view on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08286e]/95 via-[#0a44bd]/82 to-[#0a44bd]/45"
      />

      <Container className="relative">
        {/* Evenly centered faded City of Butuan seal watermark (full detail preserved) */}
        <img
          src={`${import.meta.env.BASE_URL}images/logos/butuan-city-seal-lg.png`}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-[6%] hidden h-[210px] w-[210px] -translate-y-1/2 select-none object-contain opacity-[0.22] drop-shadow-sm md:block lg:right-[11%] lg:h-[245px] lg:w-[245px] xl:right-[13%]"
        />
        <div className="relative z-10 max-w-[740px] animate-fade-in">
          <p className="eyebrow text-[11px] text-white/80">{eyebrow}</p>
          <h1 className="mt-2 font-display text-[clamp(28px,4vw,44px)] font-bold leading-[1.06] tracking-[-0.02em] text-white">
            {t('hero.title', cityProfile.name)}
          </h1>
          <p className="mt-2 max-w-[600px] text-sm leading-relaxed text-white/90 md:text-base">
            Public services, 2026 Citizen’s Charter, commuter routes, city
            officials, and open records for Butuan City.
          </p>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <Link
              to="/charter"
              className="inline-flex items-center gap-1.5 bg-white px-4 py-2 text-xs font-semibold text-ed-navy-ink no-underline transition-colors hover:bg-ed-navy-tint md:text-sm"
            >
              302 Charter Services
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/routes"
              className="inline-flex items-center gap-1.5 border border-white/50 bg-ed-navy-ink/25 px-3.5 py-2 text-xs font-semibold italic text-white no-underline backdrop-blur-[2px] transition-colors hover:border-white hover:bg-white/15 md:text-sm"
            >
              Lugar lang!
            </Link>
            <Link
              to="/tourism"
              className="inline-flex items-center gap-1.5 border border-white/50 bg-ed-navy-ink/25 px-3.5 py-2 text-xs font-semibold text-white no-underline backdrop-blur-[2px] transition-colors hover:border-white hover:bg-white/15 md:text-sm"
            >
              Tourism
            </Link>
            <Link
              to="/contacts"
              className="inline-flex items-center gap-1.5 border border-white/50 bg-ed-navy-ink/25 px-3.5 py-2 text-xs font-semibold text-white no-underline backdrop-blur-[2px] transition-colors hover:border-white hover:bg-white/15 md:text-sm"
            >
              <Phone className="h-3.5 w-3.5" />
              Hotlines
            </Link>
          </div>
        </div>

        <dl className="relative z-10 mt-6 grid grid-cols-2 gap-4 border-t border-white/25 pt-4 md:grid-cols-4">
          {keyStats.map(stat => (
            <div key={stat.label}>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-white/75">
                {stat.label}
              </dt>
              <dd className="mt-0.5 font-display text-base font-bold text-white md:text-lg">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
