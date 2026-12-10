import React from 'react';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { AmbientMotionLayer } from './AmbientMotionLayer';
import { RoseEmblem } from './RoseLogo';

interface HeroSectionProps {
  onExploreGallery: () => void;
  onBookAppointment: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreGallery,
  onBookAppointment,
}) => {
  return (
    <section
      id="home"
      className="relative pt-24 sm:pt-28 bg-[#FFF9F3] overflow-hidden border-b border-[#E9D9CC]"
    >
      <AmbientMotionLayer tone="light" density="editorial" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Asymmetrical Editorial Left Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-8">
            <div>
              {/* Decorative Slogan Kicker */}
              <div className="flex items-center gap-3 mb-6">
                <span className="w-9 h-px bg-[#D6B77B]" aria-hidden="true" />
                <p className="text-xs tracking-[0.28em] uppercase text-[#572B3A] font-medium">
                  {STUDIO_CONFIG.slogans.heroKicker}
                </p>
              </div>

              <h1
                className="font-script font-normal text-[#572B3A] leading-[1.06] text-balance py-1"
                style={{ fontSize: 'clamp(3.15rem, 5.3vw, 5.1rem)' }}
              >
                Your Nails. Your Art.
                <br />
                <span className="text-[#C98F9A]">Your Moment.</span>
              </h1>

              <p className="mt-6 max-w-xl text-[15px] sm:text-base leading-[1.7] text-[#33252A]/85">
                Where beauty meets artistry. Discover exquisite nail designs, timeless elegance and
                personalised nail experiences at{' '}
                <span className="font-medium text-[#572B3A]">ROSÉ SUGARCOAT STUDIO</span>.
              </p>

              {/* Editorial Dual CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreGallery}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs tracking-[0.18em] uppercase font-semibold whitespace-nowrap bg-[#572B3A] text-[#FFF9F3] hover:bg-[#33252A] rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77B]"
                >
                  <span>EXPLORE OUR COLLECTION</span>
                  <ArrowDownRight className="w-4 h-4 text-[#D6B77B]" />
                </button>

                <button
                  type="button"
                  onClick={onBookAppointment}
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-xs tracking-[0.18em] uppercase font-semibold whitespace-nowrap border border-[#D6B77B] bg-[#FFF9F3] text-[#572B3A] hover:bg-[#F6E5E7]/65 rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#572B3A]"
                >
                  <span>BOOK AN APPOINTMENT</span>
                </button>
              </div>
            </div>

            {/* Quiet Atelier Trust Strip */}
            <div className="mt-12 pt-7 border-t border-[#E9D9CC] flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#33252A]/75 tracking-[0.08em]">
              <span className="inline-flex items-center gap-2 text-[#572B3A] font-medium">
                <RoseEmblem className="w-5 h-5" />
                <span>{STUDIO_CONFIG.slogans.heroCaption}</span>
              </span>
              <span aria-hidden="true" className="text-[#D6B77B]">
                ·
              </span>
              <span>Bespoke Sculpted Sets</span>
              <span aria-hidden="true" className="text-[#D6B77B]">
                ·
              </span>
              <span>Pricing in South African Rand (ZAR)</span>
            </div>
          </div>

          {/* Asymmetrical Editorial Right Column — Campaign Photography */}
          <div className="lg:col-span-6 relative flex flex-col">
            <div className="relative flex-1 min-h-[420px] sm:min-h-[520px] lg:min-h-[600px] bg-[#F6E5E7] border border-[#E9D9CC] p-2.5 sm:p-3.5">
              {/* Hairline Champagne Frame Accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-[#D6B77B]/45 z-10"
              />

              <div className="relative w-full h-full overflow-hidden bg-[#E9D9CC]">
                <img
                  src="/src/assets/images/hero_rose_manicure_1796926699763.jpg"
                  alt="Editorial portrait of model hands displaying dusty rose and champagne gold leaf almond nails against ivory silk"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
                {/* Measured Scrim for Campaign Caption */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#33252A]/85 via-[#33252A]/35 to-transparent p-6 sm:p-8 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] tracking-[0.26em] uppercase text-[#D6B77B]">
                      Signature Campaign
                    </p>
                    <p className="mt-1 font-editorial italic text-xl sm:text-2xl text-[#FFF9F3]">
                      Rosewater Satin &amp; 24k Gold Leaf
                    </p>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-[#FFF9F3]/90 whitespace-nowrap">
                    <Sparkles className="w-3.5 h-3.5 text-[#D6B77B]" />
                    <span>Atelier Edit</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Moving Editorial Typography Marquee Ribbon */}
      <div className="relative z-10 border-t border-[#E9D9CC] bg-[#572B3A] text-[#FFF9F3] py-3.5 overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[...STUDIO_CONFIG.slogans.marquee, ...STUDIO_CONFIG.slogans.marquee].map(
            (phrase, idx) => (
              <div
                key={idx}
                className="flex items-center gap-8 px-6 text-xs tracking-[0.28em] uppercase whitespace-nowrap"
              >
                <span className="text-[#FFF9F3]/90">{phrase}</span>
                <span className="text-[#D6B77B]" aria-hidden="true">
                  ✦
                </span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};
