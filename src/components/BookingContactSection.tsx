import React, { useEffect, useState } from 'react';
import { Calendar, Check, Copy, Clock, Mail, MapPin, Phone } from 'lucide-react';
import {
  STUDIO_CONFIG,
  type NailLengthOption,
  type NailShapeOption,
} from '../config/studioConfig';
import { AmbientMotionLayer } from './AmbientMotionLayer';

export interface BookingPrefill {
  serviceId: string;
  designTitle?: string;
  shape?: NailShapeOption;
  nonce: number;
}

interface BookingContactSectionProps {
  prefill: BookingPrefill;
}

interface SubmittedEnquiry {
  referenceId: string;
  clientName: string;
  email: string;
  phone: string;
  serviceName: string;
  addOnNames: string[];
  shape: NailShapeOption;
  length: NailLengthOption;
  preferredDate: string;
  timeWindow: string;
  estimatedTotalZar: number;
  notes: string;
  submittedAt: string;
}

const STORAGE_KEY = 'rose_sugarcoat_last_enquiry';

export const BookingContactSection: React.FC<BookingContactSectionProps> = ({ prefill }) => {
  const [serviceId, setServiceId] = useState<string>(
    prefill.serviceId || STUDIO_CONFIG.services[0].id
  );
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [shape, setShape] = useState<NailShapeOption>(prefill.shape || 'Almond');
  const [length, setLength] = useState<NailLengthOption>('Medium');
  const [preferredDate, setPreferredDate] = useState<string>('');
  const [timeWindow, setTimeWindow] = useState<string>(STUDIO_CONFIG.timeWindows[0]);
  const [clientName, setClientName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [submitted, setSubmitted] = useState<SubmittedEnquiry | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync when user clicks "BOOK THIS SERVICE" or "BOOK THIS LOOK"
  useEffect(() => {
    if (prefill.nonce > 0) {
      setServiceId(prefill.serviceId);
      if (prefill.shape) setShape(prefill.shape);
      if (prefill.designTitle) {
        setNotes((prev) =>
          prev.includes(prefill.designTitle!)
            ? prev
            : `Inspired by "${prefill.designTitle}" from The Rosé Collection.${prev ? ` ${prev}` : ''}`
        );
      }
      setSubmitted(null);
      setFormError('');
    }
  }, [prefill]);

  // Restore last local enquiry summary on return visits
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SubmittedEnquiry;
        if (parsed && parsed.referenceId) {
          setSubmitted(parsed);
        }
      }
    } catch {
      // Ignore storage parsing errors
    }
  }, []);

  const selectedService =
    STUDIO_CONFIG.services.find((s) => s.id === serviceId) ?? STUDIO_CONFIG.services[0];

  const activeAddOns = STUDIO_CONFIG.addOns.filter((a) => selectedAddOns.includes(a.id));
  const estimatedTotalZar =
    selectedService.startingPriceZar +
    activeAddOns.reduce((acc, item) => acc + item.priceZar, 0);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = clientName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name so we can address your enquiry.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 7) {
      setFormError('Please enter a valid contact or WhatsApp number.');
      return;
    }
    if (!preferredDate) {
      setFormError('Please select a preferred appointment date.');
      return;
    }

    const record: SubmittedEnquiry = {
      referenceId: `RS-${Math.floor(1000 + Math.random() * 9000)}`,
      clientName: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      serviceName: selectedService.name,
      addOnNames: activeAddOns.map((a) => a.name),
      shape,
      length,
      preferredDate,
      timeWindow,
      estimatedTotalZar,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('en-ZA', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota errors
    }

    setSubmitted(record);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!submitted) return;
    const summaryText = [
      `ROSÉ SUGARCOAT STUDIO — Appointment Enquiry (${submitted.referenceId})`,
      `Client: ${submitted.clientName} (${submitted.phone} · ${submitted.email})`,
      `Service: ${submitted.serviceName}`,
      submitted.addOnNames.length > 0 ? `Add-Ons: ${submitted.addOnNames.join(', ')}` : null,
      `Shape & Length: ${submitted.shape} · ${submitted.length}`,
      `Preferred Slot: ${submitted.preferredDate} · ${submitted.timeWindow}`,
      `Estimated Demo Total: From R${submitted.estimatedTotalZar} (subject to studio confirmation)`,
      submitted.notes ? `Notes: ${submitted.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <section
      id="booking"
      className="relative bg-[#572B3A] text-[#FFF9F3] py-20 lg:py-28 overflow-hidden"
    >
      <AmbientMotionLayer tone="dark" density="subtle" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Studio Contact & Concierge Column */}
          <div id="contact" className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs tracking-[0.26em] uppercase text-[#D6B77B] font-medium">
                {STUDIO_CONFIG.slogans.bookingSlogan}
              </p>
              <h2
                className="mt-3 font-script font-normal text-[#FFF9F3] leading-[1.08] text-balance py-1"
                style={{ fontSize: 'clamp(2.65rem, 4.4vw, 4.15rem)' }}
              >
                Reserve Your Moment
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#E9D9CC]/85">
                Select your preferred treatment, nail silhouette, and date below. Our concierge
                will confirm availability and finalise bespoke artistry pricing with you directly.
              </p>
            </div>

            {/* Studio Details Card */}
            <div className="border border-[#FFF9F3]/20 bg-[#33252A]/45 p-7 space-y-6">
              <div>
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#D6B77B] font-semibold">
                  Atelier Concierge
                </p>
                <p className="mt-1 text-xs text-[#E9D9CC]/70">{STUDIO_CONFIG.locationLabel}</p>
              </div>

              <div className="space-y-4 text-sm text-[#FFF9F3]/90">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D6B77B] mt-1 shrink-0" />
                  <div>
                    <p>{STUDIO_CONFIG.addressLine1}</p>
                    <p className="text-[#E9D9CC]/75">{STUDIO_CONFIG.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#D6B77B] shrink-0" />
                  <span className="tabular-nums">{STUDIO_CONFIG.phoneDisplay}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#D6B77B] shrink-0" />
                  <span>{STUDIO_CONFIG.email}</span>
                </div>
              </div>

              <div className="pt-5 border-t border-[#FFF9F3]/15">
                <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#D6B77B] mb-3">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Studio Hours</span>
                </div>
                <div className="space-y-2 text-xs text-[#E9D9CC]/85">
                  {STUDIO_CONFIG.hours.map((row) => (
                    <div key={row.days} className="flex items-center justify-between gap-4">
                      <span>{row.days}</span>
                      <span className="tabular-nums text-[#FFF9F3]">{row.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Booking Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FFF9F3] text-[#33252A] border border-[#D6B77B]/50 p-6 sm:p-10">
            {submitted ? (
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E9D9CC]">
                  <div>
                    <p className="text-xs tracking-[0.22em] uppercase text-[#C98F9A] font-semibold">
                      Appointment Enquiry Prepared
                    </p>
                    <h3 className="mt-2 font-editorial text-3xl font-medium text-[#572B3A]">
                      Thank you, {submitted.clientName}.
                    </h3>
                  </div>
                  <span className="text-xs tracking-[0.18em] uppercase font-semibold text-[#572B3A] tabular-nums">
                    Ref {submitted.referenceId}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[#33252A]/85">
                  Your bespoke appointment enquiry has been formatted below. Copy your summary for
                  instant WhatsApp or email confirmation, or modify your preferences anytime.
                </p>

                <div className="bg-[#FAF2EA] border border-[#E9D9CC] p-6 space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#33252A]/65">Selected Service</span>
                    <span className="font-semibold text-[#572B3A] text-right">
                      {submitted.serviceName}
                    </span>
                  </div>
                  {submitted.addOnNames.length > 0 && (
                    <div className="flex justify-between gap-4">
                      <span className="text-[#33252A]/65">Add-Ons</span>
                      <span className="text-right text-[#572B3A]">
                        {submitted.addOnNames.join(', ')}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between gap-4">
                    <span className="text-[#33252A]/65">Silhouette</span>
                    <span className="text-[#572B3A]">
                      {submitted.shape} · {submitted.length}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#33252A]/65">Preferred Slot</span>
                    <span className="text-[#572B3A] tabular-nums">
                      {submitted.preferredDate} · {submitted.timeWindow}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-[#E9D9CC] flex justify-between gap-4 items-baseline">
                    <span className="text-xs tracking-[0.16em] uppercase text-[#33252A]/70">
                      Estimated Demonstration Total
                    </span>
                    <span className="text-xl font-semibold text-[#572B3A] tabular-nums">
                      From R{submitted.estimatedTotalZar}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#33252A]/70">{STUDIO_CONFIG.priceDisclaimer}</p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 px-6 py-3 text-xs tracking-[0.18em] uppercase font-semibold bg-[#572B3A] text-[#FFF9F3] hover:bg-[#33252A] rounded-sm transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#D6B77B]" />
                        <span>Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#D6B77B]" />
                        <span>Copy Enquiry Summary</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="px-6 py-3 text-xs tracking-[0.18em] uppercase font-semibold border border-[#E9D9CC] text-[#572B3A] hover:bg-[#F6E5E7]/60 rounded-sm transition-colors"
                  >
                    New Appointment Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="pb-5 border-b border-[#E9D9CC] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-3xl font-medium text-[#572B3A]">
                    Appointment Enquiry
                  </h3>
                  <span className="text-xs text-[#C98F9A] tracking-[0.16em] uppercase font-semibold">
                    Quick &amp; Effortless
                  </span>
                </div>

                {/* Service Selector */}
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-xs tracking-[0.16em] uppercase font-semibold text-[#572B3A] mb-2"
                  >
                    Preferred Treatment
                  </label>
                  <select
                    id="booking-service"
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FAF2EA] border border-[#E9D9CC] text-sm text-[#33252A] rounded-sm focus:outline-none focus:border-[#572B3A]"
                  >
                    {STUDIO_CONFIG.services.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.priceLabel} · {s.duration})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Nail Shape & Length */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <span className="block text-xs tracking-[0.16em] uppercase font-semibold text-[#572B3A] mb-2">
                      Nail Shape
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {STUDIO_CONFIG.nailShapes.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setShape(item)}
                          className={`px-3 py-2 text-xs rounded-sm border transition-colors ${
                            shape === item
                              ? 'bg-[#572B3A] text-[#FFF9F3] border-[#572B3A]'
                              : 'bg-[#FAF2EA] text-[#33252A] border-[#E9D9CC] hover:border-[#C98F9A]'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs tracking-[0.16em] uppercase font-semibold text-[#572B3A] mb-2">
                      Preferred Length
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {STUDIO_CONFIG.nailLengths.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setLength(item)}
                          className={`px-3.5 py-2 text-xs rounded-sm border transition-colors ${
                            length === item
                              ? 'bg-[#572B3A] text-[#FFF9F3] border-[#572B3A]'
                              : 'bg-[#FAF2EA] text-[#33252A] border-[#E9D9CC] hover:border-[#C98F9A]'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Optional Add-Ons */}
                <div>
                  <span className="block text-xs tracking-[0.16em] uppercase font-semibold text-[#572B3A] mb-2">
                    Optional Enhancements
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {STUDIO_CONFIG.addOns.map((addon) => {
                      const active = selectedAddOns.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddOn(addon.id)}
                          aria-pressed={active}
                          className={`flex items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs rounded-sm border transition-colors ${
                            active
                              ? 'bg-[#F6E5E7] border-[#572B3A] text-[#572B3A] font-medium'
                              : 'bg-[#FAF2EA] border-[#E9D9CC] text-[#33252A] hover:border-[#C98F9A]'
                          }`}
                        >
                          <span>{addon.name}</span>
                          <span className="tabular-nums shrink-0 font-semibold">
                            {addon.priceLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Date & Time Window */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs tracking-[0.16em] uppercase font-semibold text-[#572B3A] mb-2"
                    >
                      Preferred Date
                    </label>
                    <div className="relative">
                      <input
                        id="booking-date"
                        type="date"
                        min={todayIso}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-4 py-3 bg-[#FAF2EA] border border-[#E9D9CC] text-sm text-[#33252A] rounded-sm focus:outline-none focus:border-[#572B3A]"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-xs tracking-[0.16em] uppercase font-semibold text-[#572B3A] mb-2"
                    >
                      Preferred Window
                    </label>
                    <select
                      id="booking-time"
                      value={timeWindow}
                      onChange={(e) => setTimeWindow(e.target.value)}
                      className="w-full px-4 py-3 bg-[#FAF2EA] border border-[#E9D9CC] text-sm text-[#33252A] rounded-sm focus:outline-none focus:border-[#572B3A]"
                    >
                      {STUDIO_CONFIG.timeWindows.map((win) => (
                        <option key={win} value={win}>
                          {win}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Client Details */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-xs tracking-[0.16em] uppercase font-semibold text-[#572B3A] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      placeholder="Your name"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF2EA] border border-[#E9D9CC] text-sm text-[#33252A] rounded-sm focus:outline-none focus:border-[#572B3A]"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="client-email"
                      className="block text-xs tracking-[0.16em] uppercase font-semibold text-[#572B3A] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF2EA] border border-[#E9D9CC] text-sm text-[#33252A] rounded-sm focus:outline-none focus:border-[#572B3A]"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="client-phone"
                      className="block text-xs tracking-[0.16em] uppercase font-semibold text-[#572B3A] mb-2"
                    >
                      Mobile / WhatsApp
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      placeholder="+27 82 000 0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF2EA] border border-[#E9D9CC] text-sm text-[#33252A] rounded-sm focus:outline-none focus:border-[#572B3A]"
                      required
                    />
                  </div>
                </div>

                {/* Inspiration Notes */}
                <div>
                  <label
                    htmlFor="client-notes"
                    className="block text-xs tracking-[0.16em] uppercase font-semibold text-[#572B3A] mb-2"
                  >
                    Design Inspiration &amp; Notes
                  </label>
                  <textarea
                    id="client-notes"
                    rows={3}
                    placeholder="Tell us about your preferred colour palette, occasion, or reference plate..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FAF2EA] border border-[#E9D9CC] text-sm text-[#33252A] rounded-sm focus:outline-none focus:border-[#572B3A]"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#8C1D2E]">
                    {formError}
                  </p>
                )}

                {/* Estimate & Submit Footer */}
                <div className="pt-4 border-t border-[#E9D9CC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#33252A]/65">
                      Estimated Demonstration Total
                    </p>
                    <p className="text-2xl font-semibold text-[#572B3A] tabular-nums">
                      From R{estimatedTotalZar}
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs tracking-[0.2em] uppercase font-semibold whitespace-nowrap bg-[#D6B77B] text-[#33252A] hover:bg-[#c8a665] rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#572B3A]"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>REQUEST APPOINTMENT</span>
                  </button>
                </div>

                <p className="text-[11px] text-[#33252A]/65">{STUDIO_CONFIG.priceDisclaimer}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
