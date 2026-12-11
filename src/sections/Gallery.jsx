import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Instagram, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS, SALON_INFO } from '../data/services';
import { useReveal } from '../hooks/useReveal';

const FILTERS = [
  { id: 'sve', label: 'Sve' },
  { id: 'Balayage i boja', label: 'Balayage i boja' },
  { id: 'Keratin i njega', label: 'Keratin i njega' },
  { id: 'Stilizovanje', label: 'Stilizovanje' },
  { id: 'Svečane frizure', label: 'Svečane frizure' },
];

export default function Gallery() {
  const { ref, isVisible } = useReveal();
  const [activeFilter, setActiveFilter] = useState('sve');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredItems =
    activeFilter === 'sve'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (selectedIndex === null) {
      return;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, filteredItems.length]);

  const activeItem =
    selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <section
      id="galerija"
      className="overflow-x-hidden bg-white py-14 sm:py-24 lg:py-28 text-[#141416]"
    >
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-7 sm:px-10 lg:px-12 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-4 sm:gap-8 border-b border-[#C8A97E]/35 pb-5 sm:pb-9 lg:flex-row lg:items-end">
          <div className="max-w-2xl min-w-0">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#8A6A3E]">
              Galerija radova
            </p>
            <h2
              className="mt-2.5 sm:mt-4 text-[clamp(1.85rem,4vw,3.35rem)] font-normal leading-[1.12] tracking-[-0.01em] text-[#141416]"
              style={{ textWrap: 'balance' }}
            >
              Inspiracija za vaš sljedeći izgled.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter galerije"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(filter.id);
                    setSelectedIndex(null);
                  }}
                  className={`min-h-[36px] sm:min-h-[40px] px-3 sm:px-4 py-1.5 sm:py-2 text-[10.5px] sm:text-xs font-medium tracking-[0.09em] sm:tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5925F] ${
                    isActive
                      ? 'bg-[#141416] text-white'
                      : 'border border-[#C8A97E]/35 bg-[#FAF8F5] text-[#141416]/82 hover:border-[#B5925F] hover:text-[#141416]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`mt-7 sm:mt-11 grid gap-3 sm:gap-6 ${
            activeFilter === 'sve'
              ? 'grid-cols-2 md:grid-cols-12 md:auto-rows-[280px]'
              : 'grid-cols-2'
          }`}
        >
          {filteredItems.map((item, index) => {
            const isFullWidthMobile =
              activeFilter === 'sve' &&
              (index === 0 || index === filteredItems.length - 1);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Prikaži fotografiju: ${item.title}`}
                className={`group relative w-full min-w-0 min-h-0 overflow-hidden border border-[#C8A97E]/25 bg-[#FAF8F5] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5925F] ${
                  activeFilter === 'sve'
                    ? `${
                        isFullWidthMobile
                          ? 'col-span-2 aspect-[16/9]'
                          : 'col-span-1 aspect-[4/3]'
                      } ${item.spanClass} md:aspect-auto md:h-full`
                    : 'col-span-2 sm:col-span-1 aspect-[4/3]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/15 to-transparent opacity-78 transition-opacity duration-300 group-hover:opacity-90"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-6">
                  <div className="min-w-0">
                    <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] sm:tracking-[0.18em] uppercase text-[#DFC69E] truncate">
                      {item.category}
                    </p>
                    <h3 className="mt-0.5 sm:mt-1.5 text-[13px] sm:text-xl lg:text-2xl font-normal leading-snug text-white">
                      {item.title}
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#C8A97E]/60 bg-black/40 text-white transition-all duration-200 group-hover:bg-[#C8A97E] group-hover:text-[#141416]"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-8 sm:mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#C8A97E]/30 pt-6 sm:pt-8 sm:flex-row sm:items-center">
          <p className="text-sm leading-[1.7] text-[#141416]/76">
            Pogledajte još svakodnevnih radova i transformacija direktno na
            našem Instagram profilu.
          </p>
          <a
            href={SALON_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2.5 border border-[#141416] bg-[#141416] px-6 py-3 text-xs font-medium tracking-[0.14em] sm:tracking-[0.16em] uppercase text-white hover:bg-[#C8A97E] hover:border-[#C8A97E] hover:text-[#141416] transition-colors shrink-0"
          >
            <Instagram className="h-4 w-4 shrink-0" />
            <span>Pratite {SALON_INFO.instagramHandle}</span>
          </a>
        </div>
      </div>

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141416]/90 p-4 sm:p-8 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col bg-white border border-[#C8A97E]/40"
          >
            <div className="flex items-center justify-between border-b border-[#141416]/10 px-4 py-3 sm:px-6 sm:py-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9A7848]">
                  {activeItem.category}
                </p>
                <h3 className="mt-0.5 text-lg sm:text-2xl font-normal text-[#141416]">
                  {activeItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Zatvori prikaz"
                className="inline-flex h-11 w-11 items-center justify-center text-[#141416]/75 hover:text-[#9A7848] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5925F]"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="relative flex items-center justify-center overflow-hidden bg-[#FAF8F5]">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label="Prethodna fotografija"
                    className="absolute left-3 sm:left-5 inline-flex h-11 w-11 items-center justify-center border border-[#C8A97E]/50 bg-white/90 text-[#141416] hover:bg-[#141416] hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex + 1) % filteredItems.length
                      )
                    }
                    aria-label="Sljedeća fotografija"
                    className="absolute right-3 sm:right-5 inline-flex h-11 w-11 items-center justify-center border border-[#C8A97E]/50 bg-white/90 text-[#141416] hover:bg-[#141416] hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
