import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import Button from './Button';

const NAV_LINKS = [
  { label: 'Početna', href: '#pocetna' },
  { label: 'Usluge', href: '#usluge' },
  { label: 'Galerija', href: '#galerija' },
  { label: 'O salonu', href: '#o-salonu' },
  { label: 'Kontakt', href: '#kontakt' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 36);

      if (currentY <= 72) {
        setIsVisible(true);
      } else if (currentY > lastScrollY.current + 6) {
        setIsVisible(false);
      } else if (currentY < lastScrollY.current - 6) {
        setIsVisible(true);
      }

      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const showNavbar = isVisible || mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        showNavbar ? 'translate-y-0' : '-translate-y-full'
      } ${
        scrolled || mobileOpen
          ? 'bg-white/97 backdrop-blur-md border-b border-[#C8A97E]/30 shadow-[0_4px_24px_rgba(20,20,22,0.05)]'
          : 'bg-white/88 backdrop-blur-md border-b border-[#141416]/8'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 sm:gap-8 px-7 sm:px-10 py-2.5 lg:px-12">
        <a
          href="#pocetna"
          onClick={handleLinkClick}
          aria-label="D’Hair Studio BL – Početna"
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5925F] rounded-sm"
        >
          <BrandLogo className="h-11 sm:h-12 w-auto" />
        </a>

        <nav
          aria-label="Glavna navigacija"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-2 text-[13px] font-medium tracking-[0.12em] uppercase text-[#141416]/85 hover:text-[#8A6A3E] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0.5 left-0 h-[1.5px] w-0 bg-[#C8A97E] transition-all duration-200 group-hover:w-full"
              />
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <Button href="#zakazivanje" variant="primary" className="px-6 py-2.5">
            ZAKAŽI TERMIN
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Zatvori meni' : 'Otvori meni'}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center text-[#141416] hover:text-[#8A6A3E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5925F]"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobilna navigacija"
          className="lg:hidden max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-[#141416]/10 bg-white px-7 sm:px-10 pb-8 pt-4"
        >
          <div className="flex flex-col divide-y divide-[#141416]/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[50px] items-center text-sm font-medium tracking-[0.14em] uppercase text-[#141416] hover:text-[#8A6A3E] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-6">
            <Button
              href="#zakazivanje"
              variant="primary"
              onClick={handleLinkClick}
              className="w-full"
            >
              ZAKAŽI TERMIN
            </Button>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-[#141416]/10 pt-4 text-xs text-[#141416]/65">
            <span>Stepe Stepanovića 163, Banja Luka</span>
            <a
              href="tel:+38766455892"
              className="font-medium text-[#8A6A3E] tabular-nums"
            >
              066 455 892
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
