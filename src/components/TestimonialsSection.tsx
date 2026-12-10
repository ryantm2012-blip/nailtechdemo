import React from 'react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { AmbientMotionLayer } from './AmbientMotionLayer';
import { RoseEmblem } from './RoseLogo';

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="relative bg-[#F6E5E7]/50 border-b border-[#E9D9CC] py-20 lg:py-28 overflow-hidden"
    >
      <AmbientMotionLayer tone="light" density="subtle" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#E9D9CC]">
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-[#572B3A] font-semibold">
              {STUDIO_CONFIG.slogans.testimonialsSlogan}
            </p>
            <h2
              className="mt-3 font-script font-normal text-[#572B3A] leading-[1.08] py-1"
              style={{ fontSize: 'clamp(2.6rem, 4.4vw, 4.1rem)' }}
            >
              Client Reflections
            </h2>
          </div>

          <p className="font-editorial italic text-xl text-[#572B3A]/90">
            &ldquo;{STUDIO_CONFIG.slogans.footerSlogan}&rdquo;
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7">
          {STUDIO_CONFIG.testimonials.map((item) => (
            <article
              key={item.id}
              className="bg-[#FFF9F3] border border-[#E9D9CC] p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#E9D9CC]">
                  <span className="text-[11px] tracking-[0.18em] uppercase text-[#C98F9A] font-semibold">
                    {item.serviceName}
                  </span>
                  <RoseEmblem className="w-5 h-5 shrink-0" />
                </div>

                <blockquote className="mt-6 font-editorial italic text-xl leading-relaxed text-[#572B3A]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>

                <p className="mt-4 text-sm leading-relaxed text-[#33252A]/80">{item.outcome}</p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#E9D9CC]">
                <p className="text-sm font-semibold text-[#572B3A]">{item.clientName}</p>
                <p className="mt-0.5 text-xs text-[#33252A]/65">{item.clientRole}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
