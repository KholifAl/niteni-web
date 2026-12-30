interface CilokIconProps {
  className?: string;
}

export function CilokIcon({ className = 'h-4 w-4' }: CilokIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Skewer ends outside the hollow cilok balls */}
      <path
        d="M3.5 20.5L8 16M20 4L21.2 2.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* 3 round hollow cilok balls */}
      <circle cx="9.5" cy="14.5" r="2.7" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="13.5" cy="10.5" r="2.7" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="17.5" cy="6.5" r="2.7" stroke="currentColor" strokeWidth="1.9" />
    </svg>
  );
}
