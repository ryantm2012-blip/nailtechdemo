import React, { useEffect, useState } from 'react';

interface CinematicIntroProps {
  forceShow?: boolean;
  onComplete: () => void;
}

const INTRO_SESSION_KEY = 'rose_sugarcoat_intro_seen';

const GOLD_PARTICLES = [
  { x: -115, y: -70, size: 4.5, delay: 0.7 },
  { x: 125, y: -60, size: 3.5, delay: 0.85 },
  { x: -80, y: -130, size: 3.5, delay: 0.9 },
  { x: 90, y: -120, size: 4.5, delay: 1.0 },
  { x: -155, y: 22, size: 3.5, delay: 1.1 },
  { x: 158, y: 18, size: 4, delay: 0.95 },
  { x: -100, y: 92, size: 3.5, delay: 1.15 },
  { x: 102, y: 98, size: 4.5, delay: 1.05 },
  { x: 0, y: -145, size: 4, delay: 0.8 },
  { x: -46, y: 126, size: 3, delay: 1.2 },
  { x: 52, y: 130, size: 3.5, delay: 1.15 },
  { x: -170, y: -28, size: 3, delay: 1.25 },
];

const FLOATING_PETALS = [
  { left: '10%', delay: '0s', duration: '9.5s', size: 62 },
  { left: '26%', delay: '1.0s', duration: '11.5s', size: 50 },
  { left: '74%', delay: '0.4s', duration: '10s', size: 66 },
  { left: '88%', delay: '1.5s', duration: '12s', size: 54 },
  { left: '50%', delay: '0.8s', duration: '10.5s', size: 48 },
];

const FLOATING_LIPS = [
  { left: '18%', delay: '0.3s', duration: '11s', size: 52 },
  { left: '80%', delay: '1.2s', duration: '12.5s', size: 46 },
];

export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  forceShow = false,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'bud' | 'bloom' | 'wordmark' | 'exit'>('bud');
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
      setVisible(false);
      onComplete();
      return;
    }

    if (!forceShow && sessionStorage.getItem(INTRO_SESSION_KEY) === '1') {
      setVisible(false);
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setPhase('bloom'), 650);
    const t2 = window.setTimeout(() => setPhase('wordmark'), 1650);
    const t3 = window.setTimeout(() => setPhase('exit'), 3150);
    const t4 = window.setTimeout(() => {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
      setVisible(false);
      onComplete();
    }, 3850);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [forceShow, onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    setPhase('exit');
    window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 320);
  };

  if (!visible) return null;

  const isBloomed = phase === 'bloom' || phase === 'wordmark' || phase === 'exit';
  const showWordmark = phase === 'wordmark' || phase === 'exit';

  return (
    <div
      role="dialog"
      aria-label="ROSÉ SUGARCOAT STUDIO opening animation"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#572B3A] transition-opacity duration-700 ease-out ${
        phase === 'exit' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Radial Champagne & Rose Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 46%, rgba(214, 183, 123, 0.24) 0%, rgba(201, 143, 154, 0.16) 34%, rgba(87, 43, 58, 0.96) 74%)',
        }}
      />

      {/* Large Floating Rose Petals & Lip Silhouettes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {FLOATING_PETALS.map((petal, idx) => (
          <svg
            key={`p-${idx}`}
            viewBox="0 0 64 64"
            className="absolute -top-16 animate-petal-slow opacity-50"
            style={{
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size}px`,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
            }}
          >
            <path
              d="M32 6C18 11 10 25 14 41C18 53 31 58 43 50C53 43 49 19 32 6Z"
              fill="#C98F9A"
              fillOpacity="0.48"
              stroke="#D6B77B"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            <path
              d="M31 12C28 24 27 36 33 48"
              stroke="#F6E5E7"
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </svg>
        ))}

        {FLOATING_LIPS.map((lip, idx) => (
          <svg
            key={`l-${idx}`}
            viewBox="0 0 72 44"
            className="absolute bottom-0 animate-lip-float opacity-40"
            style={{
              left: lip.left,
              width: `${lip.size}px`,
              height: 'auto',
              animationDelay: lip.delay,
              animationDuration: lip.duration,
            }}
          >
            <path
              d="M6 21C14 14 23 8 30 13C33 15 35 16 36 16C37 16 39 15 42 13C49 8 58 14 66 21C58 23 50 22 36 22C22 22 14 23 6 21Z"
              fill="#C98F9A"
              fillOpacity="0.5"
              stroke="#D6B77B"
              strokeWidth="1.1"
            />
            <path
              d="M8 22C18 35 28 38 36 38C44 38 54 35 64 22C52 24 43 25 36 25C29 25 20 24 8 22Z"
              fill="#F6E5E7"
              fillOpacity="0.32"
              stroke="#D6B77B"
              strokeWidth="1.1"
            />
          </svg>
        ))}
      </div>

      {/* Central Bloom & Wordmark Choreography */}
      <div
        className={`relative z-10 flex flex-col items-center px-6 text-center transition-all duration-700 ease-out ${
          phase === 'exit' ? 'scale-90 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        {/* Blooming Rose + Integrated ROSÉ Wordmark */}
        <div className="relative flex items-center justify-center">
          {/* Emerging Champagne-Gold Particles */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {GOLD_PARTICLES.map((p, i) => (
              <span
                key={i}
                className="absolute rounded-full bg-[#D6B77B] transition-all duration-1000 ease-out"
                style={{
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  opacity: isBloomed ? 0.85 : 0,
                  transform: isBloomed
                    ? `translate3d(${p.x}px, ${p.y}px, 0) scale(1)`
                    : 'translate3d(0, 0, 0) scale(0.2)',
                  transitionDelay: `${p.delay * 0.35}s`,
                  boxShadow: '0 0 10px rgba(214, 183, 123, 0.7)',
                }}
              />
            ))}
          </div>

          <div className="flex items-center font-editorial font-medium tracking-[0.2em] text-[#FFF9F3] text-5xl sm:text-6xl md:text-7xl leading-none">
            {/* Letter R */}
            <span
              className="transition-all duration-700 ease-out"
              style={{
                opacity: showWordmark ? 1 : 0,
                transform: showWordmark ? 'translate3d(0, 0, 0)' : 'translate3d(-14px, 0, 0)',
              }}
            >
              R
            </span>

            {/* Centerpiece Blooming Round Rose transforming seamlessly into the O of ROSÉ */}
            <span
              className={`relative inline-flex items-center justify-center mx-0.5 sm:mx-1 transition-transform duration-1000 ease-out ${
                showWordmark ? 'w-[1.24em] h-[1.24em]' : 'w-[1.55em] h-[1.55em]'
              }`}
            >
              <svg
                viewBox="0 0 80 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                {/* Tiny Gold Rose Leaves */}
                <path
                  d="M17 55C11 55 8 51 10 47C14 47 18 50 19 54"
                  fill="#D6B77B"
                  fillOpacity="0.28"
                  stroke="#D6B77B"
                  strokeWidth="1.3"
                  className="transition-all duration-900 ease-out"
                  style={{ opacity: isBloomed ? 0.95 : 0 }}
                />
                <path
                  d="M63 55C69 55 72 51 70 47C66 47 62 50 61 54"
                  fill="#D6B77B"
                  fillOpacity="0.28"
                  stroke="#D6B77B"
                  strokeWidth="1.3"
                  className="transition-all duration-900 ease-out"
                  style={{ opacity: isBloomed ? 0.95 : 0 }}
                />

                {/* Outer 5-lobe ruffled round rose silhouette */}
                <path
                  d="M40 9C33.5 9 28.5 13 25.5 16.5C18.5 16 12.5 22 13.5 29.5C9.5 35.5 11.5 44.5 17.5 49C18 57 25.5 63 34 62.5C37.5 65 42.5 65 46 62.5C54.5 63 62 57 62.5 49C68.5 44.5 70.5 35.5 66.5 29.5C67.5 22 61.5 16 54.5 16.5C51.5 13 46.5 9 40 9Z"
                  fill="#C98F9A"
                  fillOpacity="0.38"
                  stroke="#FFF9F3"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                  className="transition-all duration-1000 ease-out"
                  style={{
                    transform: isBloomed ? 'scale(1) rotate(0deg)' : 'scale(0.4) rotate(-30deg)',
                    transformOrigin: '40px 38px',
                    opacity: isBloomed ? 1 : 0.35,
                  }}
                />

                {/* Sculpted outer curved petals */}
                <path
                  d="M21 25C15 31 15 43 23 50C28 54 35 56 42 54"
                  stroke="#FFF9F3"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  className="transition-all duration-900 ease-out"
                  style={{ opacity: isBloomed ? 0.9 : 0 }}
                />
                <path
                  d="M59 25C65 31 65 43 57 50C52 54 45 56 38 54"
                  stroke="#FFF9F3"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  className="transition-all duration-900 ease-out"
                  style={{ opacity: isBloomed ? 0.9 : 0 }}
                />
                <path
                  d="M25 18C31 13 49 13 55 18C59 22 60 28 57 34"
                  stroke="#D6B77B"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  className="transition-all duration-900 ease-out"
                  style={{ opacity: isBloomed ? 0.95 : 0 }}
                />

                {/* Mid Rose Cup Petals */}
                <path
                  d="M26 30C24 23 30 18 39 18C48 18 55 24 54 33C53 42 46 48 37 47C29 46 24 39 26 30Z"
                  fill="#F6E5E7"
                  fillOpacity="0.28"
                  stroke="#FFF9F3"
                  strokeWidth="1.45"
                  strokeLinejoin="round"
                  className="transition-all duration-900 ease-out"
                  style={{
                    transform: isBloomed ? 'scale(1)' : 'scale(0.65)',
                    transformOrigin: '40px 34px',
                  }}
                />

                {/* Inner Rose Curl & Spiral */}
                <path
                  d="M32 37C29 33 30 26 36 24C42 22 48 26 48 32C48 38 43 42 37 41"
                  stroke="#D6B77B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M36 33C35 30 37.5 28 40 28.2C42.5 28.4 44 30.5 43.5 33C42.8 36 39.5 37.2 36.8 36C34 34.8 33.4 31.2 35.4 28.8"
                  stroke="#FFF9F3"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                />
              </svg>
            </span>

            {/* Letters SÉ */}
            <span
              className="transition-all duration-700 ease-out"
              style={{
                opacity: showWordmark ? 1 : 0,
                transform: showWordmark ? 'translate3d(0, 0, 0)' : 'translate3d(14px, 0, 0)',
              }}
            >
              SÉ
            </span>
          </div>
        </div>

        {/* SUGARCOAT STUDIO */}
        <p
          className="mt-4 text-xs sm:text-sm tracking-[0.48em] uppercase text-[#E9D9CC] font-medium transition-all duration-700 ease-out"
          style={{
            opacity: showWordmark ? 1 : 0,
            transform: showWordmark ? 'translate3d(0, 0, 0)' : 'translate3d(0, 10px, 0)',
            transitionDelay: '120ms',
          }}
        >
          SUGARCOAT STUDIO
        </p>

        {/* Gold Hairline & Cursive Slogan */}
        <div
          className="mt-7 flex flex-col items-center transition-all duration-700 ease-out"
          style={{
            opacity: showWordmark ? 1 : 0,
            transform: showWordmark ? 'translate3d(0, 0, 0)' : 'translate3d(0, 10px, 0)',
            transitionDelay: '260ms',
          }}
        >
          <span className="block w-12 h-px bg-[#D6B77B]/70 mb-3" />
          <p className="font-script text-3xl sm:text-4xl text-[#D6B77B] tracking-wide">
            Beauty in Every Detail
          </p>
        </div>
      </div>

      {/* Discreet Skip Button */}
      <button
        type="button"
        onClick={handleSkip}
        className="fixed bottom-7 right-7 z-20 px-4 py-2 text-xs tracking-[0.22em] uppercase text-[#E9D9CC]/80 hover:text-[#FFF9F3] border border-[#D6B77B]/35 hover:border-[#D6B77B] rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77B]"
      >
        Skip Intro
      </button>
    </div>
  );
};
