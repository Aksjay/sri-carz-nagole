import { ArrowUpRight, Instagram, MessageCircle, Play, Star } from 'lucide-react';
import { BUYER_VOICES, DEALERSHIP, INSTAGRAM_DROPS } from '../data/cars';
import { buildWhatsAppUrl } from '../utils/format';

export function SocialSection() {
  return (
    <section id="social" className="bg-white py-18 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Social Feed Header */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-[1.95rem] leading-[1.08] font-extrabold text-[#0E1E33] sm:text-[2.5rem]">
              Fresh Drops on {DEALERSHIP.handle}
            </h2>
            <p className="mt-2.5 max-w-2xl text-[15px] text-[#4A5B72]">
              Pulled from Sri Carz Nagole’s public Instagram ({DEALERSHIP.followersLabel} followers
              · {DEALERSHIP.postsLabel} posts). Tap any drop to watch the original reel or ask for
              live status on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={DEALERSHIP.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#184078] px-5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#123159]"
            >
              <Instagram className="h-4 w-4" />
              <span>Follow {DEALERSHIP.followersLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={DEALERSHIP.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#DFE5EE] bg-[#F6F7F9] px-5 text-[13.5px] font-bold text-[#0E1E33] transition-colors hover:border-[#184078] hover:text-[#184078]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>YouTube ({DEALERSHIP.youtubeSubsLabel})</span>
            </a>
          </div>
        </div>

        {/* Clean Architectural Instagram Price Ledger */}
        <div className="mt-9 overflow-hidden rounded-3xl border border-[#DFE5EE] bg-white shadow-[0_14px_40px_rgba(14,30,51,0.05)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left">
              <thead className="border-b border-[#DFE5EE] bg-[#F6F7F9]">
                <tr className="text-[12px] font-bold uppercase tracking-wider text-[#4A5B72]">
                  <th className="px-5 py-3.5">Posted</th>
                  <th className="px-5 py-3.5">Vehicle</th>
                  <th className="px-5 py-3.5">Specs</th>
                  <th className="px-5 py-3.5">Asking Price</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF1F6]">
                {INSTAGRAM_DROPS.map((drop) => (
                  <tr
                    key={drop.reelUrl}
                    className="transition-colors hover:bg-[#F6F9FD]"
                  >
                    <td className="tabular-nums whitespace-nowrap px-5 py-4 text-[13px] font-semibold text-[#4A5B72]">
                      {drop.dateLabel}
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-display text-[1rem] font-extrabold text-[#0E1E33]">
                        {drop.car}
                      </div>
                    </td>
                    <td className="tabular-nums px-5 py-4 text-[13.5px] font-medium text-[#31455E]">
                      {drop.specs}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <div className="font-display tabular-nums text-[1.05rem] font-extrabold text-[#184078]">
                        {drop.priceLabel}
                      </div>
                      <div className="text-[11.5px] font-semibold text-[#246722]">
                        {drop.priceNote}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <a
                          href={drop.reelUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#DFE5EE] bg-white px-3.5 text-[12.5px] font-bold text-[#184078] transition-colors hover:border-[#184078] hover:bg-[#F2F6FB]"
                        >
                          <Play className="h-3 w-3 fill-current" />
                          <span>Reel</span>
                        </a>
                        <a
                          href={buildWhatsAppUrl(DEALERSHIP.whatsappDigits, drop.whatsappText)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#2E7D2B] px-3.5 text-[12.5px] font-bold text-white transition-colors hover:bg-[#246722]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Ask</span>
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col justify-between gap-2 border-t border-[#EDF1F6] bg-[#F6F7F9] px-5 py-3 text-[12px] text-[#4A5B72] sm:flex-row sm:items-center">
            <span>
              Listings reflect public @sri.carz_nagole reels posted Dec 24–31, 2026. Fast-moving
              stock may sell out quickly.
            </span>
            <span className="font-semibold text-[#184078]">{DEALERSHIP.secondaryBranch}</span>
          </div>
        </div>

        {/* Real Google Maps Reviews */}
        <div className="mt-16 border-t border-[#EDF1F6] pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-[1.6rem] leading-tight font-extrabold text-[#0E1E33] sm:text-[2rem]">
                Verified Google Reviews
              </h3>
              <p className="mt-1.5 text-[14.5px] text-[#4A5B72]">
                Real feedback from Sri Carz Nagole buyers — rated{' '}
                <span className="tabular-nums font-bold text-[#0E1E33]">
                  {DEALERSHIP.googleRating} / 5
                </span>{' '}
                across{' '}
                <span className="tabular-nums font-bold text-[#0E1E33]">
                  {DEALERSHIP.googleReviewCount} Google reviews
                </span>
                .
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-[#F2FAF1] px-4 py-2 text-[13.5px] font-bold text-[#246722]">
              <Star className="h-4 w-4 fill-[#2E7D2B] text-[#2E7D2B]" />
              <span className="tabular-nums">
                {DEALERSHIP.googleRating}★ · {DEALERSHIP.googleReviewCount} Reviews
              </span>
            </div>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {BUYER_VOICES.map((voice) => (
              <figure
                key={voice.name}
                className="flex flex-col justify-between rounded-2xl border border-[#DFE5EE] bg-[#F6F7F9] p-6"
              >
                <div>
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${voice.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < voice.rating
                            ? 'fill-[#2E7D2B] text-[#2E7D2B]'
                            : 'text-[#C7D3E3]'
                        }`}
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-[14px] leading-relaxed text-[#1F334E]">
                    “{voice.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-5 border-t border-[#E4EAF2] pt-3.5">
                  <div className="text-[13.5px] font-extrabold text-[#0E1E33]">{voice.name}</div>
                  <div className="text-[12px] font-medium text-[#4A5B72]">
                    {voice.car} · {voice.source}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
