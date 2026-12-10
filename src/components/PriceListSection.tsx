import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';

interface PriceListSectionProps {
  onSelectService: (serviceId: string) => void;
}

export const PriceListSection: React.FC<PriceListSectionProps> = ({ onSelectService }) => {
  return (
    <section
      id="pricing"
      className="relative bg-[#FAF2EA] border-b border-[#E9D9CC] py-20 lg:py-28"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E9D9CC]">
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-[#C98F9A] font-semibold">
              {STUDIO_CONFIG.slogans.pricingSlogan}
            </p>
            <h2
              className="mt-3 font-script font-normal text-[#572B3A] leading-[1.08] py-1"
              style={{ fontSize: 'clamp(2.6rem, 4.4vw, 4.1rem)' }}
            >
              Atelier Price List
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#33252A]/75 max-w-md md:text-right leading-relaxed">
            Transparent guide rates in South African Rand ({STUDIO_CONFIG.currencyCode}).{' '}
            {STUDIO_CONFIG.priceDisclaimer}
          </p>
        </div>

        {/* Tabular Price Groups */}
        <div className="mt-12 space-y-12">
          {STUDIO_CONFIG.priceListGroups.map((group) => (
            <div key={group.title} className="bg-[#FFF9F3] border border-[#E9D9CC] p-6 sm:p-9">
              <div className="pb-5 border-b border-[#E9D9CC] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#572B3A]">
                  {group.title}
                </h3>
                <p className="text-xs text-[#33252A]/70">{group.subtitle}</p>
              </div>

              <div className="divide-y divide-[#E9D9CC]/80">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="max-w-xl">
                      <p className="text-base font-medium text-[#572B3A]">{item.name}</p>
                      <p className="mt-1 text-sm text-[#33252A]/75 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                      <span className="text-xs tracking-[0.12em] uppercase text-[#B58C9B] tabular-nums">
                        {item.duration}
                      </span>
                      <span className="text-base font-semibold text-[#572B3A] tabular-nums min-w-[115px] sm:text-right">
                        {item.priceLabel}
                      </span>
                      {item.serviceId && (
                        <button
                          type="button"
                          onClick={() => onSelectService(item.serviceId!)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] tracking-[0.16em] uppercase font-semibold border border-[#D6B77B] text-[#572B3A] hover:bg-[#D6B77B] hover:text-[#33252A] rounded-sm transition-colors whitespace-nowrap"
                        >
                          <span>Enquire</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Clear Demonstration Notice */}
        <p className="mt-8 text-center text-xs tracking-[0.06em] text-[#33252A]/70">
          {STUDIO_CONFIG.priceDisclaimer}
        </p>
      </div>
    </section>
  );
};
