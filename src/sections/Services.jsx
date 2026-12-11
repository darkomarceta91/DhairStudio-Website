import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { useReveal } from '../hooks/useReveal';

export default function Services({ onSelectService }) {
  const { ref, isVisible } = useReveal();
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pointerStartX = useRef(null);
  const pointerStartY = useRef(null);
  const didDrag = useRef(false);
  const isHorizontalSwipe = useRef(null);

  const total = SERVICES.length;
  const activeService = SERVICES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handlePointerDown = (event) => {
    if (event.button !== undefined && event.button !== 0) {
      return;
    }
    pointerStartX.current = event.clientX;
    pointerStartY.current = event.clientY;
    didDrag.current = false;
    isHorizontalSwipe.current = null;
    setIsDragging(true);
    setDragOffset(0);
  };

  const handlePointerMove = (event) => {
    if (pointerStartX.current === null || pointerStartY.current === null) {
      return;
    }

    const deltaX = event.clientX - pointerStartX.current;
    const deltaY = event.clientY - pointerStartY.current;

    if (isHorizontalSwipe.current === null && (Math.abs(deltaX) > 6 || Math.abs(deltaY) > 6)) {
      isHorizontalSwipe.current = Math.abs(deltaX) >= Math.abs(deltaY);
      if (isHorizontalSwipe.current && !event.currentTarget.hasPointerCapture?.(event.pointerId)) {
        event.currentTarget.setPointerCapture?.(event.pointerId);
      }
    }

    if (isHorizontalSwipe.current) {
      if (Math.abs(deltaX) > 8) {
        didDrag.current = true;
      }
      const clampedOffset = Math.max(-140, Math.min(140, deltaX));
      setDragOffset(clampedOffset);
    }
  };

  const finishSwipe = (event) => {
    if (pointerStartX.current === null) {
      return;
    }

    const finalDeltaX =
      typeof event.clientX === 'number'
        ? event.clientX - pointerStartX.current
        : dragOffset;

    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (isHorizontalSwipe.current && finalDeltaX < -32) {
      handleNext();
    } else if (isHorizontalSwipe.current && finalDeltaX > 32) {
      handlePrev();
    }

    pointerStartX.current = null;
    pointerStartY.current = null;
    isHorizontalSwipe.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  return (
    <section
      id="usluge"
      className="overflow-x-hidden border-y border-[#C8A97E]/25 bg-[#FAF8F5] py-14 sm:py-24 lg:py-28 text-[#141416]"
    >
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-7 sm:px-10 lg:px-12 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-3 sm:gap-5 border-b border-[#C8A97E]/35 pb-5 sm:pb-9 md:flex-row md:items-end">
          <div className="max-w-2xl min-w-0">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#8A6A3E]">
              Luksuzni tretmani i njega
            </p>
            <h2
              className="mt-2.5 sm:mt-4 text-[clamp(1.85rem,4vw,3.35rem)] font-normal leading-[1.12] tracking-[-0.01em] text-[#141416]"
              style={{ textWrap: 'balance' }}
            >
              Usluge koje ističu vašu ljepotu.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-[1.65] text-[#141416]/76">
            Prevucite prstom lijevo ili desno po slikama za pregled balayage-a,
            pramenova, keratina, njege i svečanih frizura.
          </p>
        </div>

        {/* 3-Card Depth Carousel: 1 Front, 2 Behind with Live Touch/Pointer Swipe */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishSwipe}
          onPointerCancel={finishSwipe}
          className="relative mx-auto mt-6 sm:mt-12 w-full max-w-5xl overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
          aria-roledescription="carousel"
          aria-label="Luksuzne usluge salona"
        >
          <div className="relative h-[235px] sm:h-[360px] lg:h-[410px] w-full">
            {SERVICES.map((service, index) => {
              const offset = (index - activeIndex + total) % total;
              const isFront = offset === 0;
              const isRightBack = offset === 1;
              const isLeftBack = offset === total - 1;

              let positionClass =
                'left-1/2 -translate-x-1/2 scale-75 opacity-0 pointer-events-none z-0';

              if (isFront) {
                positionClass =
                  'left-1/2 -translate-x-1/2 w-[68%] sm:w-[56%] lg:w-[52%] scale-100 opacity-100 z-30 shadow-[0_20px_50px_rgba(20,20,22,0.18)] border-2 border-[#C8A97E]';
              } else if (isRightBack) {
                positionClass =
                  'left-[76%] sm:left-[75%] -translate-x-1/2 w-[54%] sm:w-[46%] lg:w-[42%] scale-[0.84] opacity-75 z-20 border border-[#C8A97E]/45';
              } else if (isLeftBack) {
                positionClass =
                  'left-[24%] sm:left-[25%] -translate-x-1/2 w-[54%] sm:w-[46%] lg:w-[42%] scale-[0.84] opacity-75 z-20 border border-[#C8A97E]/45';
              }

              const liveStyle = isFront
                ? {
                    transform: `translate3d(${dragOffset}px, 0, 0)`,
                  }
                : isRightBack || isLeftBack
                  ? {
                      transform: `translate3d(${dragOffset * 0.25}px, 0, 0)`,
                    }
                  : undefined;

              const handleCardClick = () => {
                if (didDrag.current) {
                  return;
                }
                if (isLeftBack) {
                  handlePrev();
                } else if (isRightBack) {
                  handleNext();
                }
              };

              return (
                <div
                  key={service.id}
                  onClick={handleCardClick}
                  style={liveStyle}
                  aria-hidden={!isFront && !isLeftBack && !isRightBack}
                  className={`absolute top-0 h-full overflow-hidden bg-[#EDE6DC] ${
                    isDragging
                      ? 'transition-none'
                      : 'transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]'
                  } ${positionClass}`}
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className={`h-full w-full object-cover pointer-events-none ${service.imagePosition}`}
                  />

                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
                      isFront
                        ? 'bg-gradient-to-t from-black/72 via-black/12 to-transparent opacity-85'
                        : 'bg-black/35'
                    }`}
                  />

                  {isFront && (
                    <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-6 pointer-events-none">
                      <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase text-[#DFC69E] tabular-nums">
                        {service.number} / 0{total}
                      </span>
                      <h3 className="mt-0.5 sm:mt-1 text-lg sm:text-3xl font-normal text-white leading-tight">
                        {service.name}
                      </h3>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Service Details Panel */}
        <div className="mx-auto mt-5 sm:mt-9 max-w-3xl border border-[#C8A97E]/35 bg-white p-5 sm:p-8 text-center">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#8A6A3E] tabular-nums">
            {activeService.number} · {activeService.name}
          </p>

          <p className="mx-auto mt-2.5 sm:mt-3 max-w-xl text-[14px] sm:text-base leading-[1.68] sm:leading-[1.75] text-[#141416]/82">
            {activeService.description}
          </p>

          <p className="mt-3 sm:mt-4 text-xs tracking-wide text-[#141416]/60">
            {activeService.priceNote}
          </p>

          <div className="mt-4 sm:mt-6">
            <button
              type="button"
              onClick={() => onSelectService(activeService.name)}
              className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 bg-[#141416] px-7 py-3 text-xs font-medium tracking-[0.14em] uppercase text-white hover:bg-[#C8A97E] hover:text-[#141416] transition-colors cursor-pointer"
            >
              <span>Pošalji upit za uslugu</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
