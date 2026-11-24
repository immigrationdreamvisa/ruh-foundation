import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { AREAS_OF_CARE } from '../data/content';

export const AreasOfCarePage: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const current = AREAS_OF_CARE[selectedIndex];

  return (
    <div className="min-h-screen bg-[#171717] text-[#F1EFE8] pt-24 pb-16">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Top Interactive Category Bar */}
        <div className="border-b border-[#F1EFE8]/15 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#D5F36A]">
              Full-Screen Category Exploration
            </p>
            <h1 className="mt-2 font-display text-4xl sm:text-6xl tracking-[-0.03em] leading-[0.94]">
              AREAS OF CARE
            </h1>
          </div>
          <p className="text-sm text-[#B9B8B3] max-w-md font-sans">
            Select any of the nine clinical disciplines below to inspect equipment priorities, clinical scope, and direct funding opportunities at Royal University Hospital.
          </p>
        </div>

        {/* Interactive Split Stage */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 min-h-[72vh]">
          {/* Left Selector Column */}
          <div
            role="tablist"
            aria-label="Areas of Care"
            className="lg:col-span-4 flex flex-col border-t border-[#F1EFE8]/15"
          >
            {AREAS_OF_CARE.map((area, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={area.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedIndex(idx)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between px-4 py-4 border-b border-[#F1EFE8]/15 text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D5F36A] text-[#171717]'
                      : 'text-[#F1EFE8]/80 hover:bg-[#F1EFE8]/5 hover:text-[#F1EFE8]'
                  }`}
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-heading text-xs font-bold tabular-nums opacity-70">
                      {area.number}
                    </span>
                    <span className="font-heading text-base sm:text-lg font-bold tracking-tight">
                      {area.name}
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          {/* Right Live Stage Viewport */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col h-full justify-between gap-8"
              >
                {/* Cinematic Framed Image */}
                <div className="relative overflow-hidden aspect-[16/9] bg-[#222]">
                  <img
                    src={current.image}
                    alt={current.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <span className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#D5F36A]">
                        Discipline {current.number} / 09
                      </span>
                      <h2 className="mt-1 font-display text-3xl sm:text-5xl text-[#F1EFE8] leading-none">
                        {current.name}
                      </h2>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-3xl sm:text-4xl text-[#D5F36A] tabular-nums leading-none">
                        {current.donorImpactMetric}
                      </p>
                      <p className="mt-1 text-[11px] font-sans text-[#F1EFE8]/80 max-w-[200px]">
                        {current.donorImpactLabel}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Dossier Summary */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  <div className="md:col-span-7 space-y-4">
                    <p className="font-editorial italic text-2xl text-[#F1EFE8] leading-snug">
                      {current.shortLine}
                    </p>
                    <p className="text-sm sm:text-base text-[#B9B8B3] leading-relaxed">
                      {current.description}
                    </p>
                    <p className="text-xs font-editorial italic text-[#B9B8B3]/75">
                      {current.imageCaption}
                    </p>
                  </div>

                  <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-[#F1EFE8]/15 pt-5 md:pt-0 md:pl-6 space-y-4">
                    <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#D5F36A]">
                      Clinical Priorities
                    </h3>
                    <ul className="space-y-2.5 text-sm text-[#F1EFE8]/85">
                      {current.clinicalFocus.map((item) => (
                        <li key={item} className="leading-snug">
                          — {item}
                        </li>
                      ))}
                    </ul>
                    <div className="pt-4 flex flex-wrap gap-3">
                      <Link
                        to={`/care/${current.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-3 bg-[#4039DB] text-[#F1EFE8] font-heading text-xs font-bold uppercase tracking-[0.15em] hover:bg-[#D5F36A] hover:text-[#171717] transition-colors whitespace-nowrap"
                      >
                        <span>Full Area Page</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <Link
                        to={`/donate?area=${current.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-3 border border-[#F1EFE8]/30 text-[#F1EFE8] font-heading text-xs font-bold uppercase tracking-[0.15em] hover:border-[#D5F36A] hover:text-[#D5F36A] transition-colors whitespace-nowrap"
                      >
                        <span>Fund {current.name}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
