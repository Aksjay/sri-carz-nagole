import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_CARDS } from '../data/cars';
import { CarCategory } from '../types';

interface CategoryStripProps {
  onSelectCategory: (cat: CarCategory) => void;
}

export function CategoryStrip({ onSelectCategory }: CategoryStripProps) {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-[1.9rem] leading-[1.08] font-extrabold text-[#0E1E33] sm:text-[2.5rem]">
            Shop by Body Style
          </h2>
          <p className="mt-2.5 max-w-xl text-[15px] text-[#4A5B72]">
            From starter city automatics to 7-seater family Innovas, electric SUVs, and pre-owned
            German luxury.
          </p>
        </div>
        <a
          href="#inventory"
          className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-bold text-[#184078] hover:text-[#2E7D2B]"
        >
          <span>View all inventory</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      {/* Asymmetric Showroom Grid */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORY_CARDS.map((item) => (
          <button
            key={item.category}
            type="button"
            onClick={() => onSelectCategory(item.category)}
            className="car-card group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#DFE5EE] bg-white text-left transition-all duration-300 hover:border-[#184078]/40 hover:shadow-[0_18px_40px_rgba(14,30,51,0.09)]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAEEF3]">
              <img
                src={item.image}
                alt={`${item.label} at Sri Carz Nagole`}
                className="car-photo h-full w-full object-cover"
                loading="lazy"
              />
              <span className="tabular-nums absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11.5px] font-bold text-[#184078] shadow-sm">
                {item.range}
              </span>
            </div>
            <div className="flex flex-1 items-center justify-between gap-3 p-4 sm:p-5">
              <div>
                <h3 className="font-display text-[1.12rem] font-extrabold text-[#0E1E33] group-hover:text-[#184078]">
                  {item.label}
                </h3>
                <p className="mt-0.5 text-[13px] text-[#4A5B72]">{item.desc}</p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2F6FB] text-[#184078] transition-colors group-hover:bg-[#184078] group-hover:text-white">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
