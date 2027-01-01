import { useEffect } from 'react';
import { Heart, MessageCircle, Trash2, X } from 'lucide-react';
import { CARS, DEALERSHIP } from '../data/cars';
import { CarListing } from '../types';
import { buildWhatsAppUrl, formatKm, formatLakhs } from '../utils/format';

interface ShortlistDrawerProps {
  open: boolean;
  shortlistIds: string[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onOpenDetails: (car: CarListing) => void;
}

export function ShortlistDrawer({
  open,
  shortlistIds,
  onClose,
  onRemove,
  onOpenDetails,
}: ShortlistDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const savedCars = CARS.filter((c) => shortlistIds.includes(c.id));
  const summaryLines = savedCars
    .map(
      (c, i) =>
        `${i + 1}. ${c.year} ${c.brand} ${c.model} ${c.variant} — ${formatLakhs(c.priceLakhs)} (${formatKm(c.kmDriven)})`
    )
    .join('\n');

  const waListUrl = buildWhatsAppUrl(
    DEALERSHIP.whatsappDigits,
    `Hi Sri Carz Nagole! Please share live availability and photos for my shortlisted cars:\n${summaryLines}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#081526]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shortlisted cars"
      onClick={onClose}
    >
      <div
        className="animate-drawer-in flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#DFE5EE] px-5 py-4">
          <div className="flex items-center gap-2">
            <Heart className="h-4.5 w-4.5 fill-[#2E7D2B] text-[#2E7D2B]" />
            <h2 className="font-display text-[1.15rem] font-extrabold text-[#0E1E33]">
              Saved Shortlist ({savedCars.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortlist"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F2F6FB] text-[#0E1E33] hover:bg-[#E6EDF6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {savedCars.length === 0 ? (
            <div className="py-16 text-center">
              <Heart className="mx-auto h-10 w-10 text-[#C7D3E3]" />
              <h3 className="font-display mt-3 text-[1.05rem] font-extrabold text-[#0E1E33]">
                No cars saved yet
              </h3>
              <p className="mt-1.5 text-[13.5px] text-[#4A5B72]">
                Tap the heart icon on any car to compare your picks and send your shortlist to Sri
                Carz on WhatsApp in one tap.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {savedCars.map((car) => (
                <li
                  key={car.id}
                  className="flex gap-3 rounded-2xl border border-[#DFE5EE] bg-[#F6F7F9] p-2.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenDetails(car);
                    }}
                    className="h-20 w-24 shrink-0 cursor-pointer overflow-hidden rounded-xl bg-[#EAEEF3]"
                  >
                    <img
                      src={car.image}
                      alt={`${car.brand} ${car.model}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenDetails(car);
                      }}
                      className="font-display block cursor-pointer truncate text-left text-[0.98rem] font-extrabold text-[#0E1E33] hover:text-[#184078]"
                    >
                      {car.year} {car.brand} {car.model}
                    </button>
                    <p className="truncate text-[12px] text-[#4A5B72]">{car.variant}</p>
                    <div className="tabular-nums mt-1.5 text-[13.5px] font-extrabold text-[#184078]">
                      {formatLakhs(car.priceLakhs)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(car.id)}
                    aria-label={`Remove ${car.model} from shortlist`}
                    className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#4A5B72] hover:bg-white hover:text-[#B91C1C]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {savedCars.length > 0 && (
          <div className="border-t border-[#DFE5EE] bg-[#F6F7F9] p-5">
            <a
              href={waListUrl}
              target="_blank"
              rel="noreferrer"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2E7D2B] text-[14px] font-bold text-white shadow-[0_8px_22px_rgba(46,125,43,0.28)] hover:bg-[#246722]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send All {savedCars.length} Cars on WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
