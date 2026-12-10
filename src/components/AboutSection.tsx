import React from 'react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { AmbientMotionLayer } from './AmbientMotionLayer';
import { RoseEmblem } from './RoseLogo';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative bg-[#F6E5E7]/45 border-b border-[#E9D9CC] py-20 lg:py-28 overflow-hidden"
    >
      <AmbientMotionLayer tone="light" density="subtle" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Photo Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[420px] bg-[#FFF9F3] p-3 border border-[#E9D9CC]">
              <div className="relative w-full h-full overflow-hidden bg-[#E9D9CC]">
                <img
                  src="/src/assets/images/about_hands_rose_1796926700173.jpg"
                  alt="Manicured hands with glossy milky blush nails gently cradling a fresh dusty rose"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#33252A]/80 via-[#33252A]/30 to-transparent p-6">
                  <p className="font-editorial italic text-lg sm:text-xl text-[#FFF9F3] tracking-wide">
                    &ldquo;{STUDIO_CONFIG.slogans.aboutQuote}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Brand Story Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-5">
              <RoseEmblem className="w-7 h-7" />
              <span className="text-xs tracking-[0.26em] uppercase text-[#572B3A] font-medium">
                The Atelier Story
              </span>
            </div>

            <h2
              className="font-script font-normal text-[#572B3A] leading-[1.08] text-balance py-1"
              style={{ fontSize: 'clamp(2.6rem, 4.4vw, 4.1rem)' }}
            >
              More Than Nails.
              <br />
              <span className="text-[#C98F9A]">It&rsquo;s an Experience.</span>
            </h2>

            <div className="mt-7 space-y-5 text-[15px] sm:text-base leading-[1.75] text-[#33252A]/85 max-w-2xl">
              <p>
                Welcome to{' '}
                <span className="font-semibold text-[#572B3A]">ROSÉ SUGARCOAT STUDIO</span>, where
                creativity, elegance and attention to detail come together.
              </p>
              <p>
                We believe your nails are more than just an accessory. They&rsquo;re an expression
                of personality, creativity and individual style.
              </p>
              <p>
                From timeless French tips to intricate nail art and glamorous statement sets,
                discover designs that make every detail feel special.
              </p>
              <p className="font-editorial italic text-xl text-[#572B3A] pt-1">
                Because every beautiful look deserves a little sugarcoat.
              </p>
            </div>

            {/* Quiet Atelier Pillars separated by hairline rules */}
            <div className="mt-10 pt-8 border-t border-[#E9D9CC] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#C98F9A] font-semibold">
                  01 · Precision
                </p>
                <p className="mt-1.5 text-sm text-[#33252A]/80 leading-relaxed">
                  Balanced apexes, refined cuticles, and clean architectural silhouettes.
                </p>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#C98F9A] font-semibold">
                  02 · Artistry
                </p>
                <p className="mt-1.5 text-sm text-[#33252A]/80 leading-relaxed">
                  Hand-painted florals, champagne chromes, and delicate gold-leaf accents.
                </p>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#C98F9A] font-semibold">
                  03 · Ritual
                </p>
                <p className="mt-1.5 text-sm text-[#33252A]/80 leading-relaxed">
                  Unhurried private appointments framed around warm hospitality.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
