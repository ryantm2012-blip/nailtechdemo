import React from 'react';

interface AmbientMotionLayerProps {
  tone?: 'light' | 'dark';
  density?: 'subtle' | 'editorial';
}

const PETALS = [
  { left: '5%', delay: '0s', duration: '21s', reverse: false, size: 68 },
  { left: '24%', delay: '4.5s', duration: '24s', reverse: true, size: 54 },
  { left: '58%', delay: '2s', duration: '20s', reverse: false, size: 74 },
  { left: '83%', delay: '6.5s', duration: '25s', reverse: true, size: 60 },
  { left: '41%', delay: '9.5s', duration: '23s', reverse: false, size: 52 },
];

const LIPS = [
  { left: '14%', delay: '1.5s', duration: '25s', size: 54, variant: 'rose' as const },
  { left: '68%', delay: '7.5s', duration: '28s', size: 62, variant: 'burgundy' as const },
  { left: '91%', delay: '4s', duration: '24s', size: 48, variant: 'rose' as const },
];

const SPARKLES = [
  { left: '14%', top: '22%', delay: '0.4s', size: 4.5 },
  { left: '37%', top: '68%', delay: '1.8s', size: 3.5 },
  { left: '72%', top: '31%', delay: '0.9s', size: 4.5 },
  { left: '89%', top: '74%', delay: '2.4s', size: 4 },
  { left: '52%', top: '16%', delay: '1.3s', size: 3.5 },
];

export const AmbientMotionLayer: React.FC<AmbientMotionLayerProps> = ({
  tone = 'light',
  density = 'subtle',
}) => {
  const petalFill = '#C98F9A';
  const petalStroke = '#D6B77B';
  const activePetals = density === 'editorial' ? PETALS : PETALS.slice(0, 3);
  const activeLips = density === 'editorial' ? LIPS : LIPS.slice(0, 2);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Soft radial champagne-rose ambient glow */}
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-35"
        style={{
          background:
            tone === 'dark'
              ? 'radial-gradient(circle, rgba(214, 183, 123, 0.16) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(201, 143, 154, 0.22) 0%, transparent 72%)',
        }}
      />

      {/* Delicate rotating botanical motif */}
      <svg
        viewBox="0 0 180 180"
        fill="none"
        className="hidden lg:block absolute -bottom-16 -left-16 w-72 h-72 opacity-20 animate-rose-halo"
      >
        <circle
          cx="90"
          cy="90"
          r="76"
          stroke={petalStroke}
          strokeWidth="0.7"
          strokeDasharray="4 6"
        />
        <path
          d="M90 32C70 32 54 48 54 68C54 89 70 105 90 105C110 105 126 89 126 68C126 48 110 32 90 32Z"
          stroke={petalStroke}
          strokeWidth="0.8"
        />
        <path
          d="M62 66C62 50 75 40 90 40C105 40 118 50 118 66C118 82 105 94 90 94"
          stroke={petalFill}
          strokeWidth="0.8"
        />
      </svg>

      {/* Larger Slowly Floating Rose Petals */}
      {activePetals.map((p, idx) => (
        <svg
          key={`petal-${idx}`}
          viewBox="0 0 64 64"
          className={`absolute -top-16 ${
            p.reverse ? 'animate-petal-reverse' : 'animate-petal-slow'
          }`}
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: p.delay,
            animationDuration: p.duration,
            opacity: tone === 'dark' ? 0.36 : 0.42,
          }}
        >
          <path
            d="M32 5C17 11 9 26 14 43C18 55 32 60 45 51C56 43 51 17 32 5Z"
            fill={petalFill}
            fillOpacity={tone === 'dark' ? 0.4 : 0.34}
            stroke={petalStroke}
            strokeOpacity="0.6"
            strokeWidth="1.1"
          />
          <path
            d="M31 12C27 25 26 38 33 50"
            stroke={tone === 'dark' ? '#FFF9F3' : '#572B3A'}
            strokeOpacity="0.22"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </svg>
      ))}

      {/* Floating Glossy Parisian Lip Icons */}
      {activeLips.map((lip, idx) => {
        const upperFill =
          tone === 'dark'
            ? '#C98F9A'
            : lip.variant === 'burgundy'
            ? '#572B3A'
            : '#C98F9A';
        const lowerFill =
          tone === 'dark'
            ? '#F6E5E7'
            : lip.variant === 'burgundy'
            ? '#C98F9A'
            : '#572B3A';

        return (
          <svg
            key={`lip-${idx}`}
            viewBox="0 0 72 44"
            className="absolute bottom-0 animate-lip-float"
            style={{
              left: lip.left,
              width: `${lip.size}px`,
              height: 'auto',
              animationDelay: lip.delay,
              animationDuration: lip.duration,
              opacity: tone === 'dark' ? 0.32 : 0.28,
            }}
          >
            {/* Upper Lip with Cupid's Bow */}
            <path
              d="M6 21C14 13 23 8 30 13C33 15 35 16 36 16C37 16 39 15 42 13C49 8 58 13 66 21C58 23 50 22 36 22C22 22 14 23 6 21Z"
              fill={upperFill}
              fillOpacity="0.48"
              stroke="#D6B77B"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
            {/* Lower Lip */}
            <path
              d="M8 22C18 35 28 38 36 38C44 38 54 35 64 22C52 24 43 25 36 25C29 25 20 24 8 22Z"
              fill={lowerFill}
              fillOpacity="0.34"
              stroke="#D6B77B"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
            {/* Subtle Gloss Highlight */}
            <path
              d="M24 31C30 33.5 39 33.5 47 30.5"
              stroke="#FFF9F3"
              strokeOpacity="0.7"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>
        );
      })}

      {/* Subtle champagne-gold motes */}
      {SPARKLES.map((s, idx) => (
        <span
          key={`sp-${idx}`}
          className="absolute rounded-full bg-[#D6B77B] animate-champagne-drift"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  );
};
