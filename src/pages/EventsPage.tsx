import React, { useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { EVENTS, FoundationEvent } from '../data/content';
import { MaskedReveal } from '../components/MotionPrimitives';

export const EventsPage: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<FoundationEvent | null>(null);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [seats, setSeats] = useState('2');
  const [reserved, setReserved] = useState(false);

  const openRsvp = (evt: FoundationEvent) => {
    setSelectedEvent(evt);
    setReserved(false);
    setGuestName('');
    setGuestEmail('');
    setSeats('2');
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim()) return;
    setReserved(true);
  };

  return (
    <div className="bg-[#F1EFE8] text-[#171717] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Swiss Poster Exhibition Masthead */}
        <header className="border-b-2 border-[#171717] pb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#4039DB]">
              Saskatoon Gatherings · 2026 Season
            </p>
            <h1 className="mt-3 font-display text-[clamp(3.2rem,9vw,8.2rem)] leading-[0.86] tracking-[-0.045em]">
              EVENT POSTERS
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="font-editorial italic text-2xl text-[#171717]/80 leading-snug">
              Signature culinary evenings, riverfront runs, and chamber concerts funding urgent care priorities at Royal University Hospital.
            </p>
          </div>
        </header>

        {/* Experimental Event Poster Stack */}
        <div className="mt-16 space-y-20">
          {EVENTS.map((evt, idx) => {
            const palette =
              evt.accentBg === 'cobalt'
                ? 'bg-[#4039DB] text-[#F1EFE8]'
                : evt.accentBg === 'lime'
                ? 'bg-[#D5F36A] text-[#171717]'
                : 'bg-[#171717] text-[#F1EFE8]';

            const highlightText =
              evt.accentBg === 'lime' ? 'text-[#4039DB]' : 'text-[#D5F36A]';

            const btnStyle =
              evt.accentBg === 'lime'
                ? 'bg-[#171717] text-[#F1EFE8] hover:bg-[#4039DB]'
                : 'bg-[#D5F36A] text-[#171717] hover:bg-[#F1EFE8]';

            return (
              <MaskedReveal key={evt.id} delay={idx * 0.06}>
                <article
                  className={`${palette} border-2 border-[#171717] overflow-hidden`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Vertical Poster Spine */}
                    <div className="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-current/20 p-4 sm:p-6 flex lg:flex-col items-center justify-between gap-4">
                      <span className="font-heading text-xs font-bold uppercase tracking-[0.2em] tabular-nums">
                        {evt.number}
                      </span>
                      <span className="lg:writing-vertical lg:rotate-180 font-heading text-[11px] font-bold uppercase tracking-[0.24em] opacity-75">
                        {evt.category}
                      </span>
                      <span className={`font-display text-sm ${highlightText}`}>
                        2026
                      </span>
                    </div>

                    {/* Poster Typographic Core */}
                    <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between gap-8">
                      <div>
                        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-current/20 pb-6">
                          <span
                            className={`font-display text-5xl sm:text-7xl leading-none tracking-[-0.04em] tabular-nums ${highlightText}`}
                          >
                            {evt.monthTag}
                          </span>
                          <span className="font-heading text-xs uppercase tracking-[0.18em] opacity-80">
                            Benefiting {evt.benefitArea}
                          </span>
                        </div>

                        <h2 className="mt-8 font-display text-4xl sm:text-6xl leading-[0.92] tracking-[-0.035em] text-balance">
                          {evt.title}
                        </h2>
                        <p className="mt-4 font-editorial italic text-2xl opacity-90 leading-snug">
                          {evt.subtitle}
                        </p>
                        <p className="mt-5 text-base opacity-80 leading-relaxed max-w-xl font-sans">
                          {evt.description}
                        </p>
                      </div>

                      <div className="pt-6 border-t border-current/20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                        <div className="space-y-1 text-xs font-heading uppercase tracking-[0.14em] opacity-85">
                          <p>{evt.date}</p>
                          <p>{evt.location}</p>
                          <p className="pt-1 opacity-75">{evt.ticketLabel}</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => openRsvp(evt)}
                          data-cursor="RESERVE"
                          className={`inline-flex items-center gap-2 px-6 py-3.5 font-heading text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap shrink-0 w-fit ${btnStyle}`}
                        >
                          <span>Reserve Seats</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* Poster Photographic Plate */}
                    <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-full bg-[#171717]">
                      <img
                        src={evt.image}
                        alt={evt.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4">
                        <p className="font-editorial italic text-xs text-[#F1EFE8]/85">
                          {evt.imageCaption}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </MaskedReveal>
            );
          })}
        </div>
      </div>

      {/* Interactive RSVP Modal Drawer */}
      {selectedEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Reserve seats for ${selectedEvent.title}`}
          className="fixed inset-0 z-50 bg-[#171717]/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-xl bg-[#F1EFE8] text-[#171717] border-2 border-[#171717] p-8 sm:p-10 shadow-[10px_10px_0px_#D5F36A]">
            <div className="flex items-start justify-between gap-4 border-b border-[#171717]/20 pb-5">
              <div>
                <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#4039DB]">
                  {selectedEvent.date} · {selectedEvent.number}
                </p>
                <h2 className="mt-1 font-display text-3xl leading-tight">
                  {selectedEvent.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close reservation dialog"
                className="p-2 border border-[#171717] hover:bg-[#171717] hover:text-[#F1EFE8] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {reserved ? (
              <div className="mt-8 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#D5F36A] border border-[#171717] font-heading text-xs font-bold uppercase tracking-[0.16em]">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Reservation Request Held</span>
                </div>
                <p className="font-editorial italic text-2xl leading-snug">
                  We have reserved {seats} {seats === '1' ? 'seat' : 'seats'} under {guestName} for {selectedEvent.title}. Details have been prepared for {guestEmail}.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="px-6 py-3 bg-[#171717] text-[#F1EFE8] font-heading text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#4039DB] transition-colors cursor-pointer"
                >
                  Return to Events
                </button>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#171717]/70 mb-1.5"
                  >
                    Guest Name
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 bg-transparent border border-[#171717] focus:outline-none focus:border-[#4039DB]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="rsvp-email"
                      className="block font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#171717]/70 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="rsvp-email"
                      type="email"
                      required
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="you@example.ca"
                      className="w-full px-4 py-3 bg-transparent border border-[#171717] focus:outline-none focus:border-[#4039DB]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rsvp-seats"
                      className="block font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#171717]/70 mb-1.5"
                    >
                      Seats
                    </label>
                    <select
                      id="rsvp-seats"
                      value={seats}
                      onChange={(e) => setSeats(e.target.value)}
                      className="w-full px-4 py-3 bg-[#F1EFE8] border border-[#171717] focus:outline-none focus:border-[#4039DB]"
                    >
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="4">4</option>
                      <option value="8">Table (8)</option>
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#4039DB] text-[#F1EFE8] font-heading text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#171717] transition-colors cursor-pointer"
                >
                  Confirm Reservation Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
