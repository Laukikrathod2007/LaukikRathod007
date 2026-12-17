import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import fuelGritImg from '../assets/images/fuel-grit-kaiser.webp';
import guitarCraftImg from '../assets/images/off-clock-guitar.webp';
import konkanCoastImg from '../assets/images/off-clock-konkan.webp';
import {
  FIELD_NOTES,
  NIHONGO_NOTES,
  PERSONAL_SPACE_CARDS,
  PROFILE,
  type FieldNote,
} from '../data/portfolio';
import { formatIndiaTime, getPuneActivityStatus } from '../utils/offTheClock';
import { ANIME_PICKS, MINDSET, SPORT_PICKS } from '../data/interests';

type BentoStoryId = 'guitar-craft' | 'konkan-routes';
// NOTE: 'fuel-grit' temporarily removed from rotation — see ARCHIVED_FUEL_GRIT_STORY below.

interface BentoStory {
  id: BentoStoryId;
  title: string;
  subtitle: string;
  eyebrow: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryAlt?: string;
  /** Tall artwork: shown uncropped in the story popup. */
  portrait?: boolean;
  body: string;
  highlights: readonly { label: string; value: string }[];
  cropMargin?: boolean;
}

const BENTO_STORIES: readonly BentoStory[] = [
  {
    id: 'guitar-craft',
    title: 'Guitar & Craft',
    subtitle: 'Acoustic strings, sketches & 日本語',
    eyebrow: '01 · Music & Mind Reset',
    image: guitarCraftImg,
    imageAlt: 'Overhead monochrome studio photograph of an acoustic guitar, picks, and Japanese calligraphy notebook',
    body: PERSONAL_SPACE_CARDS[0]?.detail ??
      'When tests are green and the terminal closes, I pick up my guitar and sing to reset my ear and rhythm.',
    highlights: NIHONGO_NOTES.map((item) => ({
      label: `${item.jp} · ${item.romaji}`,
      value: item.meaning,
    })),
    cropMargin: true,
  },
  {
    id: 'konkan-routes',
    title: 'Konkan & Sahyadri',
    subtitle: 'Lonavala · Goa · Next stop: Tokyo',
    eyebrow: '02 · Travel & Coastlines',
    image: konkanCoastImg,
    imageAlt: 'Misty Sahyadri mountain cliffs along the Konkan coastline at blue hour',
    body: PERSONAL_SPACE_CARDS[3]?.detail ??
      'Goa, the Konkan coast, and Lonavala are favorites around Pune — Tokyo is next.',
    highlights: [
      { label: 'Home Base', value: 'Pune · Sahyadri ridges & Lonavala monsoon routes' },
      { label: 'Coastline', value: 'Konkan highways & Goa off-season drives' },
      { label: 'Next Target', value: 'Tokyo — history, design discipline & Japanese craft' },
    ],
  },
];

// ARCHIVED — not shown in the grid or lightbox rotation right now.
// To restore: add 'fuel-grit' back into BentoStoryId, splice this object back
// into BENTO_STORIES, and re-add the "Fuel & Grit" <button> card in the JSX
// grid below (it previously sat beside the Pune clock card in the bottom split row).
const ARCHIVED_FUEL_GRIT_STORY: Omit<BentoStory, 'id'> & { id: 'fuel-grit' } = {
  id: 'fuel-grit',
  title: 'Fuel & Grit',
  subtitle: 'Real Madrid · F1/MotoGP · Black Clover',
  eyebrow: '03 · Sports & Mindset',
  image: fuelGritImg,
  imageAlt: 'Monochrome Blue Lock art of Michael Kaiser in a Bastard München kit, fist raised against a stormy sky',
  portrait: true,
  body: `${PERSONAL_SPACE_CARDS[1]?.detail ?? ''} ${PERSONAL_SPACE_CARDS[2]?.detail ?? ''}`.trim(),
  highlights: [
    { label: 'Football', value: 'Cristiano Ronaldo & Real Madrid mentality' },
    { label: 'Motorsport', value: 'Max Verstappen (Red Bull F1) & Marc Márquez (MotoGP)' },
    { label: 'Mindset', value: 'Black Clover (Day-Zero grit) & Blue Lock (match-by-match craft)' },
  ],
};
void ARCHIVED_FUEL_GRIT_STORY;

const panelRow = 'grid gap-3 p-5 sm:grid-cols-[150px_1fr] sm:gap-6';

function RowLabel({ index, label, caption }: { index: string; label: string; caption?: string }) {
  return (
    <div>
      <div className="flex items-baseline gap-2.5">
        <span className="font-mono text-[10px] tabular-nums text-[#8E8E93]">{index}</span>
        <span className="font-display text-sm font-semibold tracking-[-0.01em] text-[#0E0E0F] dark:text-[#EDEDEA]">
          {label}
        </span>
      </div>
      {caption && (
        <p className="mt-1 pl-[26px] text-[11px] leading-snug text-[#737378] dark:text-[#71717A]">{caption}</p>
      )}
    </div>
  );
}

export function OffTheClockBento() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [activeStoryId, setActiveStoryId] = useState<BentoStoryId | null>(null);
  const [activeNote, setActiveNote] = useState<FieldNote | null>(null);
  const [activeAnimeId, setActiveAnimeId] = useState<string>(ANIME_PICKS[0].id);
  const activeAnime = ANIME_PICKS.find((item) => item.id === activeAnimeId) ?? ANIME_PICKS[0];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 15_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!activeStoryId && !activeNote) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveStoryId(null);
        setActiveNote(null);
      } else if (activeStoryId && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
        const index = BENTO_STORIES.findIndex((item) => item.id === activeStoryId);
        if (index === -1) return;
        const delta = event.key === 'ArrowRight' ? 1 : -1;
        const nextIndex = (index + delta + BENTO_STORIES.length) % BENTO_STORIES.length;
        setActiveStoryId(BENTO_STORIES[nextIndex].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeStoryId, activeNote]);

  const indiaTime = formatIndiaTime(now);
  const puneStatus = getPuneActivityStatus(now);
  // Share of the Pune (IST, UTC+5:30) day that has passed, for the clock's progress line.
  const istMinutes = (now.getUTCHours() * 60 + now.getUTCMinutes() + 330) % 1440;
  const dayProgress = Math.round((istMinutes / 1440) * 100);
  const activeStory = BENTO_STORIES.find((item) => item.id === activeStoryId) ?? null;

  const stepStory = (direction: 'prev' | 'next') => {
    if (!activeStoryId) return;
    const index = BENTO_STORIES.findIndex((item) => item.id === activeStoryId);
    if (index === -1) return;
    const delta = direction === 'next' ? 1 : -1;
    setActiveStoryId(BENTO_STORIES[(index + delta + BENTO_STORIES.length) % BENTO_STORIES.length].id);
  };

  return (
    <div id="about" className="space-y-12 pt-2">
      {/* Off the Clock: one framed panel (mindset, anime, fuel, craft & travel) */}
      <div className="space-y-4" data-testid="anime-mindset">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-2.5">
            <h3 className="font-display text-lg md:text-xl font-medium tracking-[-0.02em] text-[#434347] dark:text-[#A1A1A6]">
              off the clock
            </h3>
            <span className="text-xs font-mono text-[#737378] dark:text-[#71717A]">
              · <span className="font-jp">{PROFILE.katakana}</span>
            </span>
          </div>
          <a
            href="#contact"
            data-testid="bento-card-clock"
            title={puneStatus.cityLine}
            className="group inline-flex items-center gap-2 font-mono text-[11px] text-[#525256] dark:text-[#8E8E93] hover:text-[#0E0E0F] dark:hover:text-[#EDEDEA] transition-colors"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#E82C20] dark:bg-[#FF3B2F] animate-pulse" />
            <span>Pune</span>
            <span data-testid="pune-live-time" className="tabular-nums text-[#0E0E0F] dark:text-[#EDEDEA]">
              {indiaTime}
            </span>
            <span aria-hidden="true" className="hidden sm:block h-px w-10 bg-[#0E0E0F]/12 dark:bg-[#EDEDEA]/12">
              <span className="block h-px bg-[#0E0E0F]/50 dark:bg-[#EDEDEA]/50" style={{ width: `${dayProgress}%` }} />
            </span>
            <span className="hidden sm:inline">IST</span>
          </a>
        </div>

        <div className="rounded-2xl border border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12 bg-[#F5F5F2] dark:bg-[#0A0A0B] divide-y divide-[#0E0E0F]/10 dark:divide-[#EDEDEA]/10 overflow-hidden">
          {/* 01 · Mindset */}
          <div className={panelRow}>
            <RowLabel index="01" label="Mindset" />
            <div className="flex items-start gap-4">
              <img
                src={fuelGritImg}
                alt="Monochrome art of Michael Kaiser from Blue Lock, fist raised"
                loading="lazy"
                className="h-[72px] w-[54px] shrink-0 rounded-md object-cover object-[50%_70%] bg-[#18181B]"
              />
              <div className="min-w-0">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#2F6BFF] dark:text-[#5B8CFF]">
                  {MINDSET.label}
                </span>
                <p className="mt-1.5 max-w-2xl font-display text-[15px] md:text-base font-semibold leading-snug tracking-[-0.015em] text-[#0E0E0F] dark:text-[#EDEDEA]">
                  “{MINDSET.quote}”
                </p>
                <span className="mt-2 block font-mono text-[10px] text-[#8E8E93]">{MINDSET.source}</span>
              </div>
            </div>
          </div>

          {/* 02 · Anime: hover / tap a poster to read what it means to me */}
          <div className={panelRow}>
            <RowLabel index="02" label="Anime" caption={`${ANIME_PICKS.length} titles that stay with me`} />
            <div>
              <div className="grid grid-cols-3 sm:grid-cols-9 gap-x-2.5 gap-y-3">
                {ANIME_PICKS.map((item) => {
                  const isActive = item.id === activeAnime.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveAnimeId(item.id)}
                      onFocus={() => setActiveAnimeId(item.id)}
                      onClick={() => setActiveAnimeId(item.id)}
                      aria-pressed={isActive}
                      className="group flex min-w-0 flex-col text-left cursor-pointer focus-visible:outline-none"
                    >
                      <span
                        className={`relative block aspect-[2/3] overflow-hidden rounded-md border bg-[#18181B] transition-colors ${
                          isActive
                            ? 'border-[#0E0E0F]/60 dark:border-[#EDEDEA]/60'
                            : 'border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10'
                        }`}
                      >
                        <img
                          src={item.poster}
                          alt={`${item.title} cover art`}
                          loading="lazy"
                          className={`h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.04] ${
                            isActive ? 'opacity-100' : 'opacity-75 group-hover:opacity-100'
                          }`}
                        />
                        {item.mustWatch && (
                          <span className="absolute left-1 top-1 rounded-[4px] bg-[#E82C20] px-1 py-px font-mono text-[8.5px] uppercase tracking-[0.06em] text-white">
                            Must watch
                          </span>
                        )}
                      </span>
                      <span
                        className={`mt-1.5 truncate text-[11px] font-medium transition-colors ${
                          isActive ? 'text-[#0E0E0F] dark:text-[#EDEDEA]' : 'text-[#737378] dark:text-[#8E8E93]'
                        }`}
                      >
                        {item.title}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 min-h-[40px] border-l-2 border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 pl-3 text-xs md:text-[13px] leading-relaxed text-[#525256] dark:text-[#A1A1A6]" aria-live="polite">
                <span className="font-semibold text-[#0E0E0F] dark:text-[#EDEDEA]">{activeAnime.title}</span>
                <span className="text-[#8E8E93]"> · </span>
                {activeAnime.meaning}
              </p>
            </div>
          </div>

          {/* 03 · Sport */}
          <div className={panelRow}>
            <RowLabel index="03" label="Sport" />
            <div className="grid gap-2 sm:grid-cols-3">
              {SPORT_PICKS.map((pick) => (
                <div
                  key={pick.id}
                  className="flex items-center gap-3 rounded-lg border border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 p-2 pr-3"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#0E0E0F]/[0.04] dark:bg-[#EDEDEA]/[0.05]">
                    {pick.logo ? (
                      <img src={pick.logo} alt={`${pick.name} logo`} loading="lazy" className="h-8 w-8 object-contain" />
                    ) : (
                      <span className="font-display text-[13px] font-extrabold tracking-[-0.04em] text-[#0E0E0F] dark:text-[#EDEDEA]">
                        {pick.mark}
                      </span>
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold tracking-[-0.01em] text-[#0E0E0F] dark:text-[#EDEDEA]">
                      {pick.name}
                    </span>
                    <span className="block truncate text-xs text-[#737378] dark:text-[#8E8E93]">
                      {pick.role} <span className="text-[#A1A1A6] dark:text-[#636366]">·</span> {pick.motto}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 04 · Craft & travel (open the story popup) */}
          <div className={panelRow}>
            <RowLabel index="04" label="Craft & travel" />
            <div className="grid gap-2 sm:grid-cols-2">
              {BENTO_STORIES.map((story) => (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setActiveStoryId(story.id)}
                  data-testid={story.id === 'guitar-craft' ? 'bento-card-guitar' : 'bento-card-travel'}
                  className="group flex items-center gap-3 rounded-lg border border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 p-2 pr-3 text-left hover:border-[#0E0E0F]/25 dark:hover:border-[#EDEDEA]/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E82C20]"
                >
                  <img
                    src={story.image}
                    alt={story.imageAlt}
                    loading="lazy"
                    className="h-11 w-11 shrink-0 rounded-md object-cover bg-[#18181B]"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold tracking-[-0.01em] text-[#0E0E0F] dark:text-[#EDEDEA]">
                      {story.title}
                    </span>
                    <span className="block truncate text-xs text-[#737378] dark:text-[#8E8E93]">{story.subtitle}</span>
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-[#8E8E93] group-hover:text-[#0E0E0F] dark:group-hover:text-[#EDEDEA] transition-colors"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Field Notes & Writing Strip — Inspired by ashutoshx7.me/#blogs + portfolio3-2d17 mind */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-2.5">
            <h3 className="font-display text-lg md:text-xl font-medium tracking-[-0.02em] text-[#434347] dark:text-[#A1A1A6]">
              notes &amp; writing
            </h3>
            <span className="text-xs font-mono text-[#737378] dark:text-[#71717A]">
              · <span className="font-jp">ノート</span>
            </span>
          </div>
          <a
            href={PROFILE.links.medium}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-mono text-[#525256] dark:text-[#8E8E93] hover:text-[#E82C20] dark:hover:text-[#FF3B2F] transition-colors"
          >
            <span>All articles on Medium</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="rounded-2xl border border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12 bg-[#F5F5F2] dark:bg-[#0A0A0B] divide-y divide-[#0E0E0F]/10 dark:divide-[#EDEDEA]/10 overflow-hidden">
          {FIELD_NOTES.map((note, idx) => (
            <button
              key={note.id}
              type="button"
              onClick={() => setActiveNote(note)}
              data-testid={`field-note-row-${note.id}`}
              className="group grid w-full grid-cols-[28px_1fr_auto] items-start gap-x-3 px-5 py-5 text-left hover:bg-[#0E0E0F]/[0.025] dark:hover:bg-[#EDEDEA]/[0.025] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E82C20]"
            >
              <span className="pt-[5px] font-mono text-[10px] tabular-nums text-[#8E8E93]">
                {String(idx + 1).padStart(2, '0')}
              </span>

              <span className="min-w-0">
                <span className="block font-display text-sm md:text-base font-semibold tracking-[-0.015em] text-[#0E0E0F] dark:text-[#EDEDEA] group-hover:underline decoration-[#0E0E0F]/25 dark:decoration-[#EDEDEA]/25 underline-offset-4">
                  {note.title}
                </span>
                <span className="mt-1 block max-w-2xl text-xs md:text-[13px] leading-relaxed text-[#525256] dark:text-[#8E8E93] line-clamp-2">
                  {note.summary}
                </span>
                <span className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[11px] tabular-nums text-[#737378] dark:text-[#8E8E93]">{note.date}</span>
                  <span aria-hidden="true" className="mx-1 h-3 w-px bg-[#0E0E0F]/12 dark:bg-[#EDEDEA]/12" />
                  {note.topic.split(' · ').map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12 px-2 py-0.5 text-[11px] text-[#434347] dark:text-[#C7C7CC]"
                    >
                      {tag}
                    </span>
                  ))}
                  <span aria-hidden="true" className="mx-1 h-3 w-px bg-[#0E0E0F]/12 dark:bg-[#EDEDEA]/12" />
                  <span className="font-mono text-[11px] text-[#737378] dark:text-[#8E8E93]">{note.readTime}</span>
                </span>
              </span>

              <ArrowUpRight
                className="mt-1 h-4 w-4 text-[#8E8E93] group-hover:text-[#0E0E0F] dark:group-hover:text-[#EDEDEA] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Off the Clock Lightbox / Story Modal */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveStoryId(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeStory.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              data-testid="off-clock-story-modal"
              className="w-full max-w-2xl rounded-2xl border border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#F5F5F2] dark:bg-[#141416] text-[#0E0E0F] dark:text-[#EDEDEA] shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10">
                <span className="text-xs font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F]">
                  {activeStory.eyebrow}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepStory('prev')}
                    aria-label="Previous story"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12 hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepStory('next')}
                    aria-label="Next story"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12 hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStoryId(null)}
                    aria-label="Close modal"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12 hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5 max-h-[82vh] overflow-y-auto">
                {activeStory.secondaryImage ? (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#18181B]">
                      <img
                        src={activeStory.image}
                        alt={activeStory.imageAlt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#18181B]">
                      <img
                        src={activeStory.secondaryImage}
                        alt={activeStory.secondaryAlt ?? activeStory.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                ) : activeStory.portrait ? (
                  <div className="flex justify-center overflow-hidden rounded-xl bg-[#18181B]">
                    <img
                      src={activeStory.image}
                      alt={activeStory.imageAlt}
                      className="block h-[min(62vh,640px)] w-auto max-w-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/9] overflow-hidden rounded-xl bg-[#18181B]">
                    <img
                      src={activeStory.image}
                      alt={activeStory.imageAlt}
                      className={`h-full w-full object-cover ${activeStory.cropMargin ? 'scale-[1.12]' : ''}`}
                    />
                  </div>
                )}

                <div>
                  <h4 className="font-display text-2xl font-bold tracking-[-0.02em]">
                    {activeStory.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#434347] dark:text-[#B4B4B9]">
                    {activeStory.body}
                  </p>
                </div>

                <div className="border-t border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 divide-y divide-[#0E0E0F]/10 dark:divide-[#EDEDEA]/10">
                  {activeStory.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="py-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs"
                    >
                      <span className="font-mono font-semibold text-[#0E0E0F] dark:text-[#EDEDEA]">
                        {item.label}
                      </span>
                      <span className="text-[#525256] dark:text-[#A1A1A6] sm:text-right">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Field Note Reader Modal */}
      <AnimatePresence>
        {activeNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveNote(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeNote.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              data-testid="field-note-modal"
              className="w-full max-w-xl rounded-2xl border border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#F5F5F2] dark:bg-[#141416] text-[#0E0E0F] dark:text-[#EDEDEA] shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10">
                <span className="text-xs font-mono text-[#E82C20] dark:text-[#FF3B2F]">
                  {activeNote.date} · {activeNote.topic} · {activeNote.readTime}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveNote(null)}
                  aria-label="Close note"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12 hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
                <h4 className="font-display text-2xl font-bold tracking-[-0.025em] leading-snug">
                  {activeNote.title}
                </h4>
                <p className="text-sm font-medium text-[#434347] dark:text-[#B4B4B9]">
                  {activeNote.summary}
                </p>

                <div className="space-y-3 pt-2 border-t border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 text-sm leading-relaxed text-[#2C2C30] dark:text-[#D1D1D6]">
                  {activeNote.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="rounded-xl border border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 bg-[#EDEDEA]/70 dark:bg-[#0E0E0F] p-4">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#E82C20] dark:text-[#FF3B2F]">
                    Takeaway
                  </div>
                  <p className="mt-1 text-xs md:text-sm font-medium text-[#0E0E0F] dark:text-[#EDEDEA]">
                    {activeNote.takeaway}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F] hover:underline"
                  >
                    <span>Read more notes on LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveNote(null)}
                    className="text-xs font-mono text-[#525256] dark:text-[#A1A1A6] hover:text-[#0E0E0F] dark:hover:text-[#EDEDEA]"
                  >
                    ESC to close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
