import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_TIMELINE, ASSETS, CONTACT_INFO } from '../data/content';
import { EditorialImage } from '../components/EditorialImage';
import { MaskedReveal } from '../components/MotionPrimitives';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#F1EFE8] text-[#171717] pt-28 pb-24">
      {/* Asymmetric Typographic Masthead */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-[#171717] pb-12">
          <div className="lg:col-span-3 flex flex-col justify-between">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#4039DB]">
              About RUH Foundation
            </p>
            <p className="mt-6 lg:mt-0 font-heading text-xs uppercase tracking-[0.16em] text-[#171717]/65 tabular-nums">
              Est. 1983 · Reg. {CONTACT_INFO.charitableNumber}
            </p>
          </div>
          <div className="lg:col-span-9">
            <h1 className="font-display text-[clamp(2.8rem,7.5vw,6.5rem)] leading-[0.9] tracking-[-0.04em] text-balance">
              FORTY-THREE YEARS OF BUILDING SASKATCHEWAN’S HOSPITAL.
            </h1>
            <p className="mt-8 font-editorial italic text-2xl sm:text-3xl text-[#171717]/80 max-w-3xl leading-snug">
              Royal University Hospital Foundation unites generous citizens, families, and community leaders to fund medical technology, research, and education that public budgets alone cannot deliver.
            </p>
          </div>
        </div>
      </section>

      {/* Architectural Campus Spread */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 mt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-9">
            <MaskedReveal>
              <EditorialImage
                src={ASSETS.aboutCampusFacade}
                alt="Historic fieldstone architecture meeting contemporary glass hospital pavilion"
                figureNumber="Arch. 01"
                caption="Heritage limestone meeting contemporary clinical glass — Representative architectural study."
                aspectClass="aspect-[16/9]"
                priority
              />
            </MaskedReveal>
          </div>
          <div className="lg:col-span-3 space-y-6 pb-4">
            <div className="border-t border-[#171717] pt-4">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#4039DB]">
                Mandate
              </p>
              <p className="mt-2 text-sm text-[#171717]/80 leading-relaxed">
                Every dollar donated to RUH Foundation stays in Saskatchewan to advance care at Royal University Hospital—the province’s largest teaching and Level 1 trauma centre.
              </p>
            </div>
            <div className="border-t border-[#171717]/20 pt-4">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#171717]">
                Accountability
              </p>
              <p className="mt-2 text-sm text-[#171717]/80 leading-relaxed">
                Governed by an independent volunteer Board of Directors with transparent annual audited financial statements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Editorial Timeline (1983 — 2026) */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 mt-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#171717] pb-6">
          <h2 className="font-display text-3xl sm:text-5xl tracking-[-0.03em]">
            CHRONOLOGICAL LEDGER
          </h2>
          <span className="font-heading text-xs uppercase tracking-[0.18em] text-[#171717]/65 tabular-nums">
            1983 — 2026
          </span>
        </div>

        <div className="divide-y divide-[#171717]/20">
          {ABOUT_TIMELINE.map((entry, idx) => (
            <MaskedReveal key={entry.year} delay={idx * 0.05}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-10 sm:py-14 items-baseline">
                <div className="md:col-span-4">
                  <span className="font-display text-5xl sm:text-7xl tracking-[-0.04em] text-[#4039DB] tabular-nums">
                    {entry.year}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#171717]">
                    {entry.title}
                  </h3>
                </div>
                <div className="md:col-span-4">
                  <p className="text-base text-[#171717]/75 leading-relaxed font-sans">
                    {entry.summary}
                  </p>
                </div>
              </div>
            </MaskedReveal>
          ))}
        </div>
      </section>

      {/* Three Editorial Principles on Cobalt Band */}
      <section className="mt-24 bg-[#4039DB] text-[#F1EFE8] py-20 px-6 sm:px-10">
        <div className="max-w-[1440px] mx-auto">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#D5F36A]">
            Institutional Values
          </p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-[#F1EFE8]/25 pt-10">
            <div>
              <span className="font-heading text-xs text-[#D5F36A] tabular-nums">01</span>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl">CLINICAL FIRSTS</h3>
              <p className="mt-3 text-sm sm:text-base text-[#F1EFE8]/80 leading-relaxed">
                Bringing breakthrough technologies—like stereotactic epilepsy robotics and hybrid suites—home to Saskatchewan patients.
              </p>
            </div>
            <div>
              <span className="font-heading text-xs text-[#D5F36A] tabular-nums">02</span>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl">ACADEMIC DEPTH</h3>
              <p className="mt-3 text-sm sm:text-base text-[#F1EFE8]/80 leading-relaxed">
                Fueling research grants and clinical fellowships alongside the University of Saskatchewan so medical leaders build careers here.
              </p>
            </div>
            <div>
              <span className="font-heading text-xs text-[#D5F36A] tabular-nums">03</span>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl">RADICAL TRUST</h3>
              <p className="mt-3 text-sm sm:text-base text-[#F1EFE8]/80 leading-relaxed">
                Honouring every donor intention with disciplined stewardship, transparent reporting, and measurable patient outcomes.
              </p>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-[#F1EFE8]/25 flex flex-wrap items-center justify-between gap-4">
            <p className="font-editorial italic text-2xl">
              Explore where donor dollars make the greatest difference today.
            </p>
            <Link
              to="/impact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#D5F36A] text-[#171717] font-heading text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#F1EFE8] transition-colors"
            >
              <span>View Impact Data</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
