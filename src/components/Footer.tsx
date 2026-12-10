import React from 'react';
import { RotateCcw } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { RoseEmblem, RoseWordmark } from './RoseLogo';

interface FooterProps {
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  return (
    <footer className="bg-[#33252A] text-[#E9D9CC] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FFF9F3]/12 items-start">
          {/* Primary Wordmark & Slogan */}
          <div className="md:col-span-5 space-y-5">
            <RoseWordmark variant="light" />
            <p className="font-editorial italic text-xl text-[#D6B77B]">
              &ldquo;{STUDIO_CONFIG.slogans.footerSlogan}&rdquo;
            </p>
            <p className="text-xs leading-relaxed text-[#E9D9CC]/75 max-w-sm">
              {STUDIO_CONFIG.priceDisclaimer} {STUDIO_CONFIG.portfolioNote}
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-4">
            <p className="text-xs tracking-[0.22em] uppercase text-[#D6B77B] font-semibold mb-4">
              Explore Studio
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              <li>
                <a href="#home" className="hover:text-[#FFF9F3] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FFF9F3] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FFF9F3] transition-colors">
                  Nail Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#FFF9F3] transition-colors">
                  Nail Gallery
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#FFF9F3] transition-colors">
                  Price List
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#FFF9F3] transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-[#FFF9F3] transition-colors">
                  Book Appointment
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FFF9F3] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Secondary Rose Emblem & Replay */}
          <div className="md:col-span-3 flex flex-col md:items-end justify-between gap-5">
            <div className="flex items-center gap-3">
              <RoseEmblem className="w-11 h-11" strokeColor="#FFF9F3" petalColor="#C98F9A" />
              <div className="text-xs">
                <p className="text-[#FFF9F3] font-medium tracking-[0.14em] uppercase">
                  {STUDIO_CONFIG.instagramHandle}
                </p>
                <p className="text-[#E9D9CC]/70 mt-0.5">Luxury Nail Boutique</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-[0.16em] uppercase border border-[#D6B77B]/35 text-[#E9D9CC] hover:border-[#D6B77B] hover:text-[#FFF9F3] rounded-sm transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#D6B77B]" />
              <span>Replay Opening</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E9D9CC]/65">
          <p>© {new Date().getFullYear()} ROSÉ SUGARCOAT STUDIO. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase text-[#D6B77B]/85">
            BEAUTY IN EVERY DETAIL.
          </p>
        </div>
      </div>
    </footer>
  );
};
