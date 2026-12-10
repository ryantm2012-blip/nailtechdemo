import React from 'react';

interface RoseEmblemProps {
  className?: string;
  petalColor?: string;
  strokeColor?: string;
  goldColor?: string;
}

/**
 * Lush Round Blooming Rose SVG — crafted with layered ruffled outer petals,
 * curved inner rose folds, spiral rose heart, and delicate gold leaves.
 * No circular donut ring: the flower silhouette itself forms a natural round rose.
 */
export const RoseBlossomSvg: React.FC<{
  className?: string;
  petalColor?: string;
  innerColor?: string;
  strokeColor?: string;
  goldColor?: string;
}> = ({
  className = 'w-full h-full',
  petalColor = '#C98F9A',
  innerColor = '#F6E5E7',
  strokeColor = '#572B3A',
  goldColor = '#D6B77B',
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Delicate tiny gold rose leaves tucked cleanly at the lower edges */}
    <path
      d="M17 55C11 55 8 51 10 47C14 47 18 50 19 54"
      fill={goldColor}
      fillOpacity="0.28"
      stroke={goldColor}
      strokeWidth="1.25"
      strokeLinejoin="round"
    />
    <path
      d="M63 55C69 55 72 51 70 47C66 47 62 50 61 54"
      fill={goldColor}
      fillOpacity="0.28"
      stroke={goldColor}
      strokeWidth="1.25"
      strokeLinejoin="round"
    />

    {/* Outer 5-lobe ruffled round rose silhouette */}
    <path
      d="M40 9C33.5 9 28.5 13 25.5 16.5C18.5 16 12.5 22 13.5 29.5C9.5 35.5 11.5 44.5 17.5 49C18 57 25.5 63 34 62.5C37.5 65 42.5 65 46 62.5C54.5 63 62 57 62.5 49C68.5 44.5 70.5 35.5 66.5 29.5C67.5 22 61.5 16 54.5 16.5C51.5 13 46.5 9 40 9Z"
      fill={petalColor}
      fillOpacity="0.34"
      stroke={strokeColor}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />

    {/* Sculpted outer curved petals overlapping gracefully */}
    <path
      d="M21 25C15 31 15 43 23 50C28 54 35 56 42 54"
      fill={innerColor}
      fillOpacity="0.35"
      stroke={strokeColor}
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <path
      d="M59 25C65 31 65 43 57 50C52 54 45 56 38 54"
      fill={innerColor}
      fillOpacity="0.28"
      stroke={strokeColor}
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <path
      d="M25 18C31 13 49 13 55 18C59 22 60 28 57 34"
      stroke={goldColor}
      strokeWidth="1.35"
      strokeLinecap="round"
    />

    {/* Mid rose cup petals */}
    <path
      d="M26 30C24 23 30 18 39 18C48 18 55 24 54 33C53 42 46 48 37 47C29 46 24 39 26 30Z"
      fill={petalColor}
      fillOpacity="0.45"
      stroke={strokeColor}
      strokeWidth="1.4"
      strokeLinejoin="round"
    />

    {/* Inner folded rose curl */}
    <path
      d="M32 37C29 33 30 26 36 24C42 22 48 26 48 32C48 38 43 42 37 41"
      stroke={goldColor}
      strokeWidth="1.5"
      strokeLinecap="round"
    />

    {/* Tight velvety rose spiral center */}
    <path
      d="M36 33C35 30 37.5 28 40 28.2C42.5 28.4 44 30.5 43.5 33C42.8 36 39.5 37.2 36.8 36C34 34.8 33.4 31.2 35.4 28.8"
      stroke={strokeColor}
      strokeWidth="1.55"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Secondary / Compact Stylised Rose Emblem with champagne-gold detailing.
 */
export const RoseEmblem: React.FC<RoseEmblemProps> = ({
  className = 'w-8 h-8',
  petalColor = '#C98F9A',
  strokeColor = '#572B3A',
  goldColor = '#D6B77B',
}) => (
  <RoseBlossomSvg
    className={className}
    petalColor={petalColor}
    strokeColor={strokeColor}
    goldColor={goldColor}
  />
);

interface PrimaryLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
  className?: string;
}

/**
 * Primary Brand Wordmark:
 * ROSÉ
 * SUGARCOAT STUDIO
 * where the 'O' in ROSÉ is seamlessly formed by a lush, round rose blossom.
 */
export const RoseWordmark: React.FC<PrimaryLogoProps> = ({
  variant = 'dark',
  compact = false,
  className = '',
}) => {
  const ink = variant === 'light' ? '#FFF9F3' : '#572B3A';
  const subInk = variant === 'light' ? '#E9D9CC' : '#33252A';
  const petal = variant === 'light' ? '#F6E5E7' : '#C98F9A';
  const inner = variant === 'light' ? '#C98F9A' : '#F6E5E7';
  const gold = '#D6B77B';

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <div
        className={`flex items-center font-editorial font-medium tracking-[0.18em] leading-none ${
          compact ? 'text-xl sm:text-2xl' : 'text-3xl sm:text-4xl'
        }`}
        style={{ color: ink }}
      >
        <span>R</span>
        <span
          className={`inline-flex items-center justify-center relative ${
            compact
              ? 'w-[1.22em] h-[1.22em] mx-[0.02em] -my-[0.08em]'
              : 'w-[1.24em] h-[1.24em] mx-[0.03em] -my-[0.08em]'
          }`}
          aria-label="O"
        >
          <RoseBlossomSvg
            petalColor={petal}
            innerColor={inner}
            strokeColor={ink}
            goldColor={gold}
          />
        </span>
        <span>SÉ</span>
      </div>
      <span
        className={`font-sans uppercase whitespace-nowrap ${
          compact
            ? 'text-[9px] tracking-[0.34em] mt-1 font-medium'
            : 'text-[11px] sm:text-xs tracking-[0.42em] mt-1.5 font-medium'
        }`}
        style={{ color: subInk }}
      >
        SUGARCOAT STUDIO
      </span>
    </div>
  );
};
