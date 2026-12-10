import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RoseWordmark } from './RoseLogo';

interface NavbarProps {
  onBookNow: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Nail Services', href: '#services' },
  { label: 'Nail Gallery', href: '#gallery' },
  { label: 'Price List', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onBookNow }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFF9F3]/95 backdrop-blur-md border-b border-[#E9D9CC] py-3 shadow-[0_4px_24px_rgba(51,37,42,0.05)]'
          : 'bg-[#FFF9F3]/75 backdrop-blur-sm border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Custom Rose Brand Wordmark */}
        <a
          href="#home"
          className="shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77B] rounded-sm"
          aria-label="ROSÉ SUGARCOAT STUDIO Home"
        >
          <RoseWordmark compact variant="dark" />
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-7 text-[13px] tracking-[0.06em] font-medium text-[#33252A]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#572B3A] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#D6B77B] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Champagne-Gold CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookNow}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs tracking-[0.16em] uppercase font-semibold whitespace-nowrap shrink-0 bg-[#D6B77B] text-[#33252A] hover:bg-[#c8a665] rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#572B3A]"
          >
            BOOK YOUR APPOINTMENT
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 text-[#572B3A] hover:bg-[#F6E5E7]/60 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77B]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Animated Mobile Drawer */}
      <div
        className={`xl:hidden overflow-hidden transition-all duration-300 ease-out bg-[#FFF9F3] border-b border-[#E9D9CC] ${
          mobileOpen ? 'max-h-[460px] opacity-100' : 'max-h-0 opacity-0 border-b-0'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="px-6 py-5 flex flex-col gap-3"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleMobileNavClick(link.href);
              }}
              className="py-2 text-sm tracking-[0.12em] uppercase text-[#33252A] hover:text-[#572B3A] border-b border-[#E9D9CC]/60 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookNow();
            }}
            className="mt-2 w-full py-3.5 px-5 text-xs tracking-[0.18em] uppercase font-semibold bg-[#D6B77B] text-[#33252A] hover:bg-[#c8a665] rounded-sm transition-colors"
          >
            BOOK YOUR APPOINTMENT
          </button>
        </nav>
      </div>
    </header>
  );
};
