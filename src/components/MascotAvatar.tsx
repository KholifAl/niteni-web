import { motion } from 'framer-motion';

export type MascotExpression = 'happy' | 'excited' | 'wink' | 'cozy' | 'surprised';

export const MASCOT_EXPRESSIONS: MascotExpression[] = [
  'happy',
  'excited',
  'wink',
  'cozy',
  'surprised',
];

interface MascotAvatarProps {
  expression: MascotExpression;
  size?: number;
  eyeOffsetX?: number;
  eyeOffsetY?: number;
  isBlinking?: boolean;
}

export function MascotAvatar({
  expression,
  size = 86,
  eyeOffsetX = 0,
  eyeOffsetY = 0,
  isBlinking = false,
}: MascotAvatarProps) {
  const starSpin = expression === 'surprised' ? 180 : expression === 'excited' ? 90 : 0;

  return (
    <svg
      width={size}
      height={Math.round(size * 0.95)}
      viewBox="0 0 220 210"
      fill="none"
      aria-hidden="true"
      className="block overflow-visible drop-shadow-[0_12px_18px_rgba(126,25,55,0.22)] select-none"
    >
      <defs>
        <linearGradient
          id="niteni-mascot-body"
          x1="110"
          y1="7"
          x2="110"
          y2="204"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFE2C2" />
          <stop offset="50%" stopColor="#F9B97B" />
          <stop offset="100%" stopColor="#F6A25C" />
        </linearGradient>
      </defs>

      {/* Left maroon floating dot */}
      <motion.circle
        cx="26"
        cy="54"
        r="6.5"
        fill="#B86473"
        animate={{ scale: expression === 'excited' ? [1, 1.35, 1] : 1 }}
        transition={{ duration: 0.45 }}
      />

      {/* Right 4-point maroon sparkle star */}
      <motion.g
        style={{ transformOrigin: '193px 44px' }}
        animate={{
          rotate: starSpin,
          scale: expression === 'excited' || expression === 'surprised' ? 1.2 : 1,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      >
        <path
          d="M193 26L197.8 39.2L211 44L197.8 48.8L193 62L188.2 48.8L175 44L188.2 39.2L193 26Z"
          fill="#C8727F"
        />
      </motion.g>

      {/* Golden-peach plump 5-petal flower Niteni body */}
      <g fill="url(#niteni-mascot-body)">
        <circle cx="110" cy="121" r="74" />
        <circle cx="110" cy="51" r="44" />
        <circle cx="59" cy="98" r="52" />
        <circle cx="161" cy="98" r="52" />
        <circle cx="61" cy="150" r="51" />
        <circle cx="159" cy="150" r="51" />
      </g>

      {/* Soft cream highlight on top bump */}
      <ellipse cx="110" cy="44" rx="22" ry="12" fill="#FFF0DC" opacity="0.72" />

      {/* Rosy cheeks */}
      <ellipse
        cx="59"
        cy="134"
        rx={expression === 'excited' ? 16.5 : 14.5}
        ry={expression === 'excited' ? 9.5 : 8}
        fill="#DB7658"
        opacity={expression === 'excited' || expression === 'cozy' ? 0.92 : 0.78}
      />
      <ellipse
        cx="161"
        cy="134"
        rx={expression === 'excited' ? 16.5 : 14.5}
        ry={expression === 'excited' ? 9.5 : 8}
        fill="#DB7658"
        opacity={expression === 'excited' || expression === 'cozy' ? 0.92 : 0.78}
      />

      {/* Facial expressions (eye group subtly follows desktop cursor) */}
      <g transform={`translate(${eyeOffsetX}, ${eyeOffsetY})`}>
        {expression === 'happy' && (
          <>
            {isBlinking ? (
              <>
                <path
                  d="M69 112 Q80 118 91 112"
                  stroke="#260611"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M129 112 Q140 118 151 112"
                  stroke="#260611"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                />
              </>
            ) : (
              <>
                <circle cx="80" cy="111" r="11.5" fill="#260611" />
                <circle cx="76" cy="106.5" r="4" fill="#FFFFFF" />
                <circle cx="140" cy="111" r="11.5" fill="#260611" />
                <circle cx="136" cy="106.5" r="4" fill="#FFFFFF" />
              </>
            )}
            <path
              d="M93 136 Q110 156 127 136"
              stroke="#260611"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
            />
          </>
        )}

        {expression === 'excited' && (
          <>
            {/* Starry excited eyes */}
            <path
              d="M80 95 L84.2 106.8 L96 111 L84.2 115.2 L80 127 L75.8 115.2 L64 111 L75.8 106.8 Z"
              fill="#260611"
            />
            <circle cx="80" cy="111" r="2.6" fill="#FFE2C2" />
            <path
              d="M140 95 L144.2 106.8 L156 111 L144.2 115.2 L140 127 L135.8 115.2 L124 111 L135.8 106.8 Z"
              fill="#260611"
            />
            <circle cx="140" cy="111" r="2.6" fill="#FFE2C2" />
            {/* Joyful open D-smile */}
            <path
              d="M90 135 H130 C130 152 121 159 110 159 C99 159 90 152 90 135 Z"
              fill="#260611"
            />
            <ellipse cx="110" cy="151" rx="9" ry="5.5" fill="#E35839" />
          </>
        )}

        {expression === 'wink' && (
          <>
            <circle cx="80" cy="111" r="11.5" fill="#260611" />
            <circle cx="76" cy="106.5" r="4" fill="#FFFFFF" />
            <path
              d="M128 113 Q140 101 152 113"
              stroke="#260611"
              strokeWidth="6.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M95 139 Q111 152 126 135"
              stroke="#260611"
              strokeWidth="6.5"
              strokeLinecap="round"
              fill="none"
            />
          </>
        )}

        {expression === 'cozy' && (
          <>
            <path
              d="M68 115 Q80 99 92 115"
              stroke="#260611"
              strokeWidth="6.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M128 115 Q140 99 152 115"
              stroke="#260611"
              strokeWidth="6.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M92 138 Q101 150 110 139 Q119 150 128 138"
              stroke="#260611"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </>
        )}

        {expression === 'surprised' && (
          <>
            <circle cx="80" cy="110" r="13.5" fill="#260611" />
            <circle cx="75.5" cy="105" r="4.6" fill="#FFFFFF" />
            <circle cx="84.5" cy="115" r="2.2" fill="#FFFFFF" />
            <circle cx="140" cy="110" r="13.5" fill="#260611" />
            <circle cx="135.5" cy="105" r="4.6" fill="#FFFFFF" />
            <circle cx="144.5" cy="115" r="2.2" fill="#FFFFFF" />
            <ellipse cx="110" cy="144" rx="8" ry="10" fill="#260611" />
          </>
        )}
      </g>
    </svg>
  );
}
