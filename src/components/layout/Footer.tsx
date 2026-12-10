import React from 'react';
import { Facebook } from 'lucide-react';
import { footerNavigation } from '../../data/navigation';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';
import { cityProfile } from '../../data/butuan';

const linkClass =
  'text-white/80 no-underline transition-colors hover:text-white hover:underline';

const Footer: React.FC = () => {
  const { t } = useTranslation('common');

  return (
    <footer className="mt-auto bg-ed-navy-ink pt-14 pb-7 text-sm text-white/75 max-md:pt-10 print:hidden">
      <Container>
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[2fr_repeat(3,1fr)] max-md:gap-8 max-md:pb-8">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}images/logos/butuan-city-seal-sm.png`}
                alt="City of Butuan Official Seal"
                className="h-11 w-11 rounded-full bg-white p-0.5 object-contain"
              />
              <div>
                <div className="font-display text-lg font-bold text-white">
                  {cityProfile.portalName}
                </div>
                <div className="eyebrow text-[10px] text-white/60">
                  Butuan City · BetterGov.ph Initiative
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-[360px] leading-relaxed text-white/65">
              An independent, community-maintained transparency and public
              services portal for Butuan City, Agusan del Norte (Caraga Region
              XIII). Not an official government website.
            </p>
            <div className="mt-6 flex gap-4">
              {footerNavigation.socialLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="text-white/65 transition-colors hover:text-white"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {footerNavigation.mainSections.map(section => (
            <div key={section.title}>
              <h3 className="eyebrow mb-[18px] font-mono text-white">
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map(link => {
                  const isExternal = link.href.startsWith('http');
                  return (
                    <li key={link.label}>
                      {isExternal ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={linkClass}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          to={link.href}
                          className={`${linkClass}${link.href === '/routes' ? ' italic' : ''}`}
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 pt-6 text-[13px] md:flex-row md:items-center md:justify-between">
          <p className="text-white/60">{t('footer.copyright')}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a
              href="https://lgu.bettergov.ph/guide"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              BetterLGU Guide
            </a>
            <Link to="/about" className={linkClass}>
              About
            </Link>
            <Link to="/accessibility" className={linkClass}>
              Accessibility
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
