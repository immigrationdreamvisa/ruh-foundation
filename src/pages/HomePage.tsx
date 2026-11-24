import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  AREAS_OF_CARE,
  ASSETS,
  GIVING_METHODS,
  STORIES,
} from '../data/content';
import {
  AnimatedCounter,
  Magnetic,
  MaskedReveal,
  ParallaxFrame,
} from '../components/MotionPrimitives';
import { EditorialImage } from '../components/EditorialImage';

export const HomePage: React.FC = () => {
  const [activeAreaIndex, setActiveAreaIndex] = useState<number>(2); // Start on 03 Neurology
  const [activeGivingId, setActiveGivingId] = useState<string>('monthly');
  const storyRailRef = useRef<HTMLDivElement>(null);

  const activeArea = AREAS_OF_CARE[activeAreaIndex];
  const leadStory = STORIES[0];
  const secondaryStories = STORIES.slice(1);

  const scrollStoryRail = (direction: 'left' | 'right') => {
    if (!storyRailRef.current) return;
    const amount = direction === 'right' ? 440 : -440;
    storyRailRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F1EFE8] text-[#171717]">
      {/* =====================================================================
          1. OPENING EXPERIENCE — FULL-SCREEN ASYMMETRIC SWISS COMPOSITION
      ===================================================================== */}
      <section className="relative min-h-[96vh] pt-24 pb-12 px-6 sm:px-10 max-w-[1440px] mx-auto flex flex-col justify-between overflow-hidden">
        {/* Top subtle art-direction coordinates */}
        <div className="flex items-center justify-between border-b border-[#171717]/15 pb-4 text-xs font-heading uppercase tracking-[0.16em] text-[#171717]/70">
          <span>The Future of Care Is Built Together</span>
          <span className="hidden sm:inline tabular-nums">52.1324° N · 106.6406° W</span>
        </div>

        {/* Main Split Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-stretch my-8 flex-1">
          {/* Left Side: Animated Vertical Label + Massive Stacked Typography */}
          <div className="lg:col-span-7 flex gap-4 sm:gap-6 items-stretch relative z-10">
            {/* Animated Vertical Label */}
            <div className="hidden sm:flex flex-col justify-between items-center py-2 border-r border-[#171717]/20 pr-4 shrink-0">
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="writing-vertical rotate-180 font-heading text-[11px] font-semibold uppercase tracking-[0.24em] text-[#171717]/75 whitespace-nowrap"
              >
                ROYAL UNIVERSITY HOSPITAL FOUNDATION / SASKATOON / EST. 1983.
              </motion.p>
              <span className="w-px h-12 bg-[#4039DB]" aria-hidden="true" />
            </div>

            {/* Massive Stacked Headline */}
            <div className="flex flex-col justify-between flex-1 py-2">
              <div>
                <p className="sm:hidden font-heading text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4039DB] mb-4">
                  ROYAL UNIVERSITY HOSPITAL FOUNDATION / SASKATOON / EST. 1983.
                </p>

                <h1 className="font-display text-[clamp(3.3rem,9.6vw,7.8rem)] leading-[0.87] tracking-[-0.045em] text-[#171717] select-none">
                  <motion.span
                    initial={{ opacity: 0, y: 36 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="block whitespace-nowrap"
                  >
                    CARE
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 36 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="block text-[#4039DB] pl-2 sm:pl-4 lg:pl-6 whitespace-nowrap"
                  >
                    CHANGES
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 36 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="block whitespace-nowrap"
                  >
                    EVERYTHING.
                  </motion.span>
                </h1>
              </div>

              {/* Asymmetric Manifesto & Action Row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 pt-6 border-t border-[#171717]/20 grid grid-cols-1 sm:grid-cols-12 gap-6 items-end"
              >
                <p className="sm:col-span-7 text-base sm:text-lg leading-relaxed text-[#171717]/80 font-sans max-w-md">
                  Advancing Saskatchewan’s premier teaching and trauma hospital through donor-powered robotics, imaging, clinical research, and human care.
                </p>
                <div className="sm:col-span-5 flex flex-wrap sm:justify-end gap-3">
                  <Magnetic cursorLabel="GIVE">
                    <Link
                      to="/donate"
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#171717] text-[#F1EFE8] font-heading text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#4039DB] transition-colors whitespace-nowrap"
                    >
                      <span>Support Care</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </Magnetic>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Side: Large Vertical Hospital Photography with Irregular Architectural Crop */}
          <div className="lg:col-span-5 relative flex flex-col">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex-1 min-h-[420px] lg:min-h-[600px]"
            >
              <div className="w-full h-full clip-hero-architectural overflow-hidden bg-[#171717]">
                <ParallaxFrame offset={24} className="w-full h-full">
                  <img
                    src={ASSETS.heroAtrium}
                    alt="Sunlit limestone and glass hospital wing architectural study"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover scale-105"
                  />
                </ParallaxFrame>
              </div>
              {/* Architectural Lime Corner Stamp */}
              <div className="absolute -bottom-3 -left-3 sm:left-4 bg-[#D5F36A] border border-[#171717] px-4 py-3 max-w-[240px]">
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-[#171717]">
                  Saskatoon · Saskatchewan
                </p>
                <p className="font-editorial italic text-lg leading-tight text-[#171717] mt-0.5">
                  Where academic discovery meets urgent care.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Custom Animated Scroll Indicator */}
        <div className="flex items-center justify-between pt-4 border-t border-[#171717]/15">
          <a
            href="#impact-wall"
            className="group inline-flex items-center gap-3 text-xs font-heading font-semibold uppercase tracking-[0.18em] text-[#171717] hover:text-[#4039DB] transition-colors"
          >
            <span className="relative w-8 h-8 border border-[#171717] flex items-center justify-center overflow-hidden group-hover:border-[#4039DB]">
              <motion.span
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </motion.span>
            </span>
            <span>Scroll to Explore</span>
          </a>
          <span className="font-editorial italic text-sm text-[#171717]/65">
            Fig. 00 — Architectural Prelude
          </span>
        </div>
      </section>

      {/* =====================================================================
          2. THE IMPACT WALL — COLOSSAL "$210M" TYPOGRAPHIC MONOLITH
      ===================================================================== */}
      <section
        id="impact-wall"
        className="relative bg-[#4039DB] text-[#F1EFE8] min-h-[88vh] flex flex-col justify-between px-6 sm:px-10 py-14 sm:py-20 overflow-hidden"
      >
        {/* Top Editorial Corner Labels */}
        <div className="max-w-[1440px] w-full mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 border-b border-[#F1EFE8]/20 pb-6 text-xs font-heading uppercase tracking-[0.16em]">
          <div>
            <span className="text-[#D5F36A]">Index 01</span>
            <p className="mt-1 text-[#F1EFE8]">Cumulative Community Investment</p>
          </div>
          <div className="sm:text-center">
            <span className="text-[#D5F36A]">Timeline</span>
            <p className="mt-1 text-[#F1EFE8] tabular-nums">1983 — 2026 · 43 Years</p>
          </div>
          <div className="sm:text-right">
            <span className="text-[#D5F36A]">Mandate</span>
            <p className="mt-1 text-[#F1EFE8]">100% Dedicated to RUH Saskatoon</p>
          </div>
        </div>

        {/* Enormous "$210M" Centerpiece */}
        <div className="max-w-[1440px] w-full mx-auto my-auto py-12 sm:py-16">
          <div className="relative flex flex-col items-center justify-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <div
                className="font-display text-[clamp(5.2rem,22.5vw,22rem)] leading-[0.82] tracking-[-0.06em] text-[#D5F36A] select-none"
                aria-label="210 Million Dollars invested since 1983"
              >
                <AnimatedCounter target={210} prefix="$" suffix="M" duration={1800} />
              </div>
            </motion.div>

            {/* Supporting Editorial Sub-Line */}
            <p className="mt-8 font-editorial italic text-2xl sm:text-4xl text-[#F1EFE8] max-w-3xl text-balance leading-snug">
              Invested by Saskatchewan donors into surgical robotics, neuroimaging, medical fellowships, and patient care priorities.
            </p>
          </div>
        </div>

        {/* Bottom Architectural Data Strip */}
        <div className="max-w-[1440px] w-full mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-[#F1EFE8]/20 pt-8">
          <div>
            <p className="font-display text-3xl sm:text-4xl text-[#F1EFE8] tabular-nums">
              <AnimatedCounter target={9} suffix="" duration={1100} />
            </p>
            <p className="mt-1 text-xs font-heading uppercase tracking-[0.14em] text-[#F1EFE8]/75">
              Specialized Areas of Care
            </p>
          </div>
          <div>
            <p className="font-display text-3xl sm:text-4xl text-[#F1EFE8] tabular-nums">
              <AnimatedCounter target={1200} suffix="+" duration={1400} />
            </p>
            <p className="mt-1 text-xs font-heading uppercase tracking-[0.14em] text-[#F1EFE8]/75">
              Annual Medical & Nursing Trainees
            </p>
          </div>
          <div>
            <p className="font-display text-3xl sm:text-4xl text-[#F1EFE8] tabular-nums">
              $1.2M
            </p>
            <p className="mt-1 text-xs font-heading uppercase tracking-[0.14em] text-[#F1EFE8]/75">
              Robotic Epilepsy Surgery Campaign
            </p>
          </div>
          <div className="flex items-end lg:justify-end">
            <Link
              to="/impact"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#F1EFE8] text-[#171717] font-heading text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#D5F36A] transition-colors whitespace-nowrap"
            >
              <span>Inspect Full Impact</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. THE HUMAN ELEMENT — OVERLAPPING ASYMMETRIC EDITORIAL COLLAGE
      ===================================================================== */}
      <section className="py-24 sm:py-32 px-6 sm:px-10 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Top-Left Primary Wide Frame */}
          <div className="lg:col-span-7 relative">
            <MaskedReveal>
              <EditorialImage
                src={ASSETS.humanSurgicalTeam}
                alt="Hospital clinicians reviewing neuroimaging studies together"
                figureNumber="Fig. 01"
                caption="Multidisciplinary clinical review — Representative editorial photography."
                aspectClass="aspect-[4/3]"
              />
            </MaskedReveal>

            {/* Overlaid Statement Block crossing image edge */}
            <div className="relative lg:-mt-20 lg:ml-14 z-10 bg-[#F1EFE8] border border-[#171717] p-6 sm:p-10 mt-6 shadow-[8px_8px_0px_#171717]">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#4039DB] mb-4">
                The Human Element
              </p>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] leading-[0.94] tracking-[-0.03em] text-[#171717] text-balance">
                BEHIND EVERY ADVANCEMENT, THERE IS A HUMAN STORY.
              </h2>
              <p className="mt-6 text-base text-[#171717]/75 max-w-xl leading-relaxed font-sans">
                Equipment never heals on its own. Philanthropy puts sharper instruments into steady hands—empowering nurses, surgeons, researchers, and families across every corridor of Royal University Hospital.
              </p>
            </div>
          </div>

          {/* Right Asymmetric Overlapping Column */}
          <div className="lg:col-span-5 flex flex-col gap-10 lg:pt-16">
            <MaskedReveal delay={0.12}>
              <EditorialImage
                src={ASSETS.humanNursePatient}
                alt="Nurse sitting attentively beside an older patient by a sunlit hospital window"
                figureNumber="Fig. 02"
                caption="Compassionate bedside care — Representative editorial photography."
                aspectClass="aspect-[3/4]"
                className="lg:w-[88%] lg:ml-auto"
              />
            </MaskedReveal>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
              <div className="sm:col-span-7">
                <MaskedReveal delay={0.2}>
                  <EditorialImage
                    src={ASSETS.humanResearchLab}
                    alt="Biomedical scientist working with optical microscope in university lab"
                    figureNumber="Fig. 03"
                    caption="Translational laboratory inquiry — Representative editorial photography."
                    aspectClass="aspect-square"
                  />
                </MaskedReveal>
              </div>
              <div className="sm:col-span-5 pb-4">
                <p className="font-editorial italic text-xl leading-snug text-[#171717]">
                  “Every discovery begins beside a patient waiting for a better tomorrow.”
                </p>
                <Link
                  to="/about"
                  className="mt-4 inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#4039DB] hover:text-[#171717] transition-colors"
                >
                  <span>Our 43-Year Story</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. AREAS OF CARE — INTERACTIVE FULL-WIDTH NUMBERED INDEX
      ===================================================================== */}
      <section className="relative bg-[#171717] text-[#F1EFE8] overflow-hidden">
        {/* Dynamic Crossfading Full-Bleed Background Photograph */}
        <div className="absolute inset-0 pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeArea.slug}
              src={activeArea.image}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 0.36, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-r from-[#171717] via-[#171717]/82 to-[#171717]/55" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 py-24 sm:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#F1EFE8]/20 pb-8">
            <div>
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#D5F36A]">
                Areas of Care · Interactive Exploration
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-6xl tracking-[-0.03em] leading-[0.95]">
                NINE PILLARS OF CARE.
              </h2>
            </div>
            <Link
              to="/care"
              className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#F1EFE8] hover:text-[#D5F36A] transition-colors whitespace-nowrap"
            >
              <span>Open Full-Screen Explorer</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-10 items-start">
            {/* Full-Width Interactive Numbered List */}
            <ul className="lg:col-span-7 divide-y divide-[#F1EFE8]/15">
              {AREAS_OF_CARE.map((area, index) => {
                const isSelected = index === activeAreaIndex;
                return (
                  <li key={area.slug}>
                    <Link
                      to={`/care/${area.slug}`}
                      onMouseEnter={() => setActiveAreaIndex(index)}
                      onFocus={() => setActiveAreaIndex(index)}
                      data-cursor="EXPLORE"
                      className="group flex items-baseline justify-between gap-4 py-4 sm:py-5 transition-colors focus-visible:outline-2 focus-visible:outline-[#D5F36A]"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-7">
                        <span
                          className={`font-heading text-sm sm:text-base tabular-nums transition-colors ${
                            isSelected ? 'text-[#D5F36A]' : 'text-[#B9B8B3]'
                          }`}
                        >
                          {area.number}
                        </span>
                        <span
                          className={`font-display text-2xl sm:text-4xl lg:text-[2.75rem] tracking-tight leading-none transition-all duration-200 ${
                            isSelected
                              ? 'text-[#D5F36A] translate-x-2'
                              : 'text-[#F1EFE8]/85 group-hover:text-[#F1EFE8] group-hover:translate-x-2'
                          }`}
                        >
                          {area.name}
                        </span>
                      </div>
                      <ArrowUpRight
                        className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                          isSelected
                            ? 'text-[#D5F36A] translate-x-0.5 -translate-y-0.5'
                            : 'text-[#B9B8B3] group-hover:text-[#F1EFE8]'
                        }`}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Live Editorial Preview Panel */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeArea.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="border border-[#F1EFE8]/25 bg-[#171717]/85 backdrop-blur-md p-6 sm:p-8"
                >
                  <div className="overflow-hidden aspect-[16/10] bg-[#171717] mb-6">
                    <img
                      src={activeArea.image}
                      alt={activeArea.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#F1EFE8]/15 pb-4">
                    <span className="font-heading text-xs uppercase tracking-[0.2em] text-[#D5F36A]">
                      {activeArea.number} · {activeArea.name}
                    </span>
                    <span className="font-display text-2xl text-[#F1EFE8] tabular-nums">
                      {activeArea.donorImpactMetric}
                    </span>
                  </div>
                  <p className="mt-5 font-editorial italic text-2xl text-[#F1EFE8] leading-snug">
                    {activeArea.shortLine}
                  </p>
                  <p className="mt-3 text-sm text-[#B9B8B3] leading-relaxed font-sans">
                    {activeArea.description}
                  </p>
                  <div className="mt-6 pt-5 border-t border-[#F1EFE8]/15 flex items-center justify-between">
                    <span className="text-xs text-[#B9B8B3] max-w-[220px]">
                      {activeArea.imageCaption}
                    </span>
                    <Link
                      to={`/care/${activeArea.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#D5F36A] text-[#171717] font-heading text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#F1EFE8] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Open Dossier</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. STORIES — MAGAZINE EXPERIENCE + HORIZONTAL STORYTELLING RAIL
      ===================================================================== */}
      <section className="py-24 sm:py-32 bg-[#F1EFE8] text-[#171717]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
          {/* Editorial Masthead Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#171717] pb-6">
            <div>
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-[#4039DB]">
                The RUH Journal · Issue 2026
              </p>
              <h2 className="mt-2 font-display text-4xl sm:text-6xl tracking-[-0.03em] leading-[0.94]">
                DISPATCHES FROM THE FRONTIER.
              </h2>
            </div>
            <Link
              to="/stories"
              className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#171717] hover:text-[#4039DB] transition-colors whitespace-nowrap"
            >
              <span>All Editorial Stories</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Lead Story Spread: Saskatchewan's First Robotic Epilepsy Surgery */}
          <article className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch border-b border-[#171717]/20 pb-16">
            <div className="lg:col-span-8 relative">
              <Link
                to={`/stories/${leadStory.slug}`}
                data-cursor="READ"
                className="group block"
              >
                <div className="clip-editorial-cut overflow-hidden bg-[#171717] aspect-[16/10]">
                  <img
                    src={leadStory.image}
                    alt={leadStory.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                </div>
              </Link>
              <p className="mt-2.5 font-editorial italic text-xs text-[#171717]/65">
                {leadStory.imageCaption}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-heading uppercase tracking-[0.16em] text-[#4039DB]">
                    <span>{leadStory.issueNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadStory.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadStory.readTime}</span>
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl leading-[0.98] tracking-[-0.025em] text-balance">
                    <Link
                      to={`/stories/${leadStory.slug}`}
                      className="hover:text-[#4039DB] transition-colors"
                    >
                      {leadStory.title}
                    </Link>
                  </h3>
                  <p className="text-base text-[#171717]/75 leading-relaxed font-sans">
                    {leadStory.deck}
                  </p>
                </div>
                <span className="hidden sm:block writing-vertical font-heading text-[10px] font-bold uppercase tracking-[0.24em] text-[#171717]/50 shrink-0">
                  FEATURED BREAKTHROUGH
                </span>
              </div>

              <div className="pt-6 border-t border-[#171717]/15 flex items-center justify-between">
                <span className="font-editorial italic text-base text-[#171717]/70">
                  {leadStory.date}
                </span>
                <Link
                  to={`/stories/${leadStory.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#171717] text-[#F1EFE8] font-heading text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#4039DB] transition-colors"
                >
                  <span>Read Feature</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          {/* Horizontal Scrolling Storytelling Rail */}
          <div className="mt-14">
            <div className="flex items-center justify-between mb-6">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/65">
                Patient · Donor · Physician · Medical Innovation
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollStoryRail('left')}
                  aria-label="Scroll stories left"
                  className="w-10 h-10 border border-[#171717] flex items-center justify-center hover:bg-[#171717] hover:text-[#F1EFE8] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollStoryRail('right')}
                  aria-label="Scroll stories right"
                  className="w-10 h-10 border border-[#171717] flex items-center justify-center hover:bg-[#171717] hover:text-[#F1EFE8] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              ref={storyRailRef}
              className="flex gap-8 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory"
            >
              {secondaryStories.map((story, idx) => (
                <article
                  key={story.slug}
                  className="snap-start shrink-0 w-[85vw] sm:w-[420px] lg:w-[460px] flex gap-4 group"
                >
                  {/* Vertical Category Label */}
                  <div className="flex flex-col justify-between items-center py-1 border-r border-[#171717]/20 pr-3 shrink-0">
                    <span className="writing-vertical rotate-180 font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-[#4039DB]">
                      {story.category} · {story.issueNumber}
                    </span>
                    <span className="font-heading text-[10px] text-[#171717]/50 tabular-nums">
                      0{idx + 2}
                    </span>
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <Link
                        to={`/stories/${story.slug}`}
                        data-cursor="READ"
                        className="block overflow-hidden bg-[#171717]"
                      >
                        <div
                          className={`${
                            idx % 2 === 0 ? 'aspect-[4/5]' : 'aspect-[4/3]'
                          } overflow-hidden`}
                        >
                          <img
                            src={story.image}
                            alt={story.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                          />
                        </div>
                      </Link>
                      <div className="mt-4 flex items-center gap-2 text-xs text-[#171717]/60 font-sans">
                        <span>{story.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{story.readTime}</span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl leading-[1.05] tracking-tight">
                        <Link
                          to={`/stories/${story.slug}`}
                          className="hover:text-[#4039DB] transition-colors"
                        >
                          {story.title}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-sm text-[#171717]/75 leading-relaxed line-clamp-3">
                        {story.deck}
                      </p>
                    </div>

                    <Link
                      to={`/stories/${story.slug}`}
                      className="mt-5 inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#171717] group-hover:text-[#4039DB] transition-colors"
                    >
                      <span>Open Article</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. GIVING — BOLD ACID LIME INTERACTIVE TYPOGRAPHIC LIST
      ===================================================================== */}
      <section className="bg-[#D5F36A] text-[#171717] py-24 sm:py-32 px-6 sm:px-10">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#171717]">
            <div className="lg:col-span-8">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#171717]/75">
                Philanthropy In Motion
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.8rem,7.2vw,6.4rem)] leading-[0.89] tracking-[-0.04em] text-balance">
                YOUR GENEROSITY. THEIR NEXT CHANCE.
              </h2>
            </div>
            <div className="lg:col-span-4 flex flex-col justify-end gap-5">
              <p className="text-base sm:text-lg leading-relaxed text-[#171717]/85 font-sans">
                Select a giving pathway below to see how your commitment directly funds equipment, research, and patient comfort at Royal University Hospital.
              </p>
              <Magnetic cursorLabel="DONATE">
                <Link
                  to="/donate"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#171717] text-[#F1EFE8] font-heading text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#4039DB] transition-colors w-fit"
                >
                  <span>Open Donation Interface</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Magnetic>
            </div>
          </div>

          {/* Interactive Typographic List — Zero Cards */}
          <div className="divide-y divide-[#171717]">
            {GIVING_METHODS.map((method) => {
              const isOpen = activeGivingId === method.id;
              return (
                <div
                  key={method.id}
                  onMouseEnter={() => setActiveGivingId(method.id)}
                  className="py-6 sm:py-8 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setActiveGivingId(method.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex flex-col md:flex-row md:items-baseline justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#171717]"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-8">
                      <span className="font-heading text-sm font-bold tabular-nums text-[#171717]/70">
                        {method.index}
                      </span>
                      <span className="font-display text-3xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-none">
                        {method.name}
                      </span>
                    </div>
                    <span className="font-editorial italic text-xl sm:text-2xl text-[#171717]/80 md:text-right max-w-md">
                      {method.summary}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 sm:pl-14 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                          <p className="md:col-span-8 text-base text-[#171717]/85 max-w-2xl leading-relaxed font-sans">
                            {method.detail}
                          </p>
                          <div className="md:col-span-4 flex md:justify-end">
                            <Link
                              to={`/donate?method=${method.id}`}
                              className="inline-flex items-center gap-2 px-5 py-3 bg-[#4039DB] text-[#F1EFE8] font-heading text-xs font-bold uppercase tracking-[0.15em] hover:bg-[#171717] transition-colors whitespace-nowrap"
                            >
                              <span>Choose {method.name}</span>
                              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. COMMUNITY — DYNAMIC EDITORIAL PHOTO COLLAGE (NO STANDARD GRID)
      ===================================================================== */}
      <section className="py-24 sm:py-32 px-6 sm:px-10 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-[#4039DB]">
              Saskatoon Community Movement
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl leading-[0.94] tracking-[-0.03em]">
              BUILT BY NEIGHBOURS, VOLUNTEERS & GATHERINGS.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
            <Link
              to="/events"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#171717] font-heading text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#171717] hover:text-[#F1EFE8] transition-colors whitespace-nowrap"
            >
              <span>Event Posters</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              to="/get-involved"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#4039DB] text-[#F1EFE8] font-heading text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#171717] transition-colors whitespace-nowrap"
            >
              <span>Get Involved</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Staggered Asymmetric Editorial Collage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Elevated Landscape Piece */}
          <div className="lg:col-span-6 space-y-6">
            <MaskedReveal>
              <EditorialImage
                src={ASSETS.communityGalaFeast}
                alt="Evening philanthropy long-table dinner gathering"
                figureNumber="Collage 01"
                caption="Signature culinary philanthropy evenings — Representative editorial photography."
                aspectClass="aspect-[4/3]"
              />
            </MaskedReveal>
            <div className="lg:pl-16 pt-2">
              <p className="font-editorial italic text-2xl sm:text-3xl leading-snug text-[#171717]">
                From culinary feasts to dawn river runs, Saskatoon turns solidarity into state-of-the-art clinical equipment.
              </p>
            </div>
          </div>

          {/* Middle Offset Tall Vertical Piece */}
          <div className="lg:col-span-3 lg:mt-24">
            <MaskedReveal delay={0.1}>
              <EditorialImage
                src={ASSETS.communityVolunteers}
                alt="Community volunteers preparing event kits and flowers in sunlit hall"
                figureNumber="Collage 02"
                caption="Community volunteer organizers — Representative editorial photography."
                aspectClass="aspect-[3/4]"
              />
            </MaskedReveal>
          </div>

          {/* Right High Architectural Panoramic Piece + Stat Note */}
          <div className="lg:col-span-3 flex flex-col gap-6 lg:-mt-8">
            <div className="border-t-2 border-[#4039DB] pt-4">
              <p className="font-display text-4xl text-[#4039DB] tabular-nums">120+</p>
              <p className="mt-1 text-xs font-heading uppercase tracking-[0.14em] text-[#171717]/75">
                Community-led fundraisers & signature gatherings annually
              </p>
            </div>
            <MaskedReveal delay={0.18}>
              <EditorialImage
                src={ASSETS.communityRiverRun}
                alt="Runners crossing a Saskatoon riverfront bridge at sunrise"
                figureNumber="Collage 03"
                caption="Riverfront endurance fundraisers — Representative editorial photography."
                aspectClass="aspect-[16/10]"
              />
            </MaskedReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. FINAL SCREEN — DRAMATIC INK BLACK BREAKTHROUGH FINALE
      ===================================================================== */}
      <section className="relative bg-[#171717] text-[#F1EFE8] min-h-[82vh] flex flex-col justify-between px-6 sm:px-10 py-20 sm:py-28">
        <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between border-b border-[#F1EFE8]/15 pb-5 text-xs font-heading uppercase tracking-[0.2em] text-[#B9B8B3]">
          <span>Royal University Hospital Foundation</span>
          <span>Saskatoon · Saskatchewan</span>
        </div>

        <div className="max-w-[1440px] w-full mx-auto my-auto py-16">
          <MaskedReveal>
            <h2 className="font-display text-[clamp(3rem,9.2vw,8.4rem)] leading-[0.88] tracking-[-0.045em] text-[#F1EFE8] text-balance max-w-[18ch]">
              THE NEXT BREAKTHROUGH STARTS WITH US.
            </h2>
          </MaskedReveal>

          <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-6">
            <Magnetic cursorLabel="GIVE NOW" strength={0.25}>
              <Link
                to="/donate"
                className="inline-flex items-center gap-3 px-9 py-5 bg-[#D5F36A] text-[#171717] font-heading text-sm font-bold uppercase tracking-[0.16em] hover:bg-[#4039DB] hover:text-[#F1EFE8] transition-colors duration-200 whitespace-nowrap"
              >
                <span>Donate Now</span>
                <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </Magnetic>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-5 border border-[#F1EFE8]/30 text-[#F1EFE8] font-heading text-xs font-semibold uppercase tracking-[0.16em] hover:border-[#D5F36A] hover:text-[#D5F36A] transition-colors whitespace-nowrap"
            >
              <span>Speak With Our Team</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="max-w-[1440px] w-full mx-auto border-t border-[#F1EFE8]/15 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#B9B8B3]">
          <span className="font-editorial italic text-base text-[#F1EFE8]/80">
            The future of care is built together.
          </span>
          <span className="font-heading uppercase tracking-[0.18em]">Est. 1983</span>
        </div>
      </section>
    </div>
  );
};
