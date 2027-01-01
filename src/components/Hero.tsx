import { FormEvent } from 'react';
import {
  ArrowRight,
  Clock,
  Instagram,
  MapPin,
  Search,
  Star,
} from 'lucide-react';
import { DEALERSHIP } from '../data/cars';
import { CarCategory } from '../types';
import { isShowroomOpenNowIST } from '../utils/format';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  selectedCategory: CarCategory | 'All';
  onCategoryChange: (cat: CarCategory | 'All') => void;
  selectedBudget: string;
  onBudgetChange: (b: string) => void;
  onSubmitSearch: () => void;
}

const CATEGORIES: Array<CarCategory | 'All'> = [
  'All',
  'SUV',
  'Hatchback',
  'MPV',
  'Sedan',
  'EV',
  'Luxury',
];

export function Hero({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedBudget,
  onBudgetChange,
  onSubmitSearch,
}: HeroProps) {
  const status = isShowroomOpenNowIST();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitSearch();
  };

  return (
    <section id="top" className="relative bg-[#081526]">
      {/* Architectural Showroom Canvas */}
      <div className="relative flex min-h-[680px] flex-col justify-end overflow-hidden pt-24 pb-10 sm:min-h-[720px] lg:min-h-[84svh] lg:max-h-[860px] lg:pb-12">
        <img
          src="./images/hero-showroom.jpg"
          alt="Sri Carz Nagole flagship multi-brand pre-owned car showroom in Hyderabad"
          className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-center"
        />

        {/* Directional readability scrims — keeps right-side SUV gleaming */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#081526]/95 via-[#081526]/74 to-[#081526]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#081526] via-[#081526]/25 to-[#081526]/40"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="hero-stagger font-display-wide text-[2.45rem] leading-[1.03] font-extrabold text-white sm:text-[3.5rem] lg:text-[4.25rem]">
              Wide Choices.
              <br />
              Quality Rides.
            </h1>

            <p className="hero-stagger mt-5 max-w-xl text-[15.5px] leading-relaxed text-[#D8E2F0] sm:text-[17px]">
              Hyderabad’s multi-brand pre-owned garage near Mini Shilparamam &amp; Nagole Metro
              Pillar No. 805. Inspect 200+ hatchbacks, SUVs, MPVs, EVs, and luxury cars under one
              roof.
            </p>

            {/* Primary Action Row */}
            <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#inventory"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#48A040] px-6 text-[14.5px] font-bold text-[#071506] shadow-[0_10px_28px_rgba(72,160,64,0.32)] transition-all hover:bg-[#5FB956]"
              >
                <span>Browse Live Stock</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#sell"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 bg-white/8 px-6 text-[14.5px] font-semibold text-white transition-colors hover:bg-white/16"
              >
                <span>Sell or Park &amp; Sell</span>
              </a>
            </div>
          </div>

          {/* Integrated Showroom Search & Filter Dock */}
          <form
            onSubmit={handleSubmit}
            className="hero-stagger mt-10 rounded-2xl border border-white/16 bg-white p-3 shadow-[0_24px_60px_rgba(4,12,24,0.45)] sm:p-4"
            aria-label="Quick car inventory search"
          >
            <div className="grid gap-3 md:grid-cols-[1.6fr_1fr_auto]">
              <label className="relative flex items-center">
                <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#4A5B72]" />
                <span className="sr-only">Search by brand or model</span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search Creta, Innova, Seltos, Nexon EV, Polo…"
                  className="h-12 w-full rounded-xl border border-[#DFE5EE] bg-[#F6F7F9] pl-10 pr-4 text-[14px] font-medium text-[#0E1E33] placeholder:text-[#63748C] focus:border-[#184078] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="relative flex items-center">
                <span className="sr-only">Budget range</span>
                <select
                  value={selectedBudget}
                  onChange={(e) => onBudgetChange(e.target.value)}
                  className="h-12 w-full cursor-pointer rounded-xl border border-[#DFE5EE] bg-[#F6F7F9] px-3.5 text-[14px] font-semibold text-[#0E1E33] focus:border-[#184078] focus:bg-white focus:outline-none"
                >
                  <option value="all">Any Budget</option>
                  <option value="under5">Under ₹5 Lakh</option>
                  <option value="5to10">₹5 Lakh – ₹10 Lakh</option>
                  <option value="10to15">₹10 Lakh – ₹15 Lakh</option>
                  <option value="above15">Above ₹15 Lakh</option>
                </select>
              </label>

              <button
                type="submit"
                className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#184078] px-7 text-[14px] font-bold text-white transition-colors hover:bg-[#123159]"
              >
                <span>Show Cars</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Category Quick Pills */}
            <div className="no-scrollbar mt-3 flex items-center gap-2 overflow-x-auto pb-0.5">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onCategoryChange(cat)}
                    className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                      active
                        ? 'bg-[#184078] text-white'
                        : 'bg-[#F2F6FB] text-[#284061] hover:bg-[#E6EDF6]'
                    }`}
                  >
                    {cat === 'All' ? 'All Body Styles' : cat}
                  </button>
                );
              })}
            </div>
          </form>
        </div>
      </div>

      {/* Architectural Proof Strip — Single hairline bar */}
      <div className="border-b border-[#DFE5EE] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[#EDF1F6] px-4 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 py-4 sm:px-4 first:sm:pl-0">
            <MapPin className="h-4 w-4 shrink-0 text-[#184078]" />
            <div className="min-w-0">
              <div className="tabular-nums text-[13.5px] font-extrabold text-[#0E1E33]">
                {DEALERSHIP.totalCarsLabel} Cars Ready
              </div>
              <div className="truncate text-[12px] text-[#4A5B72]">Nagole Pillar No. 805</div>
            </div>
          </div>

          <a
            href={DEALERSHIP.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 py-4 pl-3 transition-colors hover:bg-[#F6F7F9] sm:px-5"
          >
            <Instagram className="h-4 w-4 shrink-0 text-[#184078]" />
            <div className="min-w-0">
              <div className="tabular-nums text-[13.5px] font-extrabold text-[#0E1E33]">
                {DEALERSHIP.followersLabel} Followers
              </div>
              <div className="truncate text-[12px] text-[#4A5B72]">{DEALERSHIP.handle}</div>
            </div>
          </a>

          <div className="flex items-center gap-3 py-4 sm:px-5">
            <Star className="h-4 w-4 shrink-0 fill-[#2E7D2B] text-[#2E7D2B]" />
            <div className="min-w-0">
              <div className="tabular-nums text-[13.5px] font-extrabold text-[#0E1E33]">
                {DEALERSHIP.googleRating} / 5 Rated
              </div>
              <div className="truncate text-[12px] text-[#4A5B72]">
                {DEALERSHIP.googleReviewCount} Google reviews
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 py-4 pl-3 sm:px-5 last:sm:pr-0">
            <Clock
              className={`h-4 w-4 shrink-0 ${status.open ? 'text-[#2E7D2B]' : 'text-[#4A5B72]'}`}
            />
            <div className="min-w-0">
              <div
                className={`text-[13.5px] font-extrabold ${
                  status.open ? 'text-[#246722]' : 'text-[#0E1E33]'
                }`}
              >
                {status.open ? 'Open Right Now' : 'Open All 7 Days'}
              </div>
              <div className="truncate text-[12px] text-[#4A5B72]">10:30 AM – 8:00 PM IST</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
