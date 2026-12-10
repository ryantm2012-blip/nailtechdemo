import React from 'react';
import { ArrowRight } from 'lucide-react';
import { STUDIO_CONFIG, type ServiceItem } from '../config/studioConfig';
import { AmbientMotionLayer } from './AmbientMotionLayer';
import { NailArtIllustration } from './NailArtIllustration';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

const SERVICE_ILLUSTRATION_STYLES: Record<
  NonNullable<ServiceItem['illustrationVariant']>,
  {
    backdrop: string;
    accentColor: string;
    nailBase: string;
    nailTip?: string;
    shape: 'Almond' | 'Oval' | 'Square' | 'Coffin';
    styleVariant: string;
  }
> = {
  acrylic: {
    backdrop: '#F6E5E7',
    accentColor: '#D6B77B',
    nailBase: '#E9C3CA',
    shape: 'Coffin',
    styleVariant: 'pink-chrome',
  },
  'gel-overlay': {
    backdrop: '#E9D9CC',
    accentColor: '#D6B77B',
    nailBase: '#F7E9E6',
    shape: 'Oval',
    styleVariant: 'gel-overlay',
  },
  'nail-infills': {
    backdrop: '#572B3A',
    accentColor: '#D6B77B',
    nailBase: '#E8C5CC',
    shape: 'Almond',
    styleVariant: 'nail-infills',
  },
  'nail-removal': {
    backdrop: '#FFF9F3',
    accentColor: '#C98F9A',
    nailBase: '#F5EAE4',
    shape: 'Square',
    styleVariant: 'nail-removal',
  },
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section
      id="services"
      className="relative bg-[#FFF9F3] border-b border-[#E9D9CC] py-20 lg:py-28 overflow-hidden"
    >
      <AmbientMotionLayer tone="light" density="subtle" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#E9D9CC]">
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-[#C98F9A] font-semibold">
              Bespoke Nail Treatments
            </p>
            <h2
              className="mt-3 font-script font-normal text-[#572B3A] leading-[1.08] text-balance py-1"
              style={{ fontSize: 'clamp(2.65rem, 4.5vw, 4.2rem)' }}
            >
              The Art of Beautiful Nails
            </h2>
            <p className="mt-3 font-editorial italic text-xl sm:text-2xl text-[#33252A]/80">
              Discover your signature look.
            </p>
          </div>

          <div className="lg:text-right max-w-sm">
            <p className="text-xs tracking-[0.2em] uppercase text-[#572B3A] font-medium">
              {STUDIO_CONFIG.slogans.servicesInterlude}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#33252A]/70">
              {STUDIO_CONFIG.priceDisclaimer}
            </p>
          </div>
        </div>

        {/* 8 Luxury Service Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {STUDIO_CONFIG.services.map((service) => {
            const illus = service.illustrationVariant
              ? SERVICE_ILLUSTRATION_STYLES[service.illustrationVariant]
              : null;

            return (
              <article
                key={service.id}
                className="group flex flex-col bg-[#FFF9F3] border border-[#E9D9CC] hover:border-[#C98F9A] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(87,43,58,0.08)]"
              >
                {/* Visual Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6E5E7] border-b border-[#E9D9CC]">
                  {service.image ? (
                    <img
                      src={service.image}
                      alt={`${service.name} luxury manicure showcase at ROSÉ SUGARCOAT STUDIO`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : illus ? (
                    <NailArtIllustration
                      shape={illus.shape}
                      backdrop={illus.backdrop}
                      accentColor={illus.accentColor}
                      nailBase={illus.nailBase}
                      styleVariant={illus.styleVariant}
                      plateLabel={`Atelier ${service.number}`}
                    />
                  ) : null}
                </div>

                {/* Service Details */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.2em] uppercase text-[#B58C9B]">
                      <span>
                        {service.number} · {service.tagline}
                      </span>
                      <span className="tabular-nums">{service.duration}</span>
                    </div>

                    <h3 className="mt-2.5 font-editorial text-2xl font-medium text-[#572B3A]">
                      {service.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#33252A]/80">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E9D9CC]/80 flex flex-col gap-3.5">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[11px] tracking-[0.18em] uppercase text-[#33252A]/60">
                        Demonstration Price
                      </span>
                      <span className="text-base font-semibold text-[#572B3A] tabular-nums">
                        {service.priceLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-[11px] tracking-[0.2em] uppercase font-semibold whitespace-nowrap bg-[#F6E5E7]/75 text-[#572B3A] hover:bg-[#572B3A] hover:text-[#FFF9F3] border border-[#E9D9CC] hover:border-[#572B3A] rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77B]"
                    >
                      <span>BOOK THIS SERVICE</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Slogan Note */}
        <div className="mt-12 pt-8 border-t border-[#E9D9CC] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="font-editorial italic text-xl text-[#572B3A]">
            &ldquo;LET YOUR NAILS DO THE TALKING.&rdquo;
          </p>
          <p className="text-xs text-[#33252A]/70">{STUDIO_CONFIG.priceDisclaimer}</p>
        </div>
      </div>
    </section>
  );
};
