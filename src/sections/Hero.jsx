import Button from '../components/Button';

export default function Hero() {
  return (
    <section
      id="pocetna"
      className="relative flex min-h-[100svh] items-end sm:items-center overflow-hidden bg-[#FAF8F5] pt-24 pb-10 sm:pt-32 sm:pb-20"
    >
      <div className="absolute inset-0">
        <img
          src="/src/assets/images/hero_white_gold_hair_1797004094581.jpg"
          alt="Profesionalno stilizovana sjajna kosa u bijelo-zlatnom ambijentu D’Hair Studio BL"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[68%_12%] sm:object-center"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/95 via-[#FAF8F5]/78 to-[#FAF8F5]/15"
        />
        <div
          aria-hidden="true"
          className="sm:hidden absolute inset-0 bg-gradient-to-t from-[#FAF8F5] via-[#FAF8F5]/88 via-45% to-[#FAF8F5]/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-white/55 via-transparent to-[#FAF8F5]/65 sm:from-white/35 sm:to-[#FAF8F5]/80"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-7 sm:px-10 lg:px-12">
        <div className="max-w-xl sm:max-w-2xl">
          <p className="animate-hero-enter text-[11px] sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-[#8A6A3E]">
            D’Hair Studio BL <span aria-hidden="true" className="mx-1.5 sm:mx-2 text-[#141416]/30">·</span> Banja Luka
          </p>

          <h1
            className="animate-hero-enter-delay-1 mt-3 sm:mt-5 text-[clamp(2.2rem,8.5vw,4.75rem)] font-normal leading-[1.06] tracking-[-0.01em] text-[#141416]"
            style={{ textWrap: 'balance' }}
          >
            Ljepota počinje u detaljima.
          </h1>

          <p className="animate-hero-enter-delay-2 mt-4 sm:mt-6 max-w-lg text-[15px] sm:text-lg leading-[1.7] text-[#141416]/85 font-normal">
            Mjesto gdje kosa dobija posebnu pažnju, a svaki stil svoju priču.
          </p>

          <div className="animate-hero-enter-delay-2 mt-6 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <Button href="#zakazivanje" variant="primary" className="w-full sm:w-auto">
              Zakaži termin
            </Button>
            <Button href="#o-salonu" variant="outlineDark" className="w-full sm:w-auto">
              Istraži salon
            </Button>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8A97E]/60 to-transparent"
      />
    </section>
  );
}
