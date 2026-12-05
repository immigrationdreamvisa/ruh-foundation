import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Check, MapPin, Briefcase } from 'lucide-react';
import { ASSETS, CAREER_OPENINGS, CONTACT_INFO } from '../data/content';
import { EditorialImage } from '../components/EditorialImage';
import { MaskedReveal } from '../components/MotionPrimitives';
import { OfferVerification } from '../components/OfferVerification';

const DEPARTMENTS = ['All', 'Philanthropy', 'Communications', 'Operations'] as const;

export const CareersPage: React.FC = () => {
  const location = useLocation();
  const [selectedDept, setSelectedDept] = useState<(typeof DEPARTMENTS)[number]>('All');
  const [selectedRoleId, setSelectedRoleId] = useState<string>(CAREER_OPENINGS[0].id);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantNote, setApplicantNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const filteredRoles =
    selectedDept === 'All'
      ? CAREER_OPENINGS
      : CAREER_OPENINGS.filter((role) => role.department === selectedDept);

  const activeRole =
    filteredRoles.find((role) => role.id === selectedRoleId) ??
    filteredRoles[0] ??
    CAREER_OPENINGS[0];

  useEffect(() => {
    if (location.hash === '#verify-offer') {
      const el = document.getElementById('verify-offer');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location.hash]);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !applicantEmail.trim()) return;
    setSubmitted(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#F1EFE8] text-[#171717] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Architectural Masthead */}
        <header className="border-b-2 border-[#171717] pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#4039DB]">
              Careers & Appointments · Saskatoon, Saskatchewan
            </p>
            <h1 className="mt-4 font-display text-[clamp(3rem,8.5vw,7.5rem)] leading-[0.88] tracking-[-0.045em] text-balance">
              WORK FOR WHAT MATTERS.
            </h1>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <p className="font-editorial italic text-2xl leading-snug text-[#171717]/80">
              Join the dedicated team mobilizing philanthropy, research partnerships, and community leadership inside Royal University Hospital.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('open-positions')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#171717] text-[#F1EFE8] font-heading text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#4039DB] transition-colors cursor-pointer"
              >
                <span>Open Roles</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('verify-offer')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D5F36A] text-[#171717] border border-[#171717] font-heading text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#4039DB] hover:text-[#F1EFE8] hover:border-[#4039DB] transition-colors cursor-pointer"
              >
                <span>Verify Offer Letter</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>

        {/* Three-Column Workplace Principles Ledger */}
        <section className="grid grid-cols-1 md:grid-cols-3 border-b border-[#171717] divide-y md:divide-y-0 md:divide-x divide-[#171717]">
          <div className="py-8 md:pr-8">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#4039DB]">
              01 · Hospital-Embedded
            </p>
            <h2 className="mt-3 font-display text-2xl leading-tight">
              DIRECT CLINICAL PROXIMITY
            </h2>
            <p className="mt-2.5 text-sm text-[#171717]/75 leading-relaxed font-sans">
              Work steps away from the surgeons, nurses, and researchers whose daily breakthroughs are powered by the campaigns you lead.
            </p>
          </div>

          <div className="py-8 md:px-8">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#4039DB]">
              02 · Saskatchewan Impact
            </p>
            <h2 className="mt-3 font-display text-2xl leading-tight">
              PROVINCIAL REACH
            </h2>
            <p className="mt-2.5 text-sm text-[#171717]/75 leading-relaxed font-sans">
              Over $210M invested since 1983. Every initiative strengthens Saskatchewan’s largest teaching and Level 1 trauma hospital.
            </p>
          </div>

          <div className="py-8 md:pl-8">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#4039DB]">
              03 · People & Benefits
            </p>
            <h2 className="mt-3 font-display text-2xl leading-tight">
              SUSTAINABLE CAREERS
            </h2>
            <p className="mt-2.5 text-sm text-[#171717]/75 leading-relaxed font-sans">
              Comprehensive health & pension benefits, professional development stipends, and flexible Main Mall hybrid work rhythms.
            </p>
          </div>
        </section>

        {/* Editorial Team & Campus Spread */}
        <section className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <MaskedReveal>
              <EditorialImage
                src={ASSETS.humanResearchLab}
                alt="Clinician-scientists and foundation partners collaborating inside Royal University Hospital"
                figureNumber="Team. 01"
                caption="Collaboration between philanthropy and clinical research teams — Representative editorial photography."
                aspectClass="aspect-[16/9]"
                priority
              />
            </MaskedReveal>
          </div>
          <div className="lg:col-span-4 border-t border-[#171717] pt-6 space-y-4">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#4039DB]">
              Main Mall Office · Saskatoon
            </p>
            <p className="font-editorial italic text-2xl leading-snug text-[#171717]/90">
              “When a colleague joins the Foundation, they become an architect of hope for families across every corner of our province.”
            </p>
            <p className="text-xs font-heading uppercase tracking-[0.14em] text-[#171717]/65 tabular-nums">
              {CONTACT_INFO.addressLine1} · {CONTACT_INFO.hours}
            </p>
          </div>
        </section>

        {/* Open Opportunities Ledger */}
        <section id="open-positions" className="mt-24 scroll-mt-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-2 border-[#171717] pb-6">
            <div>
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#4039DB]">
                Current Opportunities
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl tracking-[-0.03em]">
                OPEN POSITIONS
              </h2>
            </div>

            {/* Department Filters */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter roles by department">
              {DEPARTMENTS.map((dept) => {
                const active = selectedDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => {
                      setSelectedDept(dept);
                      setSubmitted(false);
                    }}
                    className={`px-4 py-2 border border-[#171717] font-heading text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#4039DB] text-[#F1EFE8] border-[#4039DB]'
                        : 'bg-transparent text-[#171717] hover:bg-[#171717]/5'
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Roles Selector List */}
            <div className="lg:col-span-7 divide-y divide-[#171717] border-b border-[#171717]">
              {filteredRoles.map((role) => {
                const isSelected = activeRole.id === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => {
                      setSelectedRoleId(role.id);
                      setSubmitted(false);
                    }}
                    className={`w-full text-left py-7 px-5 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#4039DB] text-[#F1EFE8]'
                        : 'hover:bg-[#171717]/5'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-heading text-xs font-bold tabular-nums ${
                            isSelected ? 'text-[#D5F36A]' : 'text-[#4039DB]'
                          }`}
                        >
                          {role.number}
                        </span>
                        <h3 className="font-display text-2xl sm:text-3xl tracking-tight">
                          {role.title}
                        </h3>
                      </div>
                      <span
                        className={`px-2.5 py-1 border text-[11px] font-heading font-bold uppercase tracking-[0.14em] ${
                          isSelected
                            ? 'border-[#D5F36A] text-[#D5F36A]'
                            : 'border-[#171717]/30 text-[#171717]/75'
                        }`}
                      >
                        {role.department}
                      </span>
                    </div>

                    <p
                      className={`mt-3 text-sm sm:text-base leading-relaxed font-sans ${
                        isSelected ? 'text-[#F1EFE8]/85' : 'text-[#171717]/75'
                      }`}
                    >
                      {role.summary}
                    </p>

                    <div
                      className={`mt-4 flex flex-wrap items-center gap-5 text-xs font-heading uppercase tracking-[0.14em] ${
                        isSelected ? 'text-[#D5F36A]' : 'text-[#171717]/60'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                        {role.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {role.location}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Role Detail & Express Application Form */}
            <div className="lg:col-span-5 bg-[#171717] text-[#F1EFE8] p-8 sm:p-10 border-2 border-[#171717] shadow-[6px_6px_0px_#4039DB]">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#D5F36A]">
                Role Brief · {activeRole.number}
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl leading-tight">
                {activeRole.title}
              </h3>

              <ul className="mt-5 space-y-2.5 text-sm text-[#F1EFE8]/80 font-sans border-b border-[#F1EFE8]/15 pb-6">
                {activeRole.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-[#D5F36A] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {submitted ? (
                <div className="mt-6 p-6 bg-[#D5F36A] text-[#171717] space-y-3">
                  <div className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em]">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Application Inquiry Logged</span>
                  </div>
                  <p className="font-editorial italic text-2xl leading-snug">
                    Thank you, {applicantName}. Our People & Culture desk will contact {applicantEmail} regarding {activeRole.title}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setApplicantName('');
                      setApplicantEmail('');
                      setApplicantNote('');
                    }}
                    className="underline font-heading text-xs font-bold uppercase tracking-[0.14em] cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="career-name"
                      className="block font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#B9B8B3] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="career-name"
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 bg-[#F1EFE8]/5 border border-[#F1EFE8]/25 text-[#F1EFE8] placeholder:text-[#B9B8B3]/50 focus:outline-none focus:border-[#D5F36A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="career-email"
                      className="block font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#B9B8B3] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      required
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="you@example.ca"
                      className="w-full px-4 py-3 bg-[#F1EFE8]/5 border border-[#F1EFE8]/25 text-[#F1EFE8] placeholder:text-[#B9B8B3]/50 focus:outline-none focus:border-[#D5F36A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="career-note"
                      className="block font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#B9B8B3] mb-1.5"
                    >
                      Brief Introduction / Portfolio Link
                    </label>
                    <textarea
                      id="career-note"
                      rows={3}
                      value={applicantNote}
                      onChange={(e) => setApplicantNote(e.target.value)}
                      placeholder="Tell us about your relevant experience..."
                      className="w-full px-4 py-3 bg-[#F1EFE8]/5 border border-[#F1EFE8]/25 text-[#F1EFE8] placeholder:text-[#B9B8B3]/50 focus:outline-none focus:border-[#D5F36A]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D5F36A] text-[#171717] font-heading text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#F1EFE8] transition-colors cursor-pointer"
                  >
                    <span>Apply for This Role</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Official Offer Letter Verification & Document Lookup Section */}
        <section id="verify-offer" className="mt-28 pt-16 border-t-2 border-[#171717] scroll-mt-28">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#4039DB]">
              Candidate & HR Verification
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl tracking-[-0.035em] leading-[0.95]">
              OFFER LETTER VERIFICATION & DOCUMENT LOOKUP
            </h2>
            <p className="mt-4 font-editorial italic text-xl sm:text-2xl text-[#171717]/80 leading-snug">
              Enter your official offer reference number below to authenticate issuance status, organization details, and view your official document.
            </p>
          </div>

          <OfferVerification />
        </section>
      </div>
    </div>
  );
};
