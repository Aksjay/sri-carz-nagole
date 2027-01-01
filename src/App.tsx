import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { CategoryStrip } from './components/CategoryStrip';
import { CarDetailModal } from './components/CarDetailModal';
import { EmiCalculatorSection } from './components/EmiCalculatorSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InventorySection } from './components/InventorySection';
import { SellCarSection } from './components/SellCarSection';
import { ShortlistDrawer } from './components/ShortlistDrawer';
import { ShowroomSection } from './components/ShowroomSection';
import { SocialSection } from './components/SocialSection';
import { CarCategory, CarListing, FuelType, Transmission } from './types';

gsap.registerPlugin(ScrollTrigger);

const SHORTLIST_KEY = 'sri_carz_nagole_shortlist_v1';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CarCategory | 'All'>('All');
  const [selectedBudget, setSelectedBudget] = useState('all');
  const [selectedFuel, setSelectedFuel] = useState<FuelType | 'All'>('All');
  const [selectedTransmission, setSelectedTransmission] = useState<Transmission | 'All'>('All');
  const [sortBy, setSortBy] = useState('featured');

  const [activeCar, setActiveCar] = useState<CarListing | null>(null);
  const [shortlistOpen, setShortlistOpen] = useState(false);
  const [shortlistIds, setShortlistIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SHORTLIST_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SHORTLIST_KEY, JSON.stringify(shortlistIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [shortlistIds]);

  // Smooth scrolling + restrained showroom entrance motion
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { opacity: 0.92, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const toggleShortlist = (id: string) => {
    setShortlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToInventory = () => {
    const el = document.getElementById('inventory');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedBudget('all');
    setSelectedFuel('All');
    setSelectedTransmission('All');
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-[#0E1E33]">
      <Header
        shortlistCount={shortlistIds.length}
        onOpenShortlist={() => setShortlistOpen(true)}
      />

      <main>
        <Hero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedBudget={selectedBudget}
          onBudgetChange={setSelectedBudget}
          onSubmitSearch={scrollToInventory}
        />

        <CategoryStrip
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            scrollToInventory();
          }}
        />

        <InventorySection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedBudget={selectedBudget}
          onBudgetChange={setSelectedBudget}
          selectedFuel={selectedFuel}
          onFuelChange={setSelectedFuel}
          selectedTransmission={selectedTransmission}
          onTransmissionChange={setSelectedTransmission}
          sortBy={sortBy}
          onSortChange={setSortBy}
          shortlistIds={shortlistIds}
          onToggleSave={toggleShortlist}
          onOpenDetails={(car) => setActiveCar(car)}
          onResetFilters={handleResetFilters}
        />

        <EmiCalculatorSection />

        <SellCarSection />

        <SocialSection />

        <ShowroomSection />
      </main>

      <Footer />

      <CarDetailModal
        car={activeCar}
        saved={activeCar ? shortlistIds.includes(activeCar.id) : false}
        onToggleSave={toggleShortlist}
        onClose={() => setActiveCar(null)}
      />

      <ShortlistDrawer
        open={shortlistOpen}
        shortlistIds={shortlistIds}
        onClose={() => setShortlistOpen(false)}
        onRemove={toggleShortlist}
        onOpenDetails={(car) => setActiveCar(car)}
      />
    </div>
  );
}
