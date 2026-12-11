import { ArrowRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const STUDIO_PRINCIPLES = [
  {
    title: 'Individualni pristup',
    detail: 'Svaki susret započinje pažljivim razgovorom i procjenom vaše kose.',
  },
  {
    title: 'Posvećenost detaljima',
    detail: 'Od precizne linije šišanja do završnog sjaja, svaki korak ima svoju svrhu.',
  },
  {
    title: 'Ugodan ambijent',
    detail: 'Miran i elegantan prostor u Banjoj Luci osmišljen za vaš trenutak opuštanja.',
  },
];

export default function About() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="o-salonu"
      className="overflow-x-hidden bg-white py-14 sm:py-24 lg:py-28 text-[#141416]"
    >
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-7 sm:px-10 lg:px-12 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-stretch gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 min-w-0">
            <div className="relative h-full overflow-hidden border border-[#C8A97E]/30 bg-[#FAF8F5] p-2 sm:p-3">
              <img
                src="/src/assets/images/about_salon_interior_1797003344480.jpg"
                alt="Enterijer luksuznog frizerskog salona D’Hair Studio BL u Banjoj Luci"
                referrerPolicy="no-referrer"
                className="aspect-[16/11] sm:aspect-[4/3] w-full object-cover object-[72%_40%] lg:aspect-auto lg:h-full"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7 lg:py-4 min-w-0">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#8A6A3E]">
              O salonu <span aria-hidden="true" className="mx-2 text-[#141416]/30">·</span> Dragana Marčeta
            </p>

            <h2
              className="mt-3 sm:mt-4 text-[clamp(1.9rem,4vw,3.35rem)] font-normal leading-[1.12] tracking-[-0.01em] text-[#141416]"
              style={{ textWrap: 'balance' }}
            >
              Vaša kosa. Naša strast.
            </h2>

            <div className="mt-4 sm:mt-7 space-y-3.5 sm:space-y-5 text-[15px] sm:text-[17px] leading-[1.72] sm:leading-[1.8] text-[#141416]/82 max-w-2xl">
              <p>
                U D’Hair Studio BL vjerujemo da je lijepa kosa više od frizure. To je
                osjećaj samopouzdanja, stila i zadovoljstva. Svakom klijentu
                pristupamo individualno, uz pažnju posvećenu detaljima i željama.
              </p>
              <p>
                Pod vođstvom Dragane Marčete, studio u Banjoj Luci njeguje mirnu,
                profinjenu atmosferu u kojoj se savremene tehnike oblikovanja i
                koloracije spajaju sa iskrenom brigom o zdravlju vaše kose.
              </p>
            </div>

            <div className="mt-6 sm:mt-9 grid grid-cols-1 gap-4 sm:gap-6 border-t border-[#C8A97E]/35 pt-5 sm:pt-8 sm:grid-cols-3">
              {STUDIO_PRINCIPLES.map((item) => (
                <div key={item.title} className="min-w-0">
                  <h3 className="font-sans text-[13px] sm:text-sm font-semibold tracking-wide text-[#141416]">
                    {item.title}
                  </h3>
                  <p className="mt-1 sm:mt-2 text-[13px] leading-relaxed text-[#141416]/72">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 sm:mt-9">
              <a
                href="#usluge"
                className="group inline-flex min-h-[40px] items-center gap-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#141416] hover:text-[#8A6A3E] transition-colors"
              >
                <span>Istražite naše usluge</span>
                <ArrowRight className="h-4 w-4 text-[#B5925F] transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
