import { Facebook, Instagram, MessageCircle, Phone, Youtube } from 'lucide-react';
import { DEALERSHIP } from '../data/cars';
import { buildWhatsAppUrl } from '../utils/format';

export function Footer() {
  const waUrl = buildWhatsAppUrl(
    DEALERSHIP.whatsappDigits,
    'Hi Sri Carz Nagole! I have an enquiry from your website.'
  );

  return (
    <footer className="bg-[#081526] pb-24 pt-16 text-white md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/12 pb-12 md:grid-cols-[1.35fr_1fr_1fr]">
          {/* Brand Column */}
          <div>
            <div className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-2.5">
              <img
                src="./logo-transparent.png"
                alt="Sri Carz — Wide Choices, Quality Rides!"
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[#B4C6DE]">
              Multi-brand pre-owned car dealership in Nagole, Uppal, Hyderabad. Wide choices from
              budget hatchbacks to family SUVs, MPVs, EVs, and luxury cars.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={DEALERSHIP.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Sri Carz Nagole on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/16 text-white/90 transition-colors hover:border-[#48A040] hover:bg-[#48A040] hover:text-[#071506]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={DEALERSHIP.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Sri Carz Nagole on YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/16 text-white/90 transition-colors hover:border-[#48A040] hover:bg-[#48A040] hover:text-[#071506]"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={DEALERSHIP.facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Sri Carz Nagole on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/16 text-white/90 transition-colors hover:border-[#48A040] hover:bg-[#48A040] hover:text-[#071506]"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-[0.95rem] font-extrabold tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#B4C6DE]">
              <li>
                <a href="#inventory" className="hover:text-white">
                  Featured Showroom Stock
                </a>
              </li>
              <li>
                <a href="#categories" className="hover:text-white">
                  Browse by Body Style
                </a>
              </li>
              <li>
                <a href="#finance" className="hover:text-white">
                  EMI &amp; Loan Calculator
                </a>
              </li>
              <li>
                <a href="#sell" className="hover:text-white">
                  Sell / Park &amp; Sell
                </a>
              </li>
              <li>
                <a href="#visit" className="hover:text-white">
                  Directions &amp; Hours
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-display text-[0.95rem] font-extrabold tracking-wide text-white">
              Nagole Showroom
            </h3>
            <p className="mt-4 text-[13.5px] leading-relaxed text-[#B4C6DE]">
              {DEALERSHIP.address}
            </p>
            <p className="mt-2.5 text-[13.5px] font-semibold text-[#73D16A]">
              {DEALERSHIP.hoursLabel}
            </p>
            <div className="mt-3 space-y-1">
              {DEALERSHIP.phones.map((num) => (
                <a
                  key={num}
                  href={`tel:${num.replace(/\s+/g, '')}`}
                  className="tabular-nums block text-[14px] font-bold text-white hover:text-[#73D16A]"
                >
                  {num}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-col justify-between gap-3 text-[12px] text-[#8EA5C4] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Sri Carz Nagole, Hyderabad. All rights reserved.</p>
          <p>
            Prices reflect public @sri.carz_nagole Instagram reels &amp; YouTube showcases where
            marked; confirm live availability before visiting Nagole Pillar No. 805.
          </p>
        </div>
      </div>

      {/* Mobile Sticky Quick-Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#DFE5EE] bg-white/95 p-2.5 shadow-[0_-8px_24px_rgba(8,21,38,0.12)] backdrop-blur-md md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={`tel:${DEALERSHIP.phones[0].replace(/\s+/g, '')}`}
            className="flex h-11 items-center justify-center gap-2 rounded-xl border border-[#184078] bg-white text-[13.5px] font-bold text-[#184078]"
          >
            <Phone className="h-4 w-4" />
            <span>Call Showroom</span>
          </a>
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#2E7D2B] text-[13.5px] font-bold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
