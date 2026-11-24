import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { CONTACT_INFO } from '../data/content';

const WAYPOINTS = [
  {
    id: 'main-mall',
    label: 'RUH Foundation Office',
    detail: '103 Hospital Drive — Located inside Royal University Hospital Main Mall.',
    coords: { cx: 340, cy: 195 },
  },
  {
    id: 'bridge',
    label: 'University Bridge Crossing',
    detail: 'Direct 4-minute approach from downtown Saskatoon across the South Saskatchewan River.',
    coords: { cx: 165, cy: 255 },
  },
  {
    id: 'campus',
    label: 'University of Saskatchewan Health Sciences',
    detail: 'Connected research & medical education complex adjoining RUH.',
    coords: { cx: 465, cy: 130 },
  },
];

export const ContactPage: React.FC = () => {
  const [activeWaypoint, setActiveWaypoint] = useState(WAYPOINTS[0]);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="bg-[#F1EFE8] text-[#171717] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Minimal Architectural Masthead */}
        <header className="border-b-2 border-[#171717] pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#4039DB]">
              Saskatoon Office · Architectural Directory
            </p>
            <h1 className="mt-3 font-display text-[clamp(3rem,8.5vw,7.5rem)] leading-[0.88] tracking-[-0.045em]">
              CONTACT & VISIT
            </h1>
          </div>
          <div className="lg:col-span-4 lg:text-right space-y-1 font-heading text-xs uppercase tracking-[0.16em] text-[#171717]/70 tabular-nums">
            <p>{CONTACT_INFO.coordinates}</p>
            <p>{CONTACT_INFO.hours}</p>
          </div>
        </header>

        {/* Direct Architectural Coordinates Ledger */}
        <section className="grid grid-cols-1 md:grid-cols-3 border-b border-[#171717] divide-y md:divide-y-0 md:divide-x divide-[#171717]">
          <div className="py-8 md:pr-8">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#4039DB]">
              01 · Physical Address
            </p>
            <p className="mt-3 font-display text-2xl leading-tight">
              {CONTACT_INFO.addressLine1}
            </p>
            <p className="mt-1 text-base text-[#171717]/75">
              {CONTACT_INFO.addressLine2}
            </p>
          </div>

          <div className="py-8 md:px-8">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#4039DB]">
              02 · Direct Line
            </p>
            <p className="mt-3 font-display text-2xl sm:text-3xl tabular-nums">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="hover:text-[#4039DB] transition-colors"
              >
                {CONTACT_INFO.phone}
              </a>
            </p>
            <p className="mt-1 text-sm text-[#171717]/75">
              {CONTACT_INFO.hours}
            </p>
          </div>

          <div className="py-8 md:pl-8">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#4039DB]">
              03 · Electronic Mail
            </p>
            <p className="mt-3 font-display text-2xl sm:text-3xl break-all">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="hover:text-[#4039DB] transition-colors"
              >
                {CONTACT_INFO.email}
              </a>
            </p>
            <p className="mt-1 text-sm text-[#171717]/75 tabular-nums">
              Charitable Reg. {CONTACT_INFO.charitableNumber}
            </p>
          </div>
        </section>

        {/* Custom Architectural Location Composition + Message Form */}
        <section className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Custom Architectural Map Composition */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-baseline justify-between">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em]">
                Architectural Site Composition · South Saskatchewan Riverbank
              </p>
              <span className="font-heading text-[11px] uppercase tracking-[0.16em] text-[#4039DB]">
                Interactive Waypoints
              </span>
            </div>

            <div className="bg-[#171717] text-[#F1EFE8] p-6 sm:p-8 border border-[#171717]">
              <svg
                viewBox="0 0 600 360"
                className="w-full h-auto"
                role="img"
                aria-label="Architectural diagram of Royal University Hospital along the South Saskatchewan River in Saskatoon"
              >
                {/* Swiss Architectural Grid */}
                <g stroke="#F1EFE8" strokeOpacity="0.1" strokeWidth="1">
                  {[60, 120, 180, 240, 300, 360, 420, 480, 540].map((x) => (
                    <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="360" />
                  ))}
                  {[60, 120, 180, 240, 300].map((y) => (
                    <line key={`h-${y}`} x1="0" y1={y} x2="600" y2={y} />
                  ))}
                </g>

                {/* South Saskatchewan River Sweep */}
                <path
                  d="M -20 330 C 120 270, 190 200, 260 110 C 310 45, 380 20, 470 -10"
                  fill="none"
                  stroke="#4039DB"
                  strokeWidth="44"
                  strokeOpacity="0.65"
                />
                <path
                  d="M -20 330 C 120 270, 190 200, 260 110 C 310 45, 380 20, 470 -10"
                  fill="none"
                  stroke="#D5F36A"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  strokeOpacity="0.7"
                />

                {/* University Bridge Axis */}
                <line
                  x1="75"
                  y1="230"
                  x2="290"
                  y2="270"
                  stroke="#F1EFE8"
                  strokeWidth="3"
                />

                {/* Hospital Drive & Campus Geometry */}
                <rect
                  x="315"
                  y="165"
                  width="92"
                  height="60"
                  fill="#F1EFE8"
                  fillOpacity="0.12"
                  stroke="#D5F36A"
                  strokeWidth="2"
                />
                <rect
                  x="430"
                  y="100"
                  width="98"
                  height="52"
                  fill="#F1EFE8"
                  fillOpacity="0.06"
                  stroke="#F1EFE8"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />

                {/* Architectural Labels */}
                <text
                  x="45"
                  y="340"
                  fill="#B9B8B3"
                  fontSize="10"
                  fontFamily="Space Grotesk, sans-serif"
                  letterSpacing="2"
                >
                  SOUTH SASKATCHEWAN RIVER
                </text>
                <text
                  x="315"
                  y="245"
                  fill="#D5F36A"
                  fontSize="10"
                  fontFamily="Space Grotesk, sans-serif"
                  letterSpacing="1.6"
                >
                  103 HOSPITAL DR · RUH
                </text>

                {/* Interactive Waypoint Markers */}
                {WAYPOINTS.map((wp) => {
                  const isActive = wp.id === activeWaypoint.id;
                  return (
                    <g
                      key={wp.id}
                      onClick={() => setActiveWaypoint(wp)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={wp.coords.cx}
                        cy={wp.coords.cy}
                        r={isActive ? 16 : 9}
                        fill={isActive ? '#D5F36A' : '#4039DB'}
                        fillOpacity={isActive ? 0.28 : 0.45}
                      />
                      <circle
                        cx={wp.coords.cx}
                        cy={wp.coords.cy}
                        r={isActive ? 6 : 4.5}
                        fill={isActive ? '#D5F36A' : '#F1EFE8'}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Waypoint Switcher Bar */}
              <div className="mt-6 pt-5 border-t border-[#F1EFE8]/15 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {WAYPOINTS.map((wp) => {
                  const active = wp.id === activeWaypoint.id;
                  return (
                    <button
                      key={wp.id}
                      type="button"
                      onClick={() => setActiveWaypoint(wp)}
                      className={`p-3 text-left border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#D5F36A] text-[#171717] border-[#D5F36A]'
                          : 'border-[#F1EFE8]/20 text-[#F1EFE8]/80 hover:border-[#F1EFE8]'
                      }`}
                    >
                      <p className="font-heading text-xs font-bold uppercase tracking-[0.12em]">
                        {wp.label}
                      </p>
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 font-editorial italic text-xl text-[#F1EFE8]/90">
                {activeWaypoint.detail}
              </p>
            </div>
          </div>

          {/* Direct Message Form */}
          <div className="lg:col-span-5 border border-[#171717] p-8 sm:p-10 bg-[#F1EFE8]">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#4039DB]">
              Direct Correspondence
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight">
              SEND A MESSAGE TO OUR OFFICE.
            </h2>

            {sent ? (
              <div className="mt-8 p-6 bg-[#D5F36A] border border-[#171717] space-y-3">
                <div className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em]">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Message Dispatched</span>
                </div>
                <p className="font-editorial italic text-2xl leading-snug">
                  Thank you, {senderName}. Our Main Mall office team will reply to {senderEmail} regarding “{topic}”.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setSenderName('');
                    setSenderEmail('');
                    setMessage('');
                  }}
                  className="underline font-heading text-xs font-bold uppercase tracking-[0.14em] cursor-pointer"
                >
                  Write Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#171717]/70 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-transparent border border-[#171717] focus:outline-none focus:border-[#4039DB]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#171717]/70 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.ca"
                    className="w-full px-4 py-3 bg-transparent border border-[#171717] focus:outline-none focus:border-[#4039DB]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#171717]/70 mb-1.5"
                  >
                    Department / Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F1EFE8] border border-[#171717] focus:outline-none focus:border-[#4039DB]"
                  >
                    <option>General Inquiry</option>
                    <option>Major & Legacy Giving</option>
                    <option>Tax Receipts & Monthly Donors</option>
                    <option>Community Events & Sponsorships</option>
                    <option>Media & Editorial</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#171717]/70 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can our team assist you?"
                    className="w-full px-4 py-3 bg-transparent border border-[#171717] focus:outline-none focus:border-[#4039DB]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#171717] text-[#F1EFE8] font-heading text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#4039DB] transition-colors cursor-pointer"
                >
                  <span>Send Message</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
