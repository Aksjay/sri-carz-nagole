import { useEffect, useState } from 'react';
import { Heart, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { DEALERSHIP } from '../data/cars';
import { buildWhatsAppUrl } from '../utils/format';

interface HeaderProps {
  shortlistCount: number;
  onOpenShortlist: () => void;
}

const NAV_LINKS = [
  { label: 'Inventory', href: '#inventory' },
  { label: 'Categories', href: '#categories' },
  { label: 'EMI Calculator', href: '#finance' },
  { label: 'Sell Your Car', href: '#sell' },
  { label: 'Social', href: '#social' },
  { label: 'Visit Us', href: '#visit' },
];

export function Header({ shortlistCount, onOpenShortlist }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waHref = buildWhatsAppUrl(
    DEALERSHIP.whatsappDigits,
    'Hi Sri Carz Nagole! I visited your website and would like to know about currently available cars.'
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#DFE5EE] bg-white/95 py-2.5 shadow-[0_8px_30px_rgba(14,30,51,0.06)] backdrop-blur-md'
          : 'border-b border-white/10 bg-[#081526]/70 py-3.5 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-2.5 focus-visible:rounded-lg"
          aria-label="Sri Carz Nagole — Home"
        >
          <span
            className={`flex h-10 w-auto items-center justify-center rounded-lg px-1.5 transition-colors ${
              scrolled ? 'bg-transparent' : 'bg-white/95 shadow-sm'
            }`}
          >
            <img
              src="./logo-mark.png"
              alt="Sri Carz Handshake Car Mark"
              className="h-7 w-auto object-contain"
            />
          </span>
          <div className="leading-none">
            <div className="font-display text-[17px] font-extrabold tracking-tight sm:text-[18px]">
              <span className={scrolled ? 'text-[#184078]' : 'text-white'}>SRI </span>
              <span className={scrolled ? 'text-[#2E7D2B]' : 'text-[#73D16A]'}>CARZ</span>
            </div>
            <div
              className={`mt-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase ${
                scrolled ? 'text-[#4A5B72]' : 'text-white/75'
              }`}
            >
              Nagole · Hyderabad
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-semibold transition-colors ${
                scrolled
                  ? 'text-[#1F334E] hover:bg-[#F2F6FB] hover:text-[#184078]'
                  : 'text-white/90 hover:bg-white/10 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenShortlist}
            className={`relative flex h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-[13px] font-semibold transition-colors ${
              scrolled
                ? 'border-[#DFE5EE] bg-white text-[#0E1E33] hover:border-[#184078] hover:text-[#184078]'
                : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
            }`}
            aria-label={`Open shortlisted cars (${shortlistCount})`}
          >
            <Heart
              className={`h-4 w-4 ${shortlistCount > 0 ? 'fill-[#48A040] text-[#48A040]' : ''}`}
            />
            <span className="hidden sm:inline">Saved</span>
            {shortlistCount > 0 && (
              <span className="tabular-nums flex h-5 min-w-5 items-center justify-center rounded-full bg-[#2E7D2B] px-1 text-[11px] font-bold text-white">
                {shortlistCount}
              </span>
            )}
          </button>

          <a
            href={`tel:${DEALERSHIP.phones[0].replace(/\s+/g, '')}`}
            className={`hidden h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-[13px] font-semibold transition-colors 2xl:flex ${
              scrolled
                ? 'border-[#DFE5EE] text-[#184078] hover:bg-[#F2F6FB]'
                : 'border-white/25 text-white hover:bg-white/10'
            }`}
          >
            <Phone className="h-3.5 w-3.5" />
            <span className="tabular-nums">{DEALERSHIP.phones[0]}</span>
          </a>

          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="hidden h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#2E7D2B] px-4 text-[13px] font-bold text-white shadow-[0_6px_18px_rgba(46,125,43,0.28)] transition-all hover:bg-[#246722] sm:flex"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border lg:hidden ${
              scrolled
                ? 'border-[#DFE5EE] bg-white text-[#0E1E33]'
                : 'border-white/25 bg-white/10 text-white'
            }`}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileOpen && (
        <div className="border-t border-[#DFE5EE] bg-white px-4 pb-5 pt-3 shadow-xl lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#EDF1F6] py-3 text-[15px] font-semibold text-[#0E1E33] hover:text-[#184078]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={`tel:${DEALERSHIP.phones[0].replace(/\s+/g, '')}`}
              className="flex h-11 items-center justify-center gap-2 rounded-xl border border-[#184078] text-[13.5px] font-bold text-[#184078]"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#2E7D2B] text-[13.5px] font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
