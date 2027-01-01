import { useMemo } from 'react';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { CARS } from '../data/cars';
import { CarCategory, CarListing, FuelType, Transmission } from '../types';
import { CarCard } from './CarCard';

interface InventorySectionProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  selectedCategory: CarCategory | 'All';
  onCategoryChange: (cat: CarCategory | 'All') => void;
  selectedBudget: string;
  onBudgetChange: (b: string) => void;
  selectedFuel: FuelType | 'All';
  onFuelChange: (f: FuelType | 'All') => void;
  selectedTransmission: Transmission | 'All';
  onTransmissionChange: (t: Transmission | 'All') => void;
  sortBy: string;
  onSortChange: (s: string) => void;
  shortlistIds: string[];
  onToggleSave: (id: string) => void;
  onOpenDetails: (car: CarListing) => void;
  onResetFilters: () => void;
}

const CATEGORY_TABS: Array<CarCategory | 'All'> = [
  'All',
  'SUV',
  'Hatchback',
  'MPV',
  'Sedan',
  'EV',
  'Luxury',
];

export function InventorySection({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedBudget,
  onBudgetChange,
  selectedFuel,
  onFuelChange,
  selectedTransmission,
  onTransmissionChange,
  sortBy,
  onSortChange,
  shortlistIds,
  onToggleSave,
  onOpenDetails,
  onResetFilters,
}: InventorySectionProps) {
  const filteredCars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = CARS.filter((car) => {
      if (selectedCategory !== 'All' && car.category !== selectedCategory) return false;
      if (selectedFuel !== 'All' && car.fuel !== selectedFuel) return false;
      if (selectedTransmission !== 'All' && car.transmission !== selectedTransmission) return false;

      if (selectedBudget === 'under5' && car.priceLakhs >= 5) return false;
      if (selectedBudget === '5to10' && (car.priceLakhs < 5 || car.priceLakhs > 10)) return false;
      if (selectedBudget === '10to15' && (car.priceLakhs < 10 || car.priceLakhs > 15)) return false;
      if (selectedBudget === 'above15' && car.priceLakhs <= 15) return false;

      if (q) {
        const hay =
          `${car.year} ${car.brand} ${car.model} ${car.variant} ${car.fuel} ${car.transmission} ${car.category} ${car.color}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price_asc':
        sorted.sort((a, b) => a.priceLakhs - b.priceLakhs);
        break;
      case 'price_desc':
        sorted.sort((a, b) => b.priceLakhs - a.priceLakhs);
        break;
      case 'year_desc':
        sorted.sort((a, b) => b.year - a.year || a.kmDriven - b.kmDriven);
        break;
      case 'km_asc':
        sorted.sort((a, b) => a.kmDriven - b.kmDriven);
        break;
      default:
        break;
    }
    return sorted;
  }, [
    searchQuery,
    selectedCategory,
    selectedBudget,
    selectedFuel,
    selectedTransmission,
    sortBy,
  ]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedBudget !== 'all' ||
    selectedFuel !== 'All' ||
    selectedTransmission !== 'All';

  return (
    <section
      id="inventory"
      className="border-t border-[#DFE5EE] bg-white py-16 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-[1.9rem] leading-[1.08] font-extrabold text-[#0E1E33] sm:text-[2.5rem]">
              Featured Showroom Stock
            </h2>
            <p className="mt-2.5 max-w-2xl text-[15px] text-[#4A5B72]">
              Handpicked cars from Sri Carz Nagole’s rotating 200+ vehicle lot. Green price tags
              reflect verified <span className="font-semibold text-[#246722]">@sri.carz_nagole</span>{' '}
              Instagram posts; confirm live availability on WhatsApp before visiting.
            </p>
          </div>
          <div className="tabular-nums shrink-0 text-[13.5px] font-bold text-[#184078]">
            Showing {filteredCars.length} of {CARS.length} highlighted cars
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="no-scrollbar mt-8 flex items-center gap-2 overflow-x-auto pb-1">
          {CATEGORY_TABS.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(cat)}
                className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-[13px] font-bold transition-colors ${
                  active
                    ? 'border-[#184078] bg-[#184078] text-white'
                    : 'border-[#DFE5EE] bg-[#F6F7F9] text-[#284061] hover:border-[#184078]/40 hover:bg-white'
                }`}
              >
                {cat === 'All' ? 'All Cars' : cat}
              </button>
            );
          })}
        </div>

        {/* Filter Toolbar */}
        <div className="mt-4 grid gap-3 rounded-2xl border border-[#DFE5EE] bg-[#F6F7F9] p-3 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,1fr)_auto]">
          <label className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#4A5B72]" />
            <span className="sr-only">Filter inventory by keyword</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search model, variant, color…"
              className="h-10 w-full rounded-xl border border-[#DFE5EE] bg-white pl-9 pr-3 text-[13.5px] font-medium text-[#0E1E33] placeholder:text-[#63748C] focus:border-[#184078] focus:outline-none"
            />
          </label>

          <select
            aria-label="Filter by budget"
            value={selectedBudget}
            onChange={(e) => onBudgetChange(e.target.value)}
            className="h-10 cursor-pointer rounded-xl border border-[#DFE5EE] bg-white px-3 text-[13px] font-semibold text-[#0E1E33] focus:border-[#184078] focus:outline-none"
          >
            <option value="all">All Budgets</option>
            <option value="under5">Under ₹5 Lakh</option>
            <option value="5to10">₹5L – ₹10L</option>
            <option value="10to15">₹10L – ₹15L</option>
            <option value="above15">Above ₹15L</option>
          </select>

          <select
            aria-label="Filter by fuel type"
            value={selectedFuel}
            onChange={(e) => onFuelChange(e.target.value as FuelType | 'All')}
            className="h-10 cursor-pointer rounded-xl border border-[#DFE5EE] bg-white px-3 text-[13px] font-semibold text-[#0E1E33] focus:border-[#184078] focus:outline-none"
          >
            <option value="All">All Fuels</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Electric">Electric</option>
            <option value="CNG">CNG</option>
          </select>

          <select
            aria-label="Filter by transmission"
            value={selectedTransmission}
            onChange={(e) => onTransmissionChange(e.target.value as Transmission | 'All')}
            className="h-10 cursor-pointer rounded-xl border border-[#DFE5EE] bg-white px-3 text-[13px] font-semibold text-[#0E1E33] focus:border-[#184078] focus:outline-none"
          >
            <option value="All">All Gearboxes</option>
            <option value="Automatic">Automatic</option>
            <option value="Manual">Manual</option>
          </select>

          <div className="relative flex items-center">
            <SlidersHorizontal className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#4A5B72]" />
            <select
              aria-label="Sort inventory"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="h-10 w-full cursor-pointer rounded-xl border border-[#DFE5EE] bg-white pl-8 pr-3 text-[13px] font-semibold text-[#0E1E33] focus:border-[#184078] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="year_desc">Model: Newest First</option>
              <option value="km_asc">KM: Lowest Driven</option>
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#DFE5EE] bg-white px-3.5 text-[13px] font-bold text-[#184078] transition-colors hover:bg-[#E6EDF6]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>

        {/* Grid or Empty State */}
        {filteredCars.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                saved={shortlistIds.includes(car.id)}
                onToggleSave={onToggleSave}
                onOpenDetails={onOpenDetails}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-[#C7D3E3] bg-[#F6F7F9] px-6 py-14 text-center">
            <h3 className="font-display text-[1.25rem] font-extrabold text-[#0E1E33]">
              No matching cars in this spotlight
            </h3>
            <p className="mx-auto mt-2 max-w-md text-[14px] text-[#4A5B72]">
              Our Nagole yard holds 200+ rotating vehicles. Reset your filters or message us on
              WhatsApp with your budget and preferred model.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#184078] px-5 text-[13.5px] font-bold text-white hover:bg-[#123159]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Clear All Filters</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
