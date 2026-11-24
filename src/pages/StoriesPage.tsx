import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { STORIES, StoryCategory } from '../data/content';
import { MaskedReveal } from '../components/MotionPrimitives';

const FILTERS: Array<'All' | StoryCategory> = [
  'All',
  'Innovation',
  'Patient',
  'Donor',
  'Physician',
];

export const StoriesPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | StoryCategory>('All');

  const filteredStories =
    activeFilter === 'All'
      ? STORIES
      : STORIES.filter((story) => story.category === activeFilter);

  const featured = filteredStories[0];
  const rest = filteredStories.slice(1);

  return (
    <div className="bg-[#F1EFE8] text-[#171717] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Magazine Masthead */}
        <header className="border-b-2 border-[#171717] pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-heading uppercase tracking-[0.2em] text-[#171717]/65 mb-5">
            <span>The RUH Editorial Journal</span>
            <span>Vol. XLIII · Saskatoon, Saskatchewan</span>
          </div>
          <h1 className="font-display text-[clamp(3.2rem,9.5vw,8.5rem)] leading-[0.86] tracking-[-0.045em]">
            STORIES OF CARE
          </h1>

          {/* Interactive Filter Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
            <div
              role="tablist"
              aria-label="Filter stories by category"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTERS.map((cat) => {
                const active = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(cat)}
                    className={`px-4 py-2 font-heading text-xs font-bold uppercase tracking-[0.14em] border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#171717] text-[#D5F36A] border-[#171717]'
                        : 'bg-transparent text-[#171717] border-[#171717]/25 hover:border-[#171717]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <span className="font-heading text-xs uppercase tracking-[0.16em] text-[#171717]/65 tabular-nums">
              Showing {filteredStories.length}{' '}
              {filteredStories.length === 1 ? 'Dispatch' : 'Dispatches'}
            </span>
          </div>
        </header>

        {/* Lead Cover Feature */}
        {featured && (
          <section className="mt-12 pb-16 border-b border-[#171717]/25">
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-7">
                <Link
                  to={`/stories/${featured.slug}`}
                  data-cursor="READ"
                  className="group block overflow-hidden bg-[#171717] aspect-[16/10] clip-editorial-cut"
                >
                  <img
                    src={featured.image}
                    alt={featured.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                </Link>
                <p className="mt-2.5 font-editorial italic text-xs text-[#171717]/65">
                  {featured.imageCaption}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-[0.18em] text-[#4039DB]">
                    <span>{featured.issueNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featured.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featured.readTime}</span>
                  </div>
                  <h2 className="mt-4 font-display text-3xl sm:text-5xl leading-[0.95] tracking-[-0.03em] text-balance">
                    <Link
                      to={`/stories/${featured.slug}`}
                      className="hover:text-[#4039DB] transition-colors"
                    >
                      {featured.title}
                    </Link>
                  </h2>
                  <p className="mt-5 font-editorial italic text-2xl text-[#171717]/80 leading-snug">
                    {featured.deck}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#171717]/20 flex items-center justify-between">
                  <span className="text-xs font-heading uppercase tracking-[0.16em] text-[#171717]/65">
                    {featured.date}
                  </span>
                  <Link
                    to={`/stories/${featured.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#171717] text-[#F1EFE8] font-heading text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#4039DB] transition-colors"
                  >
                    <span>Read Full Essay</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </section>
        )}

        {/* Asymmetric Archive Columns */}
        {rest.length > 0 && (
          <section className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-10">
            {rest.map((story, idx) => {
              const wide = idx % 3 === 2;
              return (
                <MaskedReveal
                  key={story.slug}
                  delay={idx * 0.06}
                  className={wide ? 'md:col-span-12' : 'md:col-span-6'}
                >
                  <article
                    className={`group flex gap-5 ${
                      wide ? 'flex-col lg:flex-row lg:items-center' : 'flex-row'
                    }`}
                  >
                    <div className="hidden sm:flex flex-col justify-between items-center border-r border-[#171717]/20 pr-3 py-1 shrink-0">
                      <span className="writing-vertical rotate-180 font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-[#4039DB]">
                        {story.category} · {story.issueNumber}
                      </span>
                    </div>

                    <div
                      className={`flex-1 ${
                        wide
                          ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-center'
                          : 'space-y-4'
                      }`}
                    >
                      <div className={wide ? 'lg:col-span-7' : ''}>
                        <Link
                          to={`/stories/${story.slug}`}
                          data-cursor="READ"
                          className="block overflow-hidden bg-[#171717]"
                        >
                          <div
                            className={`${
                              wide
                                ? 'aspect-[16/9]'
                                : idx % 2 === 0
                                ? 'aspect-[4/5]'
                                : 'aspect-[4/3]'
                            } overflow-hidden`}
                          >
                            <img
                              src={story.image}
                              alt={story.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                          </div>
                        </Link>
                      </div>

                      <div className={wide ? 'lg:col-span-5 space-y-4' : 'space-y-3'}>
                        <div className="flex items-center gap-2 text-xs text-[#171717]/60 font-heading uppercase tracking-[0.14em]">
                          <span>{story.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{story.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>{story.readTime}</span>
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl leading-[1.02] tracking-tight">
                          <Link
                            to={`/stories/${story.slug}`}
                            className="hover:text-[#4039DB] transition-colors"
                          >
                            {story.title}
                          </Link>
                        </h3>
                        <p className="text-sm sm:text-base text-[#171717]/75 leading-relaxed">
                          {story.deck}
                        </p>
                        <Link
                          to={`/stories/${story.slug}`}
                          className="inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#171717] group-hover:text-[#4039DB] transition-colors pt-1"
                        >
                          <span>Read Dispatch</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </MaskedReveal>
              );
            })}
          </section>
        )}
      </div>
    </div>
  );
};
