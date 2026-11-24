import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  ASSETS,
  CONTACT_INFO,
  DECADE_GROWTH,
  IMPACT_ALLOCATIONS,
} from '../data/content';
import { AnimatedCounter, MaskedReveal } from '../components/MotionPrimitives';
import { EditorialImage } from '../components/EditorialImage';

export const ImpactPage: React.FC = () => {
  const [selectedSlice, setSelectedSlice] = useState<number>(0);
  const activeAllocation = IMPACT_ALLOCATIONS[selectedSlice];

  return (
    <div className="bg-[#F1EFE8] text-[#171717] pt-28 pb-24">
      {/* Colossal Numerical Header */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="border-b border-[#171717] pb-12">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#4039DB]">
            Our Impact · Quantitative Ledger
          </p>
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="font-display text-[clamp(4.2rem,14vw,13rem)] leading-[0.82] tracking-[-0.055em] text-[#171717]">
                <AnimatedCounter target={210} prefix="$" suffix="M+" duration={1700} />
              </div>
              <p className="mt-5 font-editorial italic text-2xl sm:text-4xl text-[#171717]/80 max-w-2xl leading-snug">
                Donated by Saskatchewan communities since 1983—powering clinical firsts, diagnostic speed, and human-centred spaces at Royal University Hospital.
              </p>
            </div>
            <div className="lg:col-span-4 grid grid-cols-2 gap-6 border-t lg:border-t-0 lg:border-l border-[#171717]/20 pt-6 lg:pt-0 lg:pl-8">
              <div>
                <p className="font-display text-4xl text-[#4039DB] tabular-nums">
                  <AnimatedCounter target={43} duration={1200} />
                </p>
                <p className="mt-1 text-xs font-heading uppercase tracking-[0.14em] text-[#171717]/70">
                  Years of Stewardship
                </p>
              </div>
              <div>
                <p className="font-display text-4xl text-[#4039DB] tabular-nums">
                  100%
                </p>
                <p className="mt-1 text-xs font-heading uppercase tracking-[0.14em] text-[#171717]/70">
                  Local Saskatchewan Care
                </p>
              </div>
              <div>
                <p className="font-display text-4xl text-[#171717] tabular-nums">
                  $1.2M
                </p>
                <p className="mt-1 text-xs font-heading uppercase tracking-[0.14em] text-[#171717]/70">
                  ROSA Robotics Campaign
                </p>
              </div>
              <div>
                <p className="font-display text-4xl text-[#171717] tabular-nums">
                  65K+
                </p>
                <p className="mt-1 text-xs font-heading uppercase tracking-[0.14em] text-[#171717]/70">
                  Annual Emergency Visits
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Swiss Allocation Data Visualizer */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <div className="flex items-baseline justify-between mb-8">
              <h2 className="font-display text-3xl sm:text-5xl tracking-[-0.03em]">
                CAPITAL ALLOCATION
              </h2>
              <span className="font-heading text-xs uppercase tracking-[0.16em] text-[#171717]/60">
                Select any bar to inspect
              </span>
            </div>

            <div className="space-y-6">
              {IMPACT_ALLOCATIONS.map((item, idx) => {
                const isSelected = idx === selectedSlice;
                return (
                  <button
                    key={item.area}
                    type="button"
                    onClick={() => setSelectedSlice(idx)}
                    onMouseEnter={() => setSelectedSlice(idx)}
                    className={`w-full text-left p-5 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#171717] text-[#F1EFE8] border-[#171717]'
                        : 'bg-transparent text-[#171717] border-[#171717]/20 hover:border-[#171717]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-heading text-sm sm:text-base font-bold">
                        0{idx + 1}. {item.area}
                      </span>
                      <span
                        className={`font-display text-2xl tabular-nums ${
                          isSelected ? 'text-[#D5F36A]' : 'text-[#4039DB]'
                        }`}
                      >
                        {item.share}%
                      </span>
                    </div>

                    {/* Crisp Architectural Progress Bar */}
                    <div
                      className={`mt-3 h-3 w-full ${
                        isSelected ? 'bg-[#F1EFE8]/15' : 'bg-[#171717]/10'
                      }`}
                    >
                      <div
                        className={`h-full transition-all duration-500 ${
                          isSelected ? 'bg-[#D5F36A]' : 'bg-[#4039DB]'
                        }`}
                        style={{ width: `${item.share * 2.4}%`, maxWidth: '100%' }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Detail Box + Cumulative Decade Trajectory SVG */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#4039DB] text-[#F1EFE8] p-8 sm:p-10">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#D5F36A]">
                Selected Funding Stream
              </p>
              <h3 className="mt-3 font-display text-3xl leading-tight">
                {activeAllocation.area}
              </h3>
              <div className="mt-6 flex items-baseline gap-4 border-y border-[#F1EFE8]/25 py-5">
                <span className="font-display text-5xl text-[#D5F36A] tabular-nums">
                  ${activeAllocation.amountMillions.toFixed(1)}M
                </span>
                <span className="font-heading text-xs uppercase tracking-[0.14em] text-[#F1EFE8]/80">
                  Illustrative Cumulative Share ({activeAllocation.share}%)
                </span>
              </div>
              <p className="mt-5 text-base text-[#F1EFE8]/90 leading-relaxed">
                {activeAllocation.highlight}
              </p>
            </div>

            {/* Cumulative Trajectory Architectural Chart */}
            <div className="border border-[#171717] p-6 sm:p-8 bg-[#F1EFE8]">
              <div className="flex items-baseline justify-between mb-6">
                <p className="font-heading text-xs font-bold uppercase tracking-[0.18em]">
                  Cumulative Trajectory ($M)
                </p>
                <span className="text-xs font-sans text-[#171717]/60 tabular-nums">
                  1983 — 2026
                </span>
              </div>
              <div className="grid grid-cols-5 gap-3 items-end h-48 pt-6 border-b border-[#171717]">
                {DECADE_GROWTH.map((step, i) => {
                  const pct = Math.round((step.cumulative / 210) * 100);
                  const isLatest = i === DECADE_GROWTH.length - 1;
                  return (
                    <div key={step.label} className="flex flex-col items-center h-full justify-end">
                      <span className="font-heading text-xs font-bold tabular-nums mb-2">
                        ${step.cumulative}M
                      </span>
                      <div
                        className={`w-full transition-all duration-500 ${
                          isLatest ? 'bg-[#4039DB]' : 'bg-[#171717]'
                        }`}
                        style={{ height: `${pct}%` }}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="grid grid-cols-5 gap-3 mt-2 text-center">
                {DECADE_GROWTH.map((step) => (
                  <span
                    key={step.label}
                    className="text-[10px] font-heading uppercase tracking-tight text-[#171717]/70 tabular-nums"
                  >
                    {step.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hybrid Imaging Wing Editorial Spread */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 mt-24">
        <MaskedReveal>
          <EditorialImage
            src={ASSETS.impactImagingWing}
            alt="Modern hospital hybrid diagnostic imaging and surgical innovation wing"
            figureNumber="Impact Fig. 01"
            caption="Modern hybrid diagnostic and interventional clinical wing — Representative architectural photography."
            aspectClass="aspect-[16/8]"
          />
        </MaskedReveal>
      </section>

      {/* Accountability & Annual Report Ledger */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 mt-20">
        <div className="bg-[#D5F36A] text-[#171717] p-8 sm:p-14 border border-[#171717] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em]">
              Financial Stewardship · {CONTACT_INFO.charitableNumber}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl leading-[0.95] tracking-[-0.03em]">
              TRANSPARENT STEWARDSHIP. VERIFIED OUTCOMES.
            </h2>
            <p className="mt-4 text-base text-[#171717]/85 leading-relaxed">
              Every year, Royal University Hospital Foundation publishes complete audited financial statements and clinical impact reports detailing equipment purchases, fellowships, and research grants.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 px-6 py-4 bg-[#171717] text-[#F1EFE8] font-heading text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#4039DB] transition-colors whitespace-nowrap"
            >
              <span>Invest in Next Breakthrough</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
