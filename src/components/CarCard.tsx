import { Fuel, Gauge, Heart, MessageCircle, Settings2 } from 'lucide-react';
import { DEALERSHIP } from '../data/cars';
import { CarListing } from '../types';
import {
  buildWhatsAppUrl,
  calculateMonthlyEMI,
  formatINR,
  formatKm,
  formatLakhs,
} from '../utils/format';

interface CarCardProps {
  car: CarListing;
  saved: boolean;
  onToggleSave: (id: string) => void;
  onOpenDetails: (car: CarListing) => void;
}

export function CarCard({ car, saved, onToggleSave, onOpenDetails }: CarCardProps) {
  const estEmi = calculateMonthlyEMI(car.priceLakhs * 100000 * 0.8, 10.5, 60);
  const waMessage = `Hi Sri Carz Nagole! I'm interested in the ${car.year} ${car.brand} ${car.model} ${car.variant} listed at ${formatLakhs(car.priceLakhs)} (${formatKm(car.kmDriven)}, ${car.fuel}, ${car.transmission}). Is it currently available at Nagole Metro Pillar 805?`;
  const waUrl = buildWhatsAppUrl(DEALERSHIP.whatsappDigits, waMessage);

  const sourceLabel =
    car.priceSource === 'instagram'
      ? car.priceNote || 'IG verified'
      : car.priceSource === 'channel'
        ? 'YouTube ref.'
        : 'Est. guide';

  return (
    <article className="car-card group flex flex-col overflow-hidden rounded-2xl border border-[#DFE5EE] bg-white transition-all duration-300 hover:border-[#184078]/35 hover:shadow-[0_20px_44px_rgba(14,30,51,0.09)]">
      {/* Studio Photo */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAEEF3]">
        <button
          type="button"
          onClick={() => onOpenDetails(car)}
          className="block h-full w-full cursor-pointer text-left"
          aria-label={`View details for ${car.year} ${car.brand} ${car.model}`}
        >
          <img
            src={car.image}
            alt={`${car.year} ${car.brand} ${car.model} ${car.variant}`}
            className="car-photo h-full w-full object-cover"
            loading="lazy"
          />
        </button>

        {car.badge && (
          <span
            className={`pointer-events-none absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide shadow-sm ${
              car.priceSource === 'instagram' || car.category === 'EV'
                ? 'bg-[#2E7D2B] text-white'
                : 'bg-[#0B1E36] text-white'
            }`}
          >
            {car.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => onToggleSave(car.id)}
          aria-label={saved ? `Remove ${car.model} from shortlist` : `Save ${car.model} to shortlist`}
          aria-pressed={saved}
          className="absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#0E1E33] shadow-sm transition-transform hover:scale-105"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              saved ? 'fill-[#2E7D2B] text-[#2E7D2B]' : 'text-[#4A5B72]'
            }`}
          />
        </button>

        <span className="tabular-nums pointer-events-none absolute bottom-2.5 left-3 rounded-md bg-[#0B1E36]/80 px-2 py-0.5 text-[11px] font-semibold text-white">
          {car.registration} · {car.color}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-display truncate text-[1.12rem] font-extrabold text-[#0E1E33]">
              {car.year} {car.brand} {car.model}
            </h3>
            <p className="truncate text-[13px] font-medium text-[#4A5B72]">{car.variant}</p>
          </div>
          <span className="shrink-0 rounded-md bg-[#F2F6FB] px-2 py-0.5 text-[11px] font-bold text-[#184078]">
            {car.category}
          </span>
        </div>

        {/* Specs Row */}
        <div className="mt-4 grid grid-cols-3 gap-2 border-y border-[#EDF1F6] py-3 text-[12px] font-semibold text-[#31455E]">
          <div className="flex items-center gap-1.5 truncate">
            <Gauge className="h-3.5 w-3.5 shrink-0 text-[#4A5B72]" />
            <span className="tabular-nums truncate">{formatKm(car.kmDriven)}</span>
          </div>
          <div className="flex items-center gap-1.5 truncate">
            <Fuel className="h-3.5 w-3.5 shrink-0 text-[#4A5B72]" />
            <span className="truncate">{car.fuel}</span>
          </div>
          <div className="flex items-center gap-1.5 truncate">
            <Settings2 className="h-3.5 w-3.5 shrink-0 text-[#4A5B72]" />
            <span className="truncate">{car.transmission}</span>
          </div>
        </div>

        {/* Pricing */}
        <div className="mt-4 flex items-end justify-between gap-2">
          <div>
            <div className="font-display tabular-nums text-[1.35rem] leading-none font-extrabold text-[#184078]">
              {formatLakhs(car.priceLakhs)}
            </div>
            <div className="tabular-nums mt-1 text-[12px] font-medium text-[#4A5B72]">
              Est. EMI {formatINR(estEmi)}/mo
            </div>
          </div>
          <span
            className={`rounded-md px-2 py-0.5 text-right text-[11px] font-bold ${
              car.priceSource === 'instagram'
                ? 'bg-[#E7F4E6] text-[#246722]'
                : 'bg-[#F2F6FB] text-[#4A5B72]'
            }`}
          >
            {sourceLabel}
          </span>
        </div>

        {/* Actions */}
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => onOpenDetails(car)}
            className="flex h-10 flex-1 cursor-pointer items-center justify-center rounded-xl bg-[#184078] px-3 text-[13px] font-bold text-white transition-colors hover:bg-[#123159]"
          >
            Inspect Car
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2E7D2B]/30 bg-[#F2FAF1] text-[#246722] transition-colors hover:bg-[#2E7D2B] hover:text-white"
            aria-label={`Ask about ${car.year} ${car.brand} ${car.model} on WhatsApp`}
            title="Enquire on WhatsApp"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
