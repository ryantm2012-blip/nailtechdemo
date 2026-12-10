import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, X } from 'lucide-react';
import {
  STUDIO_CONFIG,
  type GalleryDesign,
  type GalleryFilter,
} from '../config/studioConfig';
import { AmbientMotionLayer } from './AmbientMotionLayer';
import { NailArtIllustration } from './NailArtIllustration';

interface GallerySectionProps {
  onBookDesign: (serviceId: string, designTitle: string, shape: GalleryDesign['shape']) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onBookDesign }) => {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('ALL DESIGNS');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredDesigns = STUDIO_CONFIG.galleryDesigns.filter((item) =>
    item.filters.includes(activeFilter)
  );

  const activeDesign =
    lightboxIndex !== null && filteredDesigns[lightboxIndex]
      ? filteredDesigns[lightboxIndex]
      : null;

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredDesigns.length) % filteredDesigns.length);
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredDesigns.length);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredDesigns.length) % filteredDesigns.length
        );
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredDesigns.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredDesigns.length]);

  const handleFilterChange = (filter: GalleryFilter) => {
    setActiveFilter(filter);
    setLightboxIndex(null);
  };

  return (
    <section
      id="gallery"
      className="relative bg-[#572B3A] text-[#FFF9F3] py-20 lg:py-28 border-b border-[#33252A] overflow-hidden"
    >
      <AmbientMotionLayer tone="dark" density="editorial" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Editorial Gallery Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#FFF9F3]/15">
          <div>
            <p className="text-xs tracking-[0.28em] uppercase text-[#D6B77B] font-medium">
              {STUDIO_CONFIG.slogans.gallerySubSlogan}
            </p>
            <h2
              className="mt-3 font-script font-normal text-[#FFF9F3] leading-[1.08] text-balance py-1"
              style={{ fontSize: 'clamp(2.7rem, 4.6vw, 4.35rem)' }}
            >
              The Rosé Collection
            </h2>
            <p className="mt-3 font-editorial italic text-xl sm:text-2xl text-[#F6E5E7]/90">
              A little inspiration for your next set.
            </p>
          </div>

          <p className="text-xs sm:text-sm text-[#E9D9CC]/80 max-w-md leading-relaxed">
            Explore {STUDIO_CONFIG.galleryDesigns.length} curated designs spanning French
            Elegance, Soft Glam, Bold &amp; Beautiful, Chrome &amp; Glaze, Creative Nail Art, and
            Classic Luxury. Click any plate to inspect full details.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter nail designs"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {STUDIO_CONFIG.galleryFilters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleFilterChange(filter)}
                className={`px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase font-semibold whitespace-nowrap shrink-0 rounded-sm border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77B] ${
                  isActive
                    ? 'bg-[#D6B77B] text-[#33252A] border-[#D6B77B]'
                    : 'bg-transparent text-[#FFF9F3]/85 border-[#FFF9F3]/20 hover:border-[#D6B77B]/70 hover:text-[#FFF9F3]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Editorial Masonry Lookbook Grid (Portrait & Landscape Proportions) */}
        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredDesigns.map((design, idx) => {
            const aspectClass =
              design.aspect === 'portrait'
                ? 'aspect-[3/4]'
                : design.aspect === 'landscape'
                ? 'aspect-[4/3]'
                : 'aspect-square';

            return (
              <article
                key={design.id}
                className="break-inside-avoid group bg-[#FFF9F3] text-[#33252A] border border-[#D6B77B]/30 overflow-hidden transition-transform duration-300 hover:-translate-y-1"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D6B77B]"
                >
                  <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#E9D9CC]`}>
                    {design.image ? (
                      <img
                        src={design.image}
                        alt={`${design.title} — ${design.finish}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : design.illustration ? (
                      <NailArtIllustration
                        shape={design.shape}
                        backdrop={design.illustration.backdrop}
                        accentColor={design.illustration.accentColor}
                        nailBase={design.illustration.nailBase}
                        nailTip={design.illustration.nailTip}
                        styleVariant={design.illustration.style}
                        plateLabel={design.plateNumber}
                      />
                    ) : null}

                    {/* Hover Inspection Hint */}
                    <div className="absolute inset-0 bg-[#33252A]/0 group-hover:bg-[#33252A]/25 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center gap-2 px-4 py-2 bg-[#FFF9F3]/95 text-[#572B3A] text-[11px] tracking-[0.2em] uppercase font-semibold rounded-sm">
                        <Eye className="w-3.5 h-3.5 text-[#D6B77B]" />
                        <span>Inspect Look</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-5 border-t border-[#E9D9CC]">
                    <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.16em] uppercase text-[#B58C9B]">
                      <span>
                        {design.collection} · {design.shape}
                      </span>
                      <span className="tabular-nums font-medium text-[#572B3A]">
                        From R{design.estimatedPriceZar}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-editorial text-xl font-medium text-[#572B3A]">
                      {design.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#33252A]/75">
                      {design.finish}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {/* Slogan Divider */}
        <div className="mt-14 pt-8 border-t border-[#FFF9F3]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-editorial italic text-xl text-[#D6B77B]">
            &ldquo;MADE TO BE NOTICED. EVERY DETAIL DESERVES TO SHINE.&rdquo;
          </p>
          <p className="text-xs text-[#E9D9CC]/75">{STUDIO_CONFIG.priceDisclaimer}</p>
        </div>
      </div>

      {/* Full-Screen Editorial Lightbox */}
      {activeDesign && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeDesign.title}
          className="fixed inset-0 z-50 bg-[#33252A]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const diff = endX - touchStartX.current;
            if (diff > 50) handlePrev();
            if (diff < -50) handleNext();
            touchStartX.current = null;
          }}
        >
          <div
            className="relative w-full max-w-5xl bg-[#FFF9F3] text-[#33252A] border border-[#D6B77B]/50 grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-20 w-10 h-10 inline-flex items-center justify-center bg-[#FFF9F3]/95 text-[#572B3A] border border-[#E9D9CC] hover:bg-[#572B3A] hover:text-[#FFF9F3] rounded-sm transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Media Viewport */}
            <div className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[500px] bg-[#E9D9CC]">
              {activeDesign.image ? (
                <img
                  src={activeDesign.image}
                  alt={activeDesign.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              ) : activeDesign.illustration ? (
                <NailArtIllustration
                  shape={activeDesign.shape}
                  backdrop={activeDesign.illustration.backdrop}
                  accentColor={activeDesign.illustration.accentColor}
                  nailBase={activeDesign.illustration.nailBase}
                  nailTip={activeDesign.illustration.nailTip}
                  styleVariant={activeDesign.illustration.style}
                  plateLabel={activeDesign.plateNumber}
                />
              ) : null}

              {/* Prev / Next Controls */}
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between pointer-events-none">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous design"
                  className="pointer-events-auto w-11 h-11 inline-flex items-center justify-center bg-[#FFF9F3]/90 text-[#572B3A] border border-[#E9D9CC] hover:bg-[#572B3A] hover:text-[#FFF9F3] rounded-sm transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="px-3 py-1.5 bg-[#33252A]/85 text-[#FFF9F3] text-xs tracking-[0.18em] tabular-nums rounded-sm">
                  {(lightboxIndex ?? 0) + 1} / {filteredDesigns.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next design"
                  className="pointer-events-auto w-11 h-11 inline-flex items-center justify-center bg-[#FFF9F3]/90 text-[#572B3A] border border-[#E9D9CC] hover:bg-[#572B3A] hover:text-[#FFF9F3] rounded-sm transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Design Specification Panel */}
            <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <p className="text-xs tracking-[0.22em] uppercase text-[#C98F9A] font-semibold">
                  {activeDesign.collection} · {activeDesign.plateNumber}
                </p>

                <h3 className="mt-3 font-editorial text-3xl font-medium text-[#572B3A]">
                  {activeDesign.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#33252A]/85">
                  {activeDesign.finish}
                </p>

                <div className="mt-7 pt-6 border-t border-[#E9D9CC] space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[#33252A]/65">Suggested Shape</span>
                    <span className="font-medium text-[#572B3A]">{activeDesign.shape}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#33252A]/65">Demonstration Estimate</span>
                    <span className="font-semibold text-[#572B3A] tabular-nums">
                      From R{activeDesign.estimatedPriceZar}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E9D9CC]">
                <button
                  type="button"
                  onClick={() => {
                    const target = activeDesign;
                    setLightboxIndex(null);
                    onBookDesign(target.recommendedServiceId, target.title, target.shape);
                  }}
                  className="w-full py-3.5 px-6 text-xs tracking-[0.2em] uppercase font-semibold bg-[#572B3A] text-[#FFF9F3] hover:bg-[#33252A] rounded-sm transition-colors"
                >
                  BOOK THIS LOOK
                </button>
                <p className="mt-3 text-[11px] text-[#33252A]/65 leading-relaxed">
                  {STUDIO_CONFIG.priceDisclaimer}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
