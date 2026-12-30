export interface PhoneScreenSlide {
  id: string;
  src: string;
  alt: string;
}

interface PhoneMockupProps {
  src: string;
  alt: string;
  slides?: PhoneScreenSlide[];
  activeSlideId?: string;
  className?: string;
  compact?: boolean;
}

export function PhoneMockup({
  src,
  alt,
  slides,
  activeSlideId,
  className = '',
  compact = false,
}: PhoneMockupProps) {
  return (
    <div
      className={`relative bg-[#1D1417] shadow-[0_34px_75px_-22px_rgba(74,9,27,0.42),0_12px_28px_-12px_rgba(31,18,22,0.22)] ring-1 ring-white/20 ${
        compact
          ? 'rounded-[1.5rem] p-[5px]'
          : 'rounded-[2rem] p-[6.5px] sm:rounded-[2.5rem] sm:p-[8.5px]'
      } ${className}`}
    >
      {/* Subtle outer side buttons */}
      <span
        aria-hidden="true"
        className={`absolute -right-[2.5px] w-[3px] rounded-r-sm bg-[#2E2125] ${
          compact ? 'top-14 h-7' : 'top-16 h-9 sm:top-24 sm:h-12'
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute -left-[2.5px] w-[3px] rounded-l-sm bg-[#2E2125] ${
          compact ? 'top-11 h-5' : 'top-14 h-6 sm:top-20 sm:h-8'
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute -left-[2.5px] w-[3px] rounded-l-sm bg-[#2E2125] ${
          compact ? 'top-[4.4rem] h-7' : 'top-[5.5rem] h-9 sm:top-32 sm:h-12'
        }`}
      />

      <div
        className={`relative overflow-hidden bg-canvas aspect-[640/1386] ${
          compact
            ? 'rounded-[1.18rem]'
            : 'rounded-[1.6rem] sm:rounded-[2rem]'
        }`}
      >
        {/* Subtle punch-hole camera */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 rounded-full bg-[#120C0E] ring-1 ring-white/10 ${
            compact
              ? 'top-1.5 h-2 w-2'
              : 'top-2 h-2.5 w-2.5 sm:top-2.5 sm:h-3 sm:w-3'
          }`}
        />
        {slides && slides.length > 0 ? (
          slides.map((slide) => {
            const isActive = slide.id === activeSlideId;
            return (
              <img
                key={slide.id}
                src={slide.src}
                alt={isActive ? slide.alt : ''}
                aria-hidden={!isActive}
                loading="eager"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover object-top select-none transition-opacity duration-150 ease-out motion-reduce:transition-none ${
                  isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
                draggable={false}
              />
            );
          })
        ) : (
          <img
            src={src}
            alt={alt}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-top select-none"
            draggable={false}
          />
        )}
        {/* Subtle diagonal glass sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.06] to-white/[0.14]"
        />
      </div>
    </div>
  );
}
