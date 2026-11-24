import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AREAS_OF_CARE, STORIES } from '../data/content';
import { EditorialImage } from '../components/EditorialImage';

export const StoryArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const storyIndex = STORIES.findIndex((s) => s.slug === slug);
  const story = STORIES[storyIndex >= 0 ? storyIndex : 0];
  const nextStory = STORIES[(storyIndex >= 0 ? storyIndex + 1 : 1) % STORIES.length];
  const relatedArea =
    AREAS_OF_CARE.find((a) => a.slug === story.relatedAreaSlug) ?? AREAS_OF_CARE[0];

  return (
    <article className="bg-[#F1EFE8] text-[#171717] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Top Masthead Rail */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171717]/20 pb-5">
          <Link
            to="/stories"
            className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em] hover:text-[#4039DB] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Journal</span>
          </Link>
          <div className="flex items-center gap-2 text-xs font-heading uppercase tracking-[0.18em] text-[#4039DB]">
            <span>{story.issueNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{story.category}</span>
            <span aria-hidden="true">·</span>
            <span>{story.date}</span>
            <span aria-hidden="true">·</span>
            <span>{story.readTime}</span>
          </div>
        </div>

        {/* Oversized Editorial Headline */}
        <header className="mt-10 max-w-5xl">
          <h1 className="font-display text-[clamp(2.6rem,6.8vw,6rem)] leading-[0.92] tracking-[-0.04em] text-balance">
            {story.title}
          </h1>
          <p className="mt-6 font-editorial italic text-2xl sm:text-3xl text-[#171717]/80 leading-snug max-w-3xl">
            {story.deck}
          </p>
        </header>

        {/* Full-Width Feature Photograph */}
        <div className="mt-12">
          <EditorialImage
            src={story.image}
            alt={story.title}
            figureNumber={story.issueNumber}
            caption={story.imageCaption}
            aspectClass="aspect-[16/9]"
            priority
          />
        </div>

        {/* Asymmetric 70/30 Reading Canvas with Margin Side-Notes */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Reading Column */}
          <div className="lg:col-span-7 lg:col-start-2 space-y-7 max-w-prose">
            {story.body.map((paragraph, idx) => (
              <p
                key={idx}
                className={`text-lg leading-[1.8] text-[#171717]/90 font-sans ${
                  idx === 0
                    ? 'first-letter:font-editorial first-letter:text-6xl first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.82] first-letter:text-[#4039DB]'
                    : ''
                }`}
              >
                {paragraph}
              </p>
            ))}

            {/* Hairline-Bounded Editorial Pull Quote (Zero Thick Left Border) */}
            <blockquote className="my-12 py-8 border-y border-[#171717]">
              <p className="font-editorial italic text-2xl sm:text-3xl leading-snug text-[#171717]">
                “{story.pullQuote}”
              </p>
              <footer className="mt-4 font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#4039DB]">
                — {story.pullQuoteAttribution}
              </footer>
            </blockquote>

            {/* Direct Impact Action tied to Story */}
            <div className="bg-[#171717] text-[#F1EFE8] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#D5F36A]">
                  Connected Area of Care · {relatedArea.number}
                </p>
                <p className="mt-1 font-display text-2xl">
                  Support {relatedArea.name} at RUH
                </p>
              </div>
              <Link
                to={`/donate?area=${relatedArea.slug}`}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#D5F36A] text-[#171717] font-heading text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#4039DB] hover:text-[#F1EFE8] transition-colors whitespace-nowrap shrink-0 w-fit"
              >
                <span>Fund This Care</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Margin Side-Notes Rail */}
          <aside className="lg:col-span-3 lg:col-start-10 lg:sticky lg:top-24 space-y-8 border-t lg:border-t-0 lg:border-l border-[#171717]/20 pt-8 lg:pt-0 lg:pl-8">
            <div>
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#4039DB]">
                Archival Margin Notes
              </p>
              <dl className="mt-5 space-y-6">
                {story.sideNotes.map((note) => (
                  <div key={note.ref} className="border-b border-[#171717]/15 pb-4">
                    <dt className="font-heading text-xs font-bold tabular-nums text-[#171717]">
                      Note {note.ref}
                    </dt>
                    <dd className="mt-1.5 text-sm text-[#171717]/75 leading-relaxed">
                      {note.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#171717]">
                Clinical Discipline
              </p>
              <Link
                to={`/care/${relatedArea.slug}`}
                className="mt-2 inline-flex items-center gap-1.5 font-editorial italic text-xl text-[#4039DB] hover:text-[#171717] transition-colors"
              >
                <span>
                  {relatedArea.number} {relatedArea.name}
                </span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>

        {/* Next Story Editorial Navigator */}
        <div className="mt-24 pt-8 border-t-2 border-[#171717] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="font-heading text-xs uppercase tracking-[0.18em] text-[#171717]/60">
            Next Editorial Feature
          </span>
          <Link
            to={`/stories/${nextStory.slug}`}
            className="group inline-flex items-center gap-3 font-display text-2xl sm:text-3xl hover:text-[#4039DB] transition-colors"
          >
            <span>{nextStory.title}</span>
            <ArrowRight
              className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
};
