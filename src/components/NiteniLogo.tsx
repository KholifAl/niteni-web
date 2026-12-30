import logoWarna from '../assets/logo-warna.png';
import logoTextSvg from '../assets/logo-text.svg';

interface NiteniLogoProps {
  size?: number;
  withWordmark?: boolean;
  hideWordmarkOnMobile?: boolean;
  className?: string;
}

export function NiteniLogo({
  size = 34,
  withWordmark = false,
  hideWordmarkOnMobile = false,
  className = '',
}: NiteniLogoProps) {
  return (
    <div
      className={`inline-flex items-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        hideWordmarkOnMobile ? 'gap-0 md:gap-2.5' : 'gap-2.5'
      } ${className}`}
    >
      <img
        src={logoWarna}
        alt="Logo Niteni"
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="shrink-0 object-contain select-none"
        draggable={false}
      />
      {withWordmark && (
        <span
          className={`inline-flex overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            hideWordmarkOnMobile
              ? 'max-w-0 opacity-0 md:max-w-[120px] md:opacity-100'
              : 'max-w-[120px] opacity-100'
          }`}
        >
          <img
            src={logoTextSvg}
            alt="Niteni"
            style={{ height: Math.round(size * 0.56) }}
            className="w-auto shrink-0 object-contain select-none"
            draggable={false}
          />
        </span>
      )}
    </div>
  );
}
