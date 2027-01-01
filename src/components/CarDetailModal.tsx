import { FormEvent, useEffect, useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  Fuel,
  Gauge,
  Heart,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  Play,
  Settings2,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { DEALERSHIP } from '../data/cars';
import { CarListing } from '../types';
import {
  buildWhatsAppUrl,
  calculateMonthlyEMI,
  formatINR,
  formatKm,
  formatLakhs,
} from '../utils/format';

interface CarDetailModalProps {
  car: CarListing | null;
  saved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
}

export function CarDetailModal({ car, saved, onToggleSave, onClose }: CarDetailModalProps) {
  const [downPct, setDownPct] = useState(20);
  const [tenure, setTenure] = useState(60);
  const [rate, setRate] = useState(10.5);
  const [visitName, setVisitName] = useState('');
  const [visitPhone, setVisitPhone] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    if (!car) return;
    setDownPct(20);
    setTenure(60);
    setRate(10.5);
    setBooked(false);
    setVisitName('');
    setVisitPhone('');
    setVisitDate('');

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [car, onClose]);

  if (!car) return null;

  const totalINR = car.priceLakhs * 100000;
  const downINR = totalINR * (downPct / 100);
  const loanINR = totalINR - downINR;
  const monthlyEmi = calculateMonthlyEMI(loanINR, rate, tenure);

  const waInquiry = buildWhatsAppUrl(
    DEALERSHIP.whatsappDigits,
    `Hi Sri Carz Nagole! I'd like to inspect the ${car.year} ${car.brand} ${car.model} ${car.variant} (${formatLakhs(car.priceLakhs)}, ${formatKm(car.kmDriven)}). Please share live availability and photos.`
  );

  const handleBook = (e: FormEvent) => {
    e.preventDefault();
    if (!visitName.trim() || !visitPhone.trim()) return;
    setBooked(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#081526]/70 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="car-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#DFE5EE] bg-white/95 px-5 py-3.5 backdrop-blur-md sm:px-7">
          <div className="min-w-0">
            <h2
              id="car-modal-title"
              className="font-display truncate text-[1.15rem] font-extrabold text-[#0E1E33] sm:text-[1.35rem]"
            >
              {car.year} {car.brand} {car.model} — {car.variant}
            </h2>
            <p className="truncate text-[12.5px] font-medium text-[#4A5B72]">
              {car.registration} · {car.ownership} · {DEALERSHIP.landmark}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(car.id)}
              className="flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#DFE5EE] px-3 text-[12.5px] font-bold text-[#0E1E33] hover:border-[#184078]"
            >
              <Heart
                className={`h-4 w-4 ${saved ? 'fill-[#2E7D2B] text-[#2E7D2B]' : 'text-[#4A5B72]'}`}
              />
              <span className="hidden sm:inline">{saved ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close car details"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F2F6FB] text-[#0E1E33] hover:bg-[#E6EDF6]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.25fr_1fr]">
          {/* Left Column: Image + Specs + Inspection */}
          <div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#EAEEF3]">
              <img
                src={car.image}
                alt={`${car.year} ${car.brand} ${car.model}`}
                className="h-full w-full object-cover"
              />
              {car.badge && (
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0B1E36] px-3 py-1 text-[11.5px] font-bold text-white">
                  {car.badge}
                </span>
              )}
            </div>

            <p className="mt-4 text-[14.5px] leading-relaxed text-[#31455E]">{car.summary}</p>

            {/* Key Spec Grid */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                { icon: Gauge, label: 'Kilometers', value: formatKm(car.kmDriven) },
                { icon: Fuel, label: 'Fuel Type', value: car.fuel },
                { icon: Settings2, label: 'Transmission', value: car.transmission },
                { icon: Users, label: 'Seating', value: `${car.seats} Seater` },
                { icon: Palette, label: 'Color', value: car.color },
                { icon: MapPin, label: 'Ownership', value: `${car.ownership} (${car.registration})` },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-[#EDF1F6] bg-[#F6F7F9] px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#4A5B72]">
                    <spec.icon className="h-3.5 w-3.5 text-[#184078]" />
                    <span>{spec.label}</span>
                  </div>
                  <div className="tabular-nums mt-1 text-[13.5px] font-extrabold text-[#0E1E33]">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Key Highlights */}
            <div className="mt-6">
              <h3 className="font-display text-[1rem] font-extrabold text-[#0E1E33]">
                Highlights
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {car.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-[#E6EDF6] px-3 py-1 text-[12.5px] font-semibold text-[#184078]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Inspection Checks */}
            <div className="mt-6 rounded-2xl border border-[#DFE5EE] bg-[#F2FAF1] p-4">
              <div className="flex items-center gap-2 font-display text-[0.98rem] font-extrabold text-[#1E561C]">
                <ShieldCheck className="h-4.5 w-4.5" />
                <span>Inspection Checklist Focus</span>
              </div>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {car.inspectionPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-[13px] font-medium text-[#223F21]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2E7D2B]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Price, Live EMI & Book Test Drive */}
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border border-[#DFE5EE] bg-[#F6F7F9] p-4">
              <div className="flex items-baseline justify-between gap-2">
                <div className="font-display tabular-nums text-[2rem] leading-none font-extrabold text-[#184078]">
                  {formatLakhs(car.priceLakhs)}
                </div>
                <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#4A5B72]">
                  {car.priceSource === 'channel' ? 'Channel ref.' : 'Est. guide price'}
                </span>
              </div>
              {car.inStockNote && (
                <p className="mt-2 text-[12.5px] text-[#4A5B72]">{car.inStockNote}</p>
              )}

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a
                  href={waInquiry}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#2E7D2B] px-3 text-[13.5px] font-bold text-white hover:bg-[#246722]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`tel:${DEALERSHIP.phones[0].replace(/\s+/g, '')}`}
                  className="flex h-11 items-center justify-center gap-2 rounded-xl border border-[#184078] bg-white px-3 text-[13.5px] font-bold text-[#184078] hover:bg-[#F2F6FB]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Showroom</span>
                </a>
              </div>
              {car.reelUrl && (
                <a
                  href={car.reelUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2.5 flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#DFE5EE] bg-white text-[13px] font-bold text-[#184078] transition-colors hover:border-[#184078] hover:bg-[#F2F6FB]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>
                    {car.priceSource === 'instagram'
                      ? 'Watch Original Instagram Reel'
                      : 'View Showroom Channel Video'}
                  </span>
                </a>
              )}

              {/* Inline EMI Calc */}
              <div className="mt-5 border-t border-[#DFE5EE] pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-bold text-[#0E1E33]">Estimated Monthly EMI</span>
                  <span className="font-display tabular-nums text-[1.25rem] font-extrabold text-[#246722]">
                    {formatINR(monthlyEmi)}/mo
                  </span>
                </div>

                <div className="mt-3 space-y-3">
                  <label className="block">
                    <div className="mb-1 flex justify-between text-[12px] font-semibold text-[#4A5B72]">
                      <span>Down Payment ({downPct}%)</span>
                      <span className="tabular-nums text-[#0E1E33]">{formatINR(downINR)}</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={60}
                      step={5}
                      value={downPct}
                      onChange={(e) => setDownPct(Number(e.target.value))}
                      className="sc-range-light"
                    />
                  </label>

                  <label className="block">
                    <div className="mb-1 flex justify-between text-[12px] font-semibold text-[#4A5B72]">
                      <span>Loan Tenure</span>
                      <span className="tabular-nums text-[#0E1E33]">{tenure} months</span>
                    </div>
                    <input
                      type="range"
                      min={12}
                      max={84}
                      step={6}
                      value={tenure}
                      onChange={(e) => setTenure(Number(e.target.value))}
                      className="sc-range-light"
                    />
                  </label>

                  <label className="block">
                    <div className="mb-1 flex justify-between text-[12px] font-semibold text-[#4A5B72]">
                      <span>Interest Rate (p.a.)</span>
                      <span className="tabular-nums text-[#0E1E33]">{rate.toFixed(1)}%</span>
                    </div>
                    <input
                      type="range"
                      min={8.5}
                      max={15}
                      step={0.5}
                      value={rate}
                      onChange={(e) => setRate(Number(e.target.value))}
                      className="sc-range-light"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Test Drive Booking */}
            <div className="rounded-2xl border border-[#DFE5EE] bg-white p-4">
              <div className="flex items-center gap-2 font-display text-[1rem] font-extrabold text-[#0E1E33]">
                <CalendarCheck className="h-4.5 w-4.5 text-[#184078]" />
                <span>Schedule a Nagole Test Drive</span>
              </div>

              {booked ? (
                <div className="mt-3 rounded-xl bg-[#F2FAF1] p-4 text-[13.5px] text-[#1E561C]">
                  <p className="font-bold">Visit request prepared for {visitName}!</p>
                  <p className="mt-1 text-[#2A4C29]">
                    Preferred date: {visitDate || 'Flexible'}. Confirm instantly on WhatsApp so
                    the car is parked ready at Pillar No. 805.
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      DEALERSHIP.whatsappDigits,
                      `Hi Sri Carz Nagole! Please book a test drive for ${car.year} ${car.brand} ${car.model} (${formatLakhs(car.priceLakhs)}). Name: ${visitName}, Phone: ${visitPhone}, Preferred date: ${visitDate || 'This week'}.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex h-10 items-center gap-2 rounded-xl bg-[#2E7D2B] px-4 text-[13px] font-bold text-white hover:bg-[#246722]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Booking via WhatsApp</span>
                  </a>
                </div>
              ) : (
                <form onSubmit={handleBook} className="mt-3 space-y-2.5">
                  <input
                    required
                    type="text"
                    value={visitName}
                    onChange={(e) => setVisitName(e.target.value)}
                    placeholder="Your name"
                    className="h-10 w-full rounded-xl border border-[#DFE5EE] px-3 text-[13.5px] focus:border-[#184078] focus:outline-none"
                  />
                  <input
                    required
                    type="tel"
                    value={visitPhone}
                    onChange={(e) => setVisitPhone(e.target.value)}
                    placeholder="Mobile / WhatsApp number"
                    className="h-10 w-full rounded-xl border border-[#DFE5EE] px-3 text-[13.5px] focus:border-[#184078] focus:outline-none"
                  />
                  <input
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    aria-label="Preferred visit date"
                    className="h-10 w-full rounded-xl border border-[#DFE5EE] px-3 text-[13.5px] text-[#31455E] focus:border-[#184078] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-10 w-full cursor-pointer rounded-xl bg-[#184078] text-[13.5px] font-bold text-white transition-colors hover:bg-[#123159]"
                  >
                    Prepare Test Drive Slot
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
