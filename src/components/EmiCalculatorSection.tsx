import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { DEALERSHIP } from '../data/cars';
import { buildWhatsAppUrl, calculateMonthlyEMI, formatINR } from '../utils/format';

export function EmiCalculatorSection() {
  const [priceLakhs, setPriceLakhs] = useState(8.5);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(10.25);
  const [tenure, setTenure] = useState(60);

  const carPrice = priceLakhs * 100000;
  const downPayment = carPrice * (downPct / 100);
  const loanAmount = carPrice - downPayment;
  const emi = calculateMonthlyEMI(loanAmount, rate, tenure);
  const totalPayable = emi * tenure;
  const totalInterest = Math.max(0, totalPayable - loanAmount);

  const principalShare = totalPayable > 0 ? loanAmount / totalPayable : 0.8;
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const principalDash = circumference * principalShare;

  const waLoanUrl = buildWhatsAppUrl(
    DEALERSHIP.whatsappDigits,
    `Hi Sri Carz Nagole! I'm planning a used car loan:\n• Target Car Budget: ₹${priceLakhs.toFixed(2)} Lakh\n• Down Payment (${downPct}%): ${formatINR(downPayment)}\n• Loan Amount: ${formatINR(loanAmount)}\n• Tenure: ${tenure} months\n• Est. EMI: ${formatINR(emi)}/mo\nPlease share bank finance options & required documents.`
  );

  return (
    <section
      id="finance"
      className="navy-arch-grid relative overflow-hidden bg-[#0B1E36] py-18 text-white lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Controls */}
          <div>
            <h2 className="font-display text-[1.95rem] leading-[1.08] font-extrabold text-white sm:text-[2.65rem]">
              Plan Your Monthly EMI
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#C8D6EA]">
              Compare realistic down payments, bank interest rates, and tenures across our Nagole
              finance partners before stepping into the showroom.
            </p>

            <div className="mt-9 space-y-6">
              <div>
                <div className="mb-2.5 flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="emi-price"
                    className="text-[13.5px] font-semibold text-[#D6E2F2]"
                  >
                    Vehicle Price
                  </label>
                  <span className="font-display tabular-nums text-[1.25rem] font-extrabold text-white">
                    ₹{priceLakhs.toFixed(2)} Lakh
                  </span>
                </div>
                <input
                  id="emi-price"
                  type="range"
                  min={2}
                  max={30}
                  step={0.25}
                  value={priceLakhs}
                  onChange={(e) => setPriceLakhs(Number(e.target.value))}
                  className="sc-range"
                />
                <div className="tabular-nums mt-1 flex justify-between text-[11.5px] text-[#98AECB]">
                  <span>₹2L</span>
                  <span>₹15L</span>
                  <span>₹30L</span>
                </div>
              </div>

              <div>
                <div className="mb-2.5 flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="emi-down"
                    className="text-[13.5px] font-semibold text-[#D6E2F2]"
                  >
                    Down Payment ({downPct}%)
                  </label>
                  <span className="font-display tabular-nums text-[1.2rem] font-extrabold text-[#73D16A]">
                    {formatINR(downPayment)}
                  </span>
                </div>
                <input
                  id="emi-down"
                  type="range"
                  min={10}
                  max={60}
                  step={5}
                  value={downPct}
                  onChange={(e) => setDownPct(Number(e.target.value))}
                  className="sc-range"
                />
                <div className="tabular-nums mt-1 flex justify-between text-[11.5px] text-[#98AECB]">
                  <span>10%</span>
                  <span>35%</span>
                  <span>60%</span>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <div className="mb-2.5 flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="emi-rate"
                      className="text-[13.5px] font-semibold text-[#D6E2F2]"
                    >
                      Interest Rate
                    </label>
                    <span className="font-display tabular-nums text-[1.15rem] font-extrabold text-white">
                      {rate.toFixed(2)}%
                    </span>
                  </div>
                  <input
                    id="emi-rate"
                    type="range"
                    min={8.5}
                    max={15.5}
                    step={0.25}
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="sc-range"
                  />
                </div>

                <div>
                  <div className="mb-2.5 flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="emi-tenure"
                      className="text-[13.5px] font-semibold text-[#D6E2F2]"
                    >
                      Loan Tenure
                    </label>
                    <span className="font-display tabular-nums text-[1.15rem] font-extrabold text-white">
                      {tenure} mo
                    </span>
                  </div>
                  <input
                    id="emi-tenure"
                    type="range"
                    min={12}
                    max={84}
                    step={6}
                    value={tenure}
                    onChange={(e) => setTenure(Number(e.target.value))}
                    className="sc-range"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Readout Panel with SVG Donut */}
          <div className="rounded-3xl border border-white/14 bg-[#102948]/95 p-6 shadow-2xl sm:p-8">
            <div className="flex flex-col items-center">
              <div className="relative h-52 w-52">
                <svg
                  viewBox="0 0 200 200"
                  className="h-full w-full -rotate-90"
                  aria-label="Loan principal versus interest breakdown chart"
                >
                  <circle
                    cx="100"
                    cy="100"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="16"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r={radius}
                    fill="none"
                    stroke="#48A040"
                    strokeWidth="16"
                    strokeLinecap="round"
                    strokeDasharray={`${principalDash} ${circumference}`}
                    className="transition-all duration-300"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-[11.5px] font-semibold text-[#B4C6DE]">Monthly EMI</span>
                  <span className="font-display tabular-nums mt-0.5 text-[1.7rem] leading-none font-extrabold text-white">
                    {formatINR(emi)}
                  </span>
                  <span className="mt-1 text-[11px] font-medium text-[#98AECB]">
                    for {tenure} months
                  </span>
                </div>
              </div>

              <div className="mt-6 grid w-full grid-cols-2 gap-3 border-t border-white/12 pt-5">
                <div>
                  <div className="flex items-center gap-2 text-[12px] font-medium text-[#B4C6DE]">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#48A040]" />
                    <span>Principal Loan</span>
                  </div>
                  <div className="tabular-nums mt-1 text-[16px] font-extrabold text-white">
                    {formatINR(loanAmount)}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-[12px] font-medium text-[#B4C6DE]">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                    <span>Total Interest</span>
                  </div>
                  <div className="tabular-nums mt-1 text-[16px] font-extrabold text-white">
                    {formatINR(totalInterest)}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex w-full items-center justify-between border-t border-white/12 pt-4 text-[13px]">
                <span className="text-[#B4C6DE]">Total Payable (incl. interest)</span>
                <span className="tabular-nums font-extrabold text-white">
                  {formatINR(totalPayable)}
                </span>
              </div>

              <a
                href={waLoanUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#48A040] text-[14px] font-bold text-[#071506] transition-colors hover:bg-[#5FB956]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Check Finance Eligibility on WhatsApp</span>
              </a>
              <p className="mt-3 text-center text-[11.5px] text-[#98AECB]">
                Illustrative estimate only. Final ROI &amp; approval depend on CIBIL and lender
                terms.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
