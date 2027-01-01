import { Clock, ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { DEALERSHIP } from '../data/cars';
import { buildWhatsAppUrl, isShowroomOpenNowIST } from '../utils/format';

export function ShowroomSection() {
  const status = isShowroomOpenNowIST();
  const waDirections = buildWhatsAppUrl(
    DEALERSHIP.whatsappDigits,
    'Hi Sri Carz Nagole! Please share your exact Google Maps location pin near Mini Shilparamam (Metro Pillar No. 805).'
  );

  return (
    <section
      id="visit"
      className="border-t border-[#DFE5EE] bg-[#F6F7F9] py-18 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          {/* Showroom Info */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#DFE5EE] bg-white p-6 sm:p-8">
            <div>
              <h2 className="font-display text-[1.95rem] leading-[1.08] font-extrabold text-[#0E1E33] sm:text-[2.35rem]">
                Visit Our Nagole Showroom
              </h2>
              <p className="mt-2.5 text-[15px] text-[#4A5B72]">
                Right off Nagole–Uppal Main Road, beside Mini Shilparamam and opposite Metro
                Pillar No. 805. Walk in for test drives any day of the week.
              </p>

              <div className="mt-7 space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2F6FB] text-[#184078]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-[13px] font-bold text-[#0E1E33]">Address</div>
                    <p className="mt-0.5 text-[14px] leading-relaxed text-[#4A5B72]">
                      {DEALERSHIP.address}
                    </p>
                    <p className="mt-1 text-[12.5px] font-semibold text-[#184078]">
                      {DEALERSHIP.secondaryBranch}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2FAF1] text-[#2E7D2B]">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[13px] font-bold text-[#0E1E33]">Showroom Hours</span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          status.open
                            ? 'bg-[#E7F4E6] text-[#246722]'
                            : 'bg-[#E6EDF6] text-[#184078]'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            status.open ? 'bg-[#2E7D2B]' : 'bg-[#184078]'
                          }`}
                        />
                        {status.open ? 'Open Now' : 'Check Hours'}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[14px] text-[#4A5B72]">{DEALERSHIP.hoursLabel}</p>
                    <p className="mt-0.5 text-[12px] font-medium text-[#4A5B72]">{status.label}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2F6FB] text-[#184078]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-[13px] font-bold text-[#0E1E33]">Sales Desk Numbers</div>
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                      {DEALERSHIP.phones.map((num) => (
                        <a
                          key={num}
                          href={`tel:${num.replace(/\s+/g, '')}`}
                          className="tabular-nums text-[14px] font-bold text-[#184078] hover:text-[#2E7D2B]"
                        >
                          {num}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href={DEALERSHIP.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#184078] px-4 text-[14px] font-bold text-white transition-colors hover:bg-[#123159]"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>
              <a
                href={waDirections}
                target="_blank"
                rel="noreferrer"
                className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#2E7D2B] px-4 text-[14px] font-bold text-white transition-colors hover:bg-[#246722]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send Pin on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Interactive Google Maps Embed */}
          <div className="overflow-hidden rounded-3xl border border-[#DFE5EE] bg-[#EAEEF3] shadow-sm min-h-[380px] lg:min-h-full">
            <iframe
              title="Sri Carz Nagole Hyderabad Map Location"
              src={DEALERSHIP.mapEmbedUrl}
              className="h-full min-h-[380px] w-full border-0 lg:min-h-[500px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
