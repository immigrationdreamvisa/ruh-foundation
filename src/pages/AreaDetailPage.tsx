import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AREAS_OF_CARE, STORIES } from '../data/content';
import { EditorialImage } from '../components/EditorialImage';
import { Magnetic } from '../components/MotionPrimitives';

export const AreaDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const index = AREAS_OF_CARE.findIndex((a) => a.slug === slug);
  const area = AREAS_OF_CARE[index >= 0 ? index : 0];
  const nextArea = AREAS_OF_CARE[(index >= 0 ? index + 1 : 1) % AREAS_OF_CARE.length];
  const relatedStory =
    STORIES.find((s) => s.slug === area.relatedStorySlug) ?? STORIES[0];

  return (
    <div className="bg-[#F1EFE8] text-[#171717] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Back Breadcrumb */}
        <div className="flex items-center justify-between border-b border-[#171717]/20 pb-5">
          <Link
            to="/care"
            className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#171717] hover:text-[#4039DB] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All Areas of Care</span>
          </Link>
          <span className="font-heading text-xs uppercase tracking-[0.2em] text-[#4039DB] tabular-nums">
            Discipline {area.number} / 09
          </span>
        </div>

        {/* Hero Title & Stat Split */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <span className="font-display text-6xl sm:text-8xl text-[#4039DB]/25 leading-none block tabular-nums">
              {area.number}
            </span>
            <h1 className="mt-2 font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-[-0.04em]">
              {area.name}
            </h1>
            <p className="mt-6 font-editorial italic text-2xl sm:text-3xl text-[#171717]/80 max-w-2xl leading-snug">
              {area.shortLine}
            </p>
          </div>
          <div className="lg:col-span-4 border-t border-[#171717] pt-5">
            <p className="font-display text-5xl sm:text-6xl text-[#4039DB] tabular-nums leading-none">
              {area.donorImpactMetric}
            </p>
            <p className="mt-2 text-sm text-[#171717]/75 leading-relaxed">
              {area.donorImpactLabel}
            </p>
          </div>
        </div>

        {/* Full-Bleed Architectural Photograph */}
        <div className="mt-12">
          <EditorialImage
            src={area.image}
            alt={area.name}
            figureNumber={`Care ${area.number}`}
            caption={area.imageCaption}
            aspectClass="aspect-[16/8]"
            priority
          />
        </div>

        {/* Editorial Body & Priority Equipment Specs */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-[#171717] pt-12">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#4039DB]">
              Clinical Scope & Urgency
            </h2>
            <p className="text-lg sm:text-xl leading-relaxed text-[#171717]/85 font-sans">
              {area.description}
            </p>

            <div className="pt-6 space-y-3">
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#171717]">
                Core Program Pillars
              </h3>
              <ul className="divide-y divide-[#171717]/15 border-y border-[#171717]/15">
                {area.clinicalFocus.map((focus, i) => (
                  <li key={focus} className="py-4 flex items-baseline gap-4">
                    <span className="font-heading text-xs font-bold text-[#4039DB] tabular-nums">
                      0{i + 1}
                    </span>
                    <span className="text-base text-[#171717]">{focus}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-8">
            <div className="bg-[#171717] text-[#F1EFE8] p-8 sm:p-10">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#D5F36A]">
                Donor-Funded Equipment Priorities
              </p>
              <div className="mt-6 divide-y divide-[#F1EFE8]/15">
                {area.priorityEquipment.map((eq) => (
                  <div key={eq.name} className="py-5 first:pt-0 last:pb-0">
                    <h3 className="font-heading text-lg font-bold text-[#F1EFE8]">
                      {eq.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#B9B8B3] leading-relaxed">
                      {eq.purpose}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-[#F1EFE8]/15 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#B9B8B3]">
                  100% designated to {area.name} at RUH
                </span>
                <Magnetic cursorLabel="GIVE">
                  <Link
                    to={`/donate?area=${area.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#D5F36A] text-[#171717] font-heading text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#4039DB] hover:text-[#F1EFE8] transition-colors whitespace-nowrap"
                  >
                    <span>Designate a Gift</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </Magnetic>
              </div>
            </div>

            {/* Related Editorial Story Link */}
            <div className="border border-[#171717] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#4039DB]">
                  Related Story · {relatedStory.category}
                </p>
                <h3 className="mt-2 font-display text-2xl leading-tight">
                  {relatedStory.title}
                </h3>
              </div>
              <Link
                to={`/stories/${relatedStory.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#171717] text-[#F1EFE8] font-heading text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#4039DB] transition-colors whitespace-nowrap shrink-0 w-fit"
              >
                <span>Read Story</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Next Area Footer Rail */}
        <div className="mt-20 pt-8 border-t border-[#171717] flex items-center justify-between">
          <span className="font-heading text-xs uppercase tracking-[0.18em] text-[#171717]/60">
            Next Clinical Pillar
          </span>
          <Link
            to={`/care/${nextArea.slug}`}
            className="group inline-flex items-center gap-3 font-display text-2xl sm:text-4xl hover:text-[#4039DB] transition-colors"
          >
            <span className="text-[#4039DB] tabular-nums">{nextArea.number}</span>
            <span>{nextArea.name}</span>
            <ArrowRight
              className="w-6 h-6 group-hover:translate-x-1 transition-transform"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};
