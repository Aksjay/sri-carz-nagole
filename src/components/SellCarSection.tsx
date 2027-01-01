import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { DEALERSHIP } from '../data/cars';
import { buildWhatsAppUrl } from '../utils/format';

export function SellCarSection() {
  const [mode, setMode] = useState<'sell' | 'park'>('sell');
  const [brandModel, setBrandModel] = useState('');
  const [year, setYear] = useState('2020');
  const [km, setKm] = useState('');
  const [fuel, setFuel] = useState('Petrol');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!brandModel.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const waUrl = buildWhatsAppUrl(
    DEALERSHIP.whatsappDigits,
    `Hi Sri Carz Nagole! I'd like a ${mode === 'park' ? 'Park & Sell' : 'Direct Buyout'} valuation:\n• Car: ${brandModel} (${year})\n• Fuel: ${fuel}\n• KM Driven: ${km || 'Not specified'}\n• My Phone: ${phone}`
  );

  return (
    <section id="sell" className="border-b border-[#DFE5EE] bg-[#F6F7F9] py-18 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h2 className="font-display text-[1.95rem] leading-[1.08] font-extrabold text-[#0E1E33] sm:text-[2.65rem]">
              Sell Faster. Or Park &amp; Sell at Nagole.
            </h2>
            <p className="mt-3.5 max-w-xl text-[15.5px] leading-relaxed text-[#4A5B72]">
              Skip spam calls from classified portals. Drive straight to Nagole Metro Pillar No.
              805 for a fair market evaluation — or park your car inside our high-footfall yard
              and reach 83.4K+ local buyers on Instagram and YouTube.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  title: 'Instant On-Spot Valuation',
                  desc: 'Get a transparent market offer based on year, service history, and real Hyderabad demand.',
                },
                {
                  title: 'Park & Sell Showcase Yard',
                  desc: 'Keep control of your asking price while our team shoots walkaround reels and handles walk-ins.',
                },
                {
                  title: 'Structured RC & Paperwork Tracking',
                  desc: 'Clear written timelines for hypothecation closure, sale receipt, and RTO transfer documentation.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2E7D2B]" />
                  <div>
                    <h3 className="font-display text-[1rem] font-extrabold text-[#0E1E33]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[14px] text-[#4A5B72]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#DFE5EE] bg-white p-6 shadow-[0_18px_48px_rgba(14,30,51,0.06)] sm:p-8">
            {/* Mode Switch */}
            <div className="grid grid-cols-2 rounded-xl bg-[#F2F6FB] p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('sell');
                  setSubmitted(false);
                }}
                className={`h-10 cursor-pointer rounded-lg text-[13.5px] font-bold transition-all ${
                  mode === 'sell'
                    ? 'bg-[#184078] text-white shadow-sm'
                    : 'text-[#31455E] hover:text-[#184078]'
                }`}
              >
                Direct Buyout
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('park');
                  setSubmitted(false);
                }}
                className={`h-10 cursor-pointer rounded-lg text-[13.5px] font-bold transition-all ${
                  mode === 'park'
                    ? 'bg-[#184078] text-white shadow-sm'
                    : 'text-[#31455E] hover:text-[#184078]'
                }`}
              >
                Park &amp; Sell Yard
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#2E7D2B]/25 bg-[#F2FAF1] p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#2E7D2B]" />
                <h3 className="font-display mt-3 text-[1.2rem] font-extrabold text-[#1E561C]">
                  Valuation Summary Ready
                </h3>
                <p className="mt-2 text-[14px] text-[#284D27]">
                  <span className="font-bold">
                    {year} {brandModel}
                  </span>{' '}
                  ({fuel}
                  {km ? `, ${km} km` : ''}) prepared for{' '}
                  <span className="font-bold">{mode === 'park' ? 'Park & Sell' : 'Direct Offer'}</span>.
                  Send it straight to Sri Carz Nagole on WhatsApp for a quick callback.
                </p>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex h-11 items-center gap-2 rounded-xl bg-[#2E7D2B] px-5 text-[14px] font-bold text-white hover:bg-[#246722]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Valuation on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-3 block w-full cursor-pointer text-[12.5px] font-semibold text-[#4A5B72] underline underline-offset-4"
                >
                  Edit car details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-bold text-[#0E1E33]">
                    Car Make &amp; Model
                  </span>
                  <input
                    required
                    type="text"
                    value={brandModel}
                    onChange={(e) => setBrandModel(e.target.value)}
                    placeholder="e.g. Hyundai Creta SX, Maruti Swift ZXi"
                    className="h-11 w-full rounded-xl border border-[#DFE5EE] bg-[#F6F7F9] px-3.5 text-[14px] text-[#0E1E33] focus:border-[#184078] focus:bg-white focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-bold text-[#0E1E33]">
                      Model Year
                    </span>
                    <select
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      className="h-11 w-full cursor-pointer rounded-xl border border-[#DFE5EE] bg-[#F6F7F9] px-3 text-[14px] font-semibold text-[#0E1E33] focus:border-[#184078] focus:bg-white focus:outline-none"
                    >
                      {Array.from({ length: 16 }, (_, idx) => String(2026 - idx)).map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-bold text-[#0E1E33]">
                      Fuel Type
                    </span>
                    <select
                      value={fuel}
                      onChange={(e) => setFuel(e.target.value)}
                      className="h-11 w-full cursor-pointer rounded-xl border border-[#DFE5EE] bg-[#F6F7F9] px-3 text-[14px] font-semibold text-[#0E1E33] focus:border-[#184078] focus:bg-white focus:outline-none"
                    >
                      <option>Petrol</option>
                      <option>Diesel</option>
                      <option>Electric</option>
                      <option>CNG</option>
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-bold text-[#0E1E33]">
                      KM Driven
                    </span>
                    <input
                      type="text"
                      value={km}
                      onChange={(e) => setKm(e.target.value)}
                      placeholder="e.g. 42,000"
                      className="h-11 w-full rounded-xl border border-[#DFE5EE] bg-[#F6F7F9] px-3.5 text-[14px] text-[#0E1E33] focus:border-[#184078] focus:bg-white focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-bold text-[#0E1E33]">
                      WhatsApp Number
                    </span>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="h-11 w-full rounded-xl border border-[#DFE5EE] bg-[#F6F7F9] px-3.5 text-[14px] text-[#0E1E33] focus:border-[#184078] focus:bg-white focus:outline-none"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#184078] text-[14.5px] font-bold text-white transition-colors hover:bg-[#123159]"
                >
                  <span>
                    {mode === 'park' ? 'Request Park & Sell Slot' : 'Get My Car Valuation'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
