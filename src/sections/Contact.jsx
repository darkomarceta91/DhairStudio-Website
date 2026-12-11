import { ArrowUpRight, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SALON_INFO } from '../data/services';
import { useReveal } from '../hooks/useReveal';

export default function Contact() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="kontakt"
      className="overflow-x-hidden bg-white py-14 sm:py-24 lg:py-28 text-[#141416]"
    >
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-7 sm:px-10 lg:px-12 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between min-w-0">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#8A6A3E]">
                Kontakt i lokacija
              </p>

              <h2
                className="mt-2.5 sm:mt-4 text-[clamp(1.85rem,4vw,3.35rem)] font-normal leading-[1.12] tracking-[-0.01em] text-[#141416]"
                style={{ textWrap: 'balance' }}
              >
                Posjetite nas.
              </h2>

              <div className="mt-4 sm:mt-6">
                <p className="font-editorial text-2xl sm:text-3xl text-[#141416]">
                  {SALON_INFO.name}
                </p>
                <p className="mt-0.5 text-sm font-medium tracking-wide text-[#8A6A3E]">
                  {SALON_INFO.owner}
                </p>
              </div>
            </div>

            <div className="mt-6 sm:mt-9 divide-y divide-[#C8A97E]/30 border-y border-[#C8A97E]/30">
              <div className="flex items-start gap-3.5 sm:gap-4 py-3.5 sm:py-4.5">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#B5925F]"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#141416]/50">
                    Adresa
                  </p>
                  <p className="mt-0.5 sm:mt-1 text-[15px] sm:text-base text-[#141416]">
                    {SALON_INFO.address}
                  </p>
                  <p className="text-xs sm:text-sm text-[#141416]/70">
                    {SALON_INFO.city}, {SALON_INFO.country}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 sm:gap-4 py-3.5 sm:py-4.5">
                <Phone
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#B5925F]"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#141416]/50">
                    Telefon
                  </p>
                  <a
                    href={SALON_INFO.phoneHref}
                    className="mt-0.5 sm:mt-1 inline-block text-[15px] sm:text-base text-[#141416] hover:text-[#9A7848] transition-colors tabular-nums"
                  >
                    {SALON_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 sm:gap-4 py-3.5 sm:py-4.5">
                <Mail
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#B5925F]"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#141416]/50">
                    Email
                  </p>
                  <a
                    href={`mailto:${SALON_INFO.email}`}
                    className="mt-0.5 sm:mt-1 inline-block break-all text-[15px] sm:text-base text-[#141416] hover:text-[#9A7848] transition-colors"
                  >
                    {SALON_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 sm:gap-4 py-3.5 sm:py-4.5">
                <Instagram
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#B5925F]"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#141416]/50">
                    Instagram
                  </p>
                  <a
                    href={SALON_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 sm:mt-1 inline-block text-[15px] sm:text-base text-[#141416] hover:text-[#9A7848] transition-colors"
                  >
                    {SALON_INFO.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              <a
                href={SALON_INFO.phoneHref}
                className="col-span-2 sm:col-span-1 inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 bg-[#141416] px-5 sm:px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-white hover:bg-[#B5925F] hover:text-[#141416] transition-colors shrink-0"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>Pozovite salon</span>
              </a>

              <a
                href={`https://wa.me/${SALON_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 border border-[#141416]/25 px-4 sm:px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#141416] hover:border-[#B5925F] hover:bg-[#FAF8F5] transition-colors shrink-0"
              >
                <MessageCircle className="h-4 w-4 text-[#B5925F] shrink-0" />
                <span>WhatsApp</span>
              </a>

              <a
                href={`mailto:${SALON_INFO.email}`}
                className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 border border-[#141416]/25 px-4 sm:px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#141416] hover:border-[#B5925F] hover:bg-[#FAF8F5] transition-colors shrink-0"
              >
                <Mail className="h-4 w-4 text-[#B5925F] shrink-0" />
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <div className="relative flex h-full min-h-[240px] sm:min-h-[360px] flex-col justify-between overflow-hidden border border-[#C8A97E]/40 bg-[#141416] p-6 sm:p-10 text-[#F7F4EF]">
              <svg
                aria-hidden="true"
                viewBox="0 0 400 300"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
                preserveAspectRatio="xMidYMid slice"
              >
                <path
                  d="M0 80 H400 M0 160 H400 M0 240 H400 M90 0 V300 M210 0 V300 M320 0 V300"
                  stroke="#C8A97E"
                  strokeWidth="0.6"
                  fill="none"
                />
                <path
                  d="M40 280 C120 200, 240 150, 380 45"
                  stroke="#C8A97E"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                  fill="none"
                />
                <circle
                  cx="210"
                  cy="160"
                  r="42"
                  stroke="#C8A97E"
                  strokeWidth="0.8"
                  fill="none"
                />
              </svg>

              <div className="relative z-10">
                <p className="text-[11px] sm:text-xs font-medium tracking-[0.2em] uppercase text-[#C8A97E]">
                  Uputstva za dolazak
                </p>
                <h3 className="mt-2 sm:mt-3 text-2xl sm:text-4xl font-normal text-[#F7F4EF]">
                  {SALON_INFO.address}
                </h3>
                <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-[#F7F4EF]/70">
                  {SALON_INFO.city}, {SALON_INFO.country}
                </p>
              </div>

              <div className="relative z-10 mt-6 sm:mt-12 border-t border-white/10 pt-5 sm:pt-8">
                <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#F7F4EF]/75">
                  Pronađite najbržu rutu do našeg salona u Banjoj Luci putem
                  Google Maps navigacije.
                </p>

                <a
                  href={SALON_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 sm:mt-6 inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2.5 bg-[#C8A97E] px-5 sm:px-6 py-3 text-xs font-medium tracking-[0.14em] sm:tracking-[0.16em] uppercase text-[#141416] hover:bg-[#DFC69E] transition-colors shrink-0"
                >
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span>Otvori na Google Maps</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
