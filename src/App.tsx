import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingContactSection, type BookingPrefill } from './components/BookingContactSection';
import { CinematicIntro } from './components/CinematicIntro';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PriceListSection } from './components/PriceListSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { STUDIO_CONFIG, type NailShapeOption } from './config/studioConfig';

export default function App() {
  const [introKey, setIntroKey] = useState(0);
  const [forceReplayIntro, setForceReplayIntro] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({
    serviceId: STUDIO_CONFIG.services[0].id,
    nonce: 0,
  });

  const scrollToSection = useCallback((selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectServiceForBooking = useCallback(
    (serviceId: string) => {
      setBookingPrefill((prev) => ({
        serviceId,
        nonce: prev.nonce + 1,
      }));
      scrollToSection('#booking');
    },
    [scrollToSection]
  );

  const handleBookDesign = useCallback(
    (serviceId: string, designTitle: string, shape: NailShapeOption) => {
      setBookingPrefill((prev) => ({
        serviceId,
        designTitle,
        shape,
        nonce: prev.nonce + 1,
      }));
      scrollToSection('#booking');
    },
    [scrollToSection]
  );

  const handleIntroComplete = useCallback(() => {
    setForceReplayIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setForceReplayIntro(true);
    setIntroKey((k) => k + 1);
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF9F3] text-[#33252A]">
      <CinematicIntro
        key={introKey}
        forceShow={forceReplayIntro}
        onComplete={handleIntroComplete}
      />

      <Navbar onBookNow={() => scrollToSection('#booking')} />

      <main>
        <HeroSection
          onExploreGallery={() => scrollToSection('#gallery')}
          onBookAppointment={() => scrollToSection('#booking')}
        />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectServiceForBooking} />
        <GallerySection onBookDesign={handleBookDesign} />
        <PriceListSection onSelectService={handleSelectServiceForBooking} />
        <TestimonialsSection />
        <BookingContactSection prefill={bookingPrefill} />
      </main>

      <Footer onReplayIntro={handleReplayIntro} />
    </div>
  );
}
