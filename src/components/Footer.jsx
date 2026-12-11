import { Instagram } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { SALON_INFO } from '../data/services';

const FOOTER_LINKS = [
  { label: 'Početna', href: '#pocetna' },
  { label: 'O salonu', href: '#o-salonu' },
  { label: 'Usluge', href: '#usluge' },
  { label: 'Galerija', href: '#galerija' },
  { label: 'Zakaži termin', href: '#zakazivanje' },
  { label: 'Kontakt', href: '#kontakt' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="overflow-x-hidden border-t border-[#C8A97E]/35 bg-[#FAF8F5] text-[#141416]">
      <div className="mx-auto max-w-7xl px-7 sm:px-10 py-12 sm:py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 md:grid-cols-12">
          <div className="md:col-span-5 min-w-0">
            <a
              href="#pocetna"
              aria-label="D’Hair Studio BL – Početna"
              className="inline-block"
            >
              <BrandLogo className="h-12 sm:h-14 w-auto" />
            </a>

            <p className="mt-4 sm:mt-5 max-w-sm text-sm leading-[1.7] text-[#141416]/72">
              Frizerski salon {SALON_INFO.name}, pod vođstvom{' '}
              {SALON_INFO.owner}, posvećen individualnom pristupu, njezi i
              bezvremenskoj estetici kose u Banjoj Luci.
            </p>

            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#141416] hover:text-[#9A7848] transition-colors"
            >
              <Instagram className="h-4 w-4 text-[#B5925F]" />
              <span>@dhairstudiobl</span>
            </a>
          </div>

          <div className="md:col-span-3 min-w-0">
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#9A7848]">
              Navigacija
            </h2>
            <ul className="mt-4 sm:mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-1 md:gap-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#141416]/75 hover:text-[#9A7848] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 min-w-0">
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#9A7848]">
              Kontakt
            </h2>
            <div className="mt-5 space-y-3 text-sm text-[#141416]/75">
              <p className="text-[#141416] font-semibold">{SALON_INFO.name}</p>
              <p>{SALON_INFO.owner}</p>
              <p>
                <a
                  href={SALON_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#9A7848] transition-colors"
                >
                  {SALON_INFO.address}, {SALON_INFO.city}
                </a>
              </p>
              <p>
                <a
                  href={SALON_INFO.phoneHref}
                  className="hover:text-[#9A7848] transition-colors tabular-nums"
                >
                  {SALON_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${SALON_INFO.email}`}
                  className="break-all hover:text-[#9A7848] transition-colors"
                >
                  {SALON_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#141416] text-[#F7F4EF]/85">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-7 sm:px-10 py-5 text-xs sm:flex-row sm:items-center lg:px-12">
          <p>© {currentYear} {SALON_INFO.name}. Sva prava zadržana.</p>
          <p className="text-[#C8A97E]">
            {SALON_INFO.city}, {SALON_INFO.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
