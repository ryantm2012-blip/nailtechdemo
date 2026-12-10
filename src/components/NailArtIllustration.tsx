import React from 'react';
import type { NailShapeOption } from '../config/studioConfig';

interface NailArtIllustrationProps {
  shape?: NailShapeOption;
  backdrop: string;
  accentColor: string;
  nailBase: string;
  nailTip?: string;
  styleVariant: string;
  plateLabel?: string;
  className?: string;
}

function getNailPath(shape: NailShapeOption): string {
  switch (shape) {
    case 'Stiletto':
      return 'M 22 108 C 22 72, 24 46, 36 16 C 48 46, 50 72, 50 108 C 50 116, 44 122, 36 122 C 28 122, 22 116, 22 108 Z';
    case 'Coffin':
      return 'M 21 108 L 25 22 C 25 18, 28 16, 36 16 C 44 16, 47 18, 47 22 L 51 108 C 51 116, 44 122, 36 122 C 28 122, 21 116, 21 108 Z';
    case 'Square':
      return 'M 21 108 L 22 24 C 22 18, 26 16, 36 16 C 46 16, 50 18, 50 24 L 51 108 C 51 116, 44 122, 36 122 C 28 122, 21 116, 21 108 Z';
    case 'Oval':
      return 'M 21 108 L 22 44 C 22 24, 28 16, 36 16 C 44 16, 50 24, 50 44 L 51 108 C 51 116, 44 122, 36 122 C 28 122, 21 116, 21 108 Z';
    case 'Almond':
    default:
      return 'M 21 108 C 21 72, 23 36, 36 15 C 49 36, 51 72, 51 108 C 51 116, 44 122, 36 122 C 28 122, 21 116, 21 108 Z';
  }
}

export const NailArtIllustration: React.FC<NailArtIllustrationProps> = ({
  shape = 'Almond',
  backdrop,
  accentColor,
  nailBase,
  nailTip = '#FFFFFF',
  styleVariant,
  plateLabel,
  className = '',
}) => {
  const isDarkBackdrop =
    backdrop.toLowerCase() === '#572b3a' || backdrop.toLowerCase() === '#33252a';
  const uid = React.useId().replace(/:/g, '');
  const nailPath = getNailPath(shape);

  const isChrome =
    styleVariant.includes('chrome') ||
    styleVariant.includes('glaze') ||
    styleVariant.includes('opal') ||
    styleVariant.includes('pearl');

  const isFrench =
    styleVariant === 'classic-french' ||
    styleVariant === 'micro-french' ||
    styleVariant === 'pink-french';

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex items-center justify-center select-none ${className}`}
      style={{ backgroundColor: backdrop }}
    >
      {/* Subtle Studio Silk & Shadow Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDarkBackdrop
            ? 'radial-gradient(circle at 30% 25%, rgba(214,183,123,0.16) 0%, transparent 62%)'
            : 'radial-gradient(circle at 32% 22%, rgba(255,255,255,0.65) 0%, transparent 62%)',
        }}
      />

      {/* Fine Champagne Architectural Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border"
        style={{
          borderColor: isDarkBackdrop ? 'rgba(214, 183, 123, 0.28)' : 'rgba(87, 43, 58, 0.14)',
        }}
      />

      {/* Editorial Plate Caption */}
      {plateLabel && (
        <span
          className="absolute top-5 left-6 text-[10px] tracking-[0.26em] uppercase font-medium"
          style={{ color: isDarkBackdrop ? '#D6B77B' : '#572B3A' }}
        >
          {plateLabel}
        </span>
      )}

      {/* Bespoke Nail Trio Showcase */}
      <svg
        viewBox="0 0 260 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[82%] max-w-[260px] h-auto drop-shadow-[0_14px_24px_rgba(51,37,42,0.16)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`grad-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isChrome ? 0.85 : 0.4} />
            <stop offset="38%" stopColor={nailBase} stopOpacity="1" />
            <stop offset="100%" stopColor={nailBase} stopOpacity="0.92" />
          </linearGradient>

          <linearGradient id={`sheen-${uid}`} x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.58" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0.22" />
          </linearGradient>

          <clipPath id={`clip-${uid}`}>
            <path d={nailPath} />
          </clipPath>
        </defs>

        {/* Subtle Botanical Rose Halo Behind Nails */}
        <circle
          cx="130"
          cy="112"
          r="78"
          stroke={accentColor}
          strokeOpacity="0.32"
          strokeWidth="0.9"
          strokeDasharray="3 5"
        />

        {/* Render 3 gracefully fanned nails */}
        {[
          { tx: 40, ty: 44, rot: -10, scale: 0.9 },
          { tx: 94, ty: 26, rot: 0, scale: 1.02 },
          { tx: 152, ty: 44, rot: 10, scale: 0.9 },
        ].map((item, idx) => (
          <g
            key={idx}
            transform={`translate(${item.tx}, ${item.ty}) rotate(${item.rot} 36 72) scale(${item.scale})`}
          >
            {/* Soft Finger Base */}
            <path
              d="M 19 98 L 19 156 C 19 162, 53 162, 53 156 L 53 98 Z"
              fill={isDarkBackdrop ? '#E9CFC2' : '#EED5C9'}
              fillOpacity="0.72"
            />

            {/* Nail Body */}
            <g clipPath={`url(#clip-${uid})`}>
              <path d={nailPath} fill={`url(#grad-${uid})`} />

              {/* Chrome or Pearl Iridescent Sweep */}
              {isChrome && (
                <>
                  <ellipse cx="29" cy="54" rx="11" ry="38" fill="#FFFFFF" fillOpacity="0.42" />
                  <ellipse cx="43" cy="68" rx="8" ry="30" fill={accentColor} fillOpacity="0.24" />
                </>
              )}

              {/* Classic / Micro / Pink French Tips */}
              {isFrench && (
                <path
                  d={
                    styleVariant === 'classic-french'
                      ? 'M 18 14 L 54 14 L 54 41 Q 36 53 18 41 Z'
                      : 'M 18 14 L 54 14 L 54 31 Q 36 41 18 31 Z'
                  }
                  fill={nailTip}
                />
              )}

              {/* Reverse French Gold Cuticle Cuff */}
              {styleVariant === 'reverse-french' && (
                <path
                  d="M 20 104 Q 36 119 52 104 L 52 124 L 20 124 Z"
                  fill={nailTip}
                  fillOpacity="0.92"
                />
              )}

              {/* Minimalist Gold Vertical Thread */}
              {styleVariant === 'minimalist-line' && (
                <line
                  x1="36"
                  y1="26"
                  x2="36"
                  y2="108"
                  stroke={accentColor}
                  strokeWidth="1.5"
                />
              )}

              {/* Botanical Floral Vine */}
              {(styleVariant === 'floral-vine' || styleVariant === 'sculpted-3d') && (
                <g>
                  <path
                    d="M 32 104 C 30 82, 41 64, 34 40"
                    stroke={accentColor}
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <circle cx="33" cy="54" r="5" fill="#C98F9A" fillOpacity="0.75" />
                  <circle cx="40" cy="70" r="4" fill="#D6B77B" fillOpacity="0.65" />
                  <circle cx="29" cy="84" r="4.5" fill="#C98F9A" fillOpacity="0.7" />
                  {styleVariant === 'sculpted-3d' && (
                    <circle
                      cx="35"
                      cy="54"
                      r="7.5"
                      stroke="#FFF9F3"
                      strokeOpacity="0.85"
                      strokeWidth="1.4"
                    />
                  )}
                </g>
              )}

              {/* Rhinestone Cuticle Halo */}
              {styleVariant === 'rhinestone-halo' && (
                <g>
                  <circle cx="26" cy="108" r="2" fill="#FFF9F3" />
                  <circle cx="31" cy="113" r="2.2" fill="#D6B77B" />
                  <circle cx="36" cy="115" r="2.6" fill="#FFF9F3" />
                  <circle cx="41" cy="113" r="2.2" fill="#D6B77B" />
                  <circle cx="46" cy="108" r="2" fill="#FFF9F3" />
                </g>
              )}

              {/* Subtle Gold Foil Accents for Overlay / Infills / Care */}
              {(styleVariant === 'gel-overlay' ||
                styleVariant === 'nail-infills' ||
                styleVariant === 'nail-removal') && (
                <path
                  d="M 27 88 Q 36 96 45 88"
                  stroke={accentColor}
                  strokeOpacity="0.65"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              )}

              {/* Glass Topcoat Specular Highlight */}
              <path
                d="M 28 32 C 26 52, 26 78, 28 102"
                stroke="#FFFFFF"
                strokeOpacity="0.65"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path d={nailPath} fill={`url(#sheen-${uid})`} opacity="0.45" />
            </g>

            {/* Crisp Nail Outline */}
            <path
              d={nailPath}
              stroke={isDarkBackdrop ? 'rgba(255,249,243,0.35)' : 'rgba(87,43,58,0.22)'}
              strokeWidth="1"
            />
          </g>
        ))}
      </svg>
    </div>
  );
};
