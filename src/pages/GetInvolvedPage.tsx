import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { ASSETS } from '../data/content';
import { EditorialImage } from '../components/EditorialImage';

const PATHWAYS = [
  {
    id: 'volunteer',
    index: '01',
    title: 'Volunteer With RUH Foundation',
    summary:
      'Support signature Saskatoon gatherings, donor stewardship mailings, and hospital community awareness campaigns.',
    commitment: 'Flexible event & seasonal shifts',
  },
  {
    id: 'fundraiser',
    index: '02',
    title: 'Host a Community Fundraiser',
    summary:
      'Turn a run, golf tournament, concert, or workplace drive into direct funding for your chosen RUH Area of Care.',
    commitment: 'Full toolkit & Foundation support provided',
  },
  {
    id: 'corporate',
    index: '03',
    title: 'Corporate & Workplace Partnerships',
    summary:
      'Sponsor signature benefit events, launch employee payroll matching, or co-fund urgent diagnostic equipment.',
    commitment: 'Custom multi-year impact partnerships',
  },
  {
    id: 'grateful',
    index: '04',
    title: 'Grateful Patient & Caregiver Tribute',
    summary:
      'Share your gratitude for a nurse, physician, or hospital team who made an unforgettable difference for your family.',
    commitment: 'Honourees receive personal Foundation recognition',
  },
];

export const GetInvolvedPage: React.FC = () => {
  const [selectedPathway, setSelectedPathway] = useState(PATHWAYS[0].id);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activePath = PATHWAYS.find((p) => p.id === selectedPathway) ?? PATHWAYS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F1EFE8] text-[#171717] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Split Community Header */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-[#171717] pb-14 items-end">
          <div className="lg:col-span-8">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#4039DB]">
              Community Participation
            </p>
            <h1 className="mt-4 font-display text-[clamp(3rem,8.5vw,7.5rem)] leading-[0.88] tracking-[-0.045em] text-balance">
              CARE IS A COLLECTIVE ACT.
            </h1>
          </div>
          <div className="lg:col-span-4 space-y-4">
            <p className="font-editorial italic text-2xl leading-snug text-[#171717]/80">
              You don’t have to hold a stethoscope to change outcomes inside Royal University Hospital.
            </p>
            <Link
              to="/events"
              className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#4039DB] hover:text-[#171717] transition-colors"
            >
              <span>Browse Upcoming Events</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Interactive Pathway Selector + Volunteer Editorial Photo */}
        <section className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#171717]/60 mb-5">
                Choose How You Want to Participate
              </p>
              <div className="divide-y divide-[#171717] border-y border-[#171717]">
                {PATHWAYS.map((pathway) => {
                  const isActive = pathway.id === selectedPathway;
                  return (
                    <button
                      key={pathway.id}
                      type="button"
                      onClick={() => {
                        setSelectedPathway(pathway.id);
                        setSubmitted(false);
                      }}
                      className={`w-full text-left py-6 px-4 sm:px-6 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#4039DB] text-[#F1EFE8]'
                          : 'hover:bg-[#171717]/5'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-4">
                          <span
                            className={`font-heading text-xs font-bold tabular-nums ${
                              isActive ? 'text-[#D5F36A]' : 'text-[#4039DB]'
                            }`}
                          >
                            {pathway.index}
                          </span>
                          <span className="font-display text-2xl sm:text-3xl tracking-tight">
                            {pathway.title}
                          </span>
                        </div>
                      </div>
                      <p
                        className={`mt-2.5 text-sm sm:text-base max-w-xl leading-relaxed ${
                          isActive ? 'text-[#F1EFE8]/85' : 'text-[#171717]/75'
                        }`}
                      >
                        {pathway.summary}
                      </p>
                      <p
                        className={`mt-3 font-heading text-[11px] uppercase tracking-[0.16em] ${
                          isActive ? 'text-[#D5F36A]' : 'text-[#171717]/55'
                        }`}
                      >
                        {pathway.commitment}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Community Registration Form */}
            <div className="bg-[#171717] text-[#F1EFE8] p-8 sm:p-10">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#D5F36A]">
                Selected Pathway · {activePath.index}
              </p>
              <h2 className="mt-2 font-display text-3xl leading-tight">
                {activePath.title}
              </h2>

              {submitted ? (
                <div className="mt-8 p-6 bg-[#D5F36A] text-[#171717] space-y-3">
                  <div className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em]">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Community Inquiry Recorded</span>
                  </div>
                  <p className="font-editorial italic text-2xl">
                    Thank you, {name}. Our Saskatoon community engagement team will follow up at {email} regarding {activePath.title}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-2 inline-block underline font-heading text-xs font-bold uppercase tracking-[0.14em] cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="involved-name"
                        className="block font-heading text-xs uppercase tracking-[0.16em] text-[#B9B8B3] mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="involved-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-4 py-3 bg-transparent border border-[#F1EFE8]/30 text-[#F1EFE8] placeholder:text-[#B9B8B3]/50 focus:outline-none focus:border-[#D5F36A]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="involved-email"
                        className="block font-heading text-xs uppercase tracking-[0.16em] text-[#B9B8B3] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="involved-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 bg-transparent border border-[#F1EFE8]/30 text-[#F1EFE8] placeholder:text-[#B9B8B3]/50 focus:outline-none focus:border-[#D5F36A]"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="involved-note"
                      className="block font-heading text-xs uppercase tracking-[0.16em] text-[#B9B8B3] mb-2"
                    >
                      Tell Us About Your Idea or Availability
                    </label>
                    <textarea
                      id="involved-note"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your fundraiser vision, team size, or preferred schedule..."
                      className="w-full px-4 py-3 bg-transparent border border-[#F1EFE8]/30 text-[#F1EFE8] placeholder:text-[#B9B8B3]/50 focus:outline-none focus:border-[#D5F36A]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#D5F36A] text-[#171717] font-heading text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#F1EFE8] transition-colors cursor-pointer"
                  >
                    <span>Connect With Community Team</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Vertical Editorial Photograph & Quote */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <EditorialImage
              src={ASSETS.communityVolunteers}
              alt="Community volunteers preparing event kits and fresh flowers together"
              figureNumber="Community 01"
              caption="Saskatoon volunteers preparing community benefit kits — Representative editorial photography."
              aspectClass="aspect-[3/4]"
              priority
            />
            <div className="border-t border-[#171717] pt-5">
              <p className="font-editorial italic text-2xl leading-snug text-[#171717]">
                “Over 120 community-led fundraisers every year prove how fiercely Saskatchewan cares for its neighbours.”
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
