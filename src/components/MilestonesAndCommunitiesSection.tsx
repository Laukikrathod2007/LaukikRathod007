import { ArrowUpRight, Award, ChevronDown, ChevronUp } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type MouseEvent, useState } from 'react';
import {
  ACHIEVEMENTS,
  GLOBAL_COMMUNITIES,
  TOP_HIGHLIGHTS,
  VERIFIED_CREDENTIALS,
  type AchievementItem,
} from '../data/portfolio';
import { OrganizationLogo } from './BrandLogos';
import { MobileRailFrame } from './MobileRailFrame';
import { ScrollReveal } from './ScrollReveal';

type HonorFilter = 'All' | AchievementItem['category'];

function handleSheenMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}%`);
  e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}%`);
}

const HIGHLIGHT_SPECIMEN_META: Record<
  string,
  { tag: string; headline: string; subline: string; darkPlate: boolean }
> = {
  'hl-iitropar': {
    tag: 'VLED Lab · IIT Ropar',
    headline: '500+ Certificates · 95% Saved',
    subline: 'CertifyPro deployed end-to-end on Render',
    darkPlate: false,
  },
  'hl-infosys': {
    tag: 'Infosys Springboard',
    headline: 'PyTorch U-Net Segmentation',
    subline: 'Coronary artery isolation & stenosis masks',
    darkPlate: true,
  },
  'hl-sih': {
    tag: 'Smart India Hackathon',
    headline: 'Oil India · PS 26121',
    subline: 'Institute round cleared · DrillWise lead',
    darkPlate: false,
  },
  'hl-data-axle': {
    tag: '1st Place · National',
    headline: 'Data Axle AI/ML Winner',
    subline: '1st among national engineering teams',
    darkPlate: true,
  },
  'hl-icpc': {
    tag: 'ICPC Asia West',
    headline: 'India Prelims Rank 175',
    subline: 'Onsite Regional Qualifier · Midnight Ciphers',
    darkPlate: false,
  },
  'hl-nvidia': {
    tag: 'NVIDIA 6G',
    headline: 'NVIDIA 6G Program',
    subline: 'AI-native wireless & GPU workflows',
    darkPlate: true,
  },
};

export function MilestonesAndCommunitiesSection() {
  const [showAllHonors, setShowAllHonors] = useState(false);
  const [honorFilter, setHonorFilter] = useState<HonorFilter>('All');

  const filteredAchievements =
    honorFilter === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === honorFilter);

  return (
    <>
      {/* 06. Milestones & Recognition */}
      <section
        id="milestones"
        className="relative border-b border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#EDEDEA] dark:bg-[#0E0E0F]"
      >
        <MobileRailFrame className="py-9 md:py-28 space-y-6 md:space-y-14">
          <ScrollReveal className="space-y-6 md:space-y-14">
          <div className="md:hidden">
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0E0E0F] dark:text-[#EDEDEA]">
              Highlights
            </h2>
          </div>

          <div className="hidden md:flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F] mb-2">
                06. Milestones &amp; Recognition
              </p>
              <h2
                className="font-display text-[40px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0E0E0F] dark:text-[#EDEDEA]"
                style={{ textWrap: 'balance' }}
              >
                Milestones &amp;{' '}
                <span className="text-[#6B6B72] dark:text-[#8E8E93] font-semibold">
                  Recognition
                </span>
              </h2>
              <p className="mt-2 text-sm md:text-base text-[#525256] dark:text-[#A1A1A6]">
                National hackathon wins, ICPC qualifier rank, and verified engineering selections.
              </p>
            </div>
            <span className="text-xs font-mono text-[#525256] dark:text-[#A1A1A6] tabular-nums">
              {ACHIEVEMENTS.length} verified honors
            </span>
          </div>

          {/* MOBILE ONLY (< md): 2-Part Framed Visual Highlights Snap Carousel */}
          <div
            className="flex md:hidden overflow-x-auto snap-x snap-mandatory -mx-4 px-4 pb-2 gap-3.5"
            data-testid="mobile-milestones-carousel"
          >
            {TOP_HIGHLIGHTS.map((item, idx) => {
              const spec = HIGHLIGHT_SPECIMEN_META[item.id] ?? {
                tag: item.organization,
                headline: item.title,
                subline: item.period,
                darkPlate: idx % 2 === 1,
              };

              return (
                <article
                  key={item.id}
                  className="w-[78%] shrink-0 snap-start rounded-xl border border-[#0E0E0F]/16 dark:border-[#EDEDEA]/16 bg-[#F5F5F2] dark:bg-[#151518] overflow-hidden flex flex-col"
                >
                  {/* Top Visual Proof Specimen Plate */}
                  <div
                    className={`relative h-32 p-3.5 flex flex-col justify-between overflow-hidden ${
                      spec.darkPlate
                        ? 'bg-[#111114] text-[#EDEDEA]'
                        : 'bg-[#F8F8F5] text-[#0E0E0F]'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-[0.06]"
                      style={{
                        backgroundImage: spec.darkPlate
                          ? 'radial-gradient(#EDEDEA 1px, transparent 1px)'
                          : 'radial-gradient(#0E0E0F 1px, transparent 1px)',
                        backgroundSize: '12px 12px',
                      }}
                    />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-7 px-2 items-center justify-center rounded border text-xs ${
                          spec.darkPlate
                            ? 'border-[#EDEDEA]/18 bg-[#1B1B20] text-[#EDEDEA]'
                            : 'border-[#0E0E0F]/12 bg-[#EDEDEA] text-[#0E0E0F]'
                        }`}
                      >
                        <OrganizationLogo org={item.organization} />
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-[#E82C20] dark:text-[#FF3B2F] tabular-nums">
                        0{idx + 1} · {item.period}
                      </span>
                    </div>

                    <div className="relative z-10 space-y-0.5">
                      <p className="font-display text-sm font-bold leading-tight tracking-tight">
                        {spec.headline}
                      </p>
                      <p
                        className={`text-[11px] leading-snug line-clamp-1 ${
                          spec.darkPlate ? 'text-[#A1A1A6]' : 'text-[#525256]'
                        }`}
                      >
                        {spec.subline}
                      </p>
                    </div>
                  </div>

                  {/* Dashed Divider + Caption Area */}
                  <div className="border-t border-dashed border-[#0E0E0F]/16 dark:border-[#EDEDEA]/16 p-3.5 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <span className="inline-block rounded border border-[#0E0E0F]/14 dark:border-[#EDEDEA]/16 bg-[#E5E5E0] dark:bg-[#1C1C21] px-2 py-0.5 text-[10px] font-mono text-[#434347] dark:text-[#B4B4B9]">
                        {spec.tag}
                      </span>
                      <h3 className="mt-2 font-display text-[15px] font-bold leading-snug text-[#0E0E0F] dark:text-[#EDEDEA]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#434347] dark:text-[#B4B4B9] line-clamp-2">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* DESKTOP ONLY (>= md): Highlights Grid (2 standalone honors — ICPC, Data Axle) */}
          <div className="hidden md:grid md:grid-cols-2 gap-6">
            {TOP_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.id}
                onMouseMove={handleSheenMove}
                className="group relative rounded-xl border border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12 bg-[#F5F5F2] dark:bg-[#151518] p-6 flex flex-col justify-between overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E82C20]/50 dark:hover:border-[#FF3B2F]/50"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{
                    background:
                      'radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(232, 44, 32, 0.075), transparent 65%)',
                  }}
                />
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="inline-flex h-9 min-w-9 px-2 items-center justify-center rounded-md border border-[#0E0E0F]/10 dark:border-[#EDEDEA]/12 bg-[#EDEDEA] dark:bg-[#0E0E0F] text-[#0E0E0F] dark:text-[#EDEDEA]">
                      <OrganizationLogo org={item.organization} />
                    </span>
                    <span className="font-mono text-xs text-[#E82C20] dark:text-[#FF3B2F] font-semibold tabular-nums">
                      0{idx + 1} · {item.period}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold tracking-tight text-[#0E0E0F] dark:text-[#EDEDEA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#434347] dark:text-[#B4B4B9]">
                    {item.detail}
                  </p>
                </div>

                <div className="relative z-10 mt-4 pt-3 border-t border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 text-[11px] font-mono text-[#525256] dark:text-[#A1A1A6]">
                  {item.organization}
                </div>
              </div>
            ))}
          </div>

          {/* Centered Mobile View All Honors Trigger + Desktop Ledger Bar */}
          <div className="md:border-t md:border-b md:border-dashed md:border-[#0E0E0F]/15 dark:md:border-[#EDEDEA]/15 md:py-4 space-y-4">
            {/* Mobile Centered [View All ↗] Button */}
            <div className="md:hidden flex justify-center">
              <button
                type="button"
                data-testid="mobile-milestones-view-all"
                onClick={() => setShowAllHonors((prev) => !prev)}
                aria-expanded={showAllHonors}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#0E0E0F]/16 dark:border-[#EDEDEA]/16 bg-[#F5F5F2] dark:bg-[#151518] px-5 py-2.5 text-xs font-mono font-medium text-[#0E0E0F] dark:text-[#EDEDEA] hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors"
              >
                <span>
                  {showAllHonors ? 'Hide All Honors' : `View All (${ACHIEVEMENTS.length})`}
                </span>
                <ArrowUpRight
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    showAllHonors ? '-rotate-90' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setShowAllHonors((prev) => !prev)}
                aria-expanded={showAllHonors}
                className="hidden md:inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#0E0E0F] dark:text-[#EDEDEA] hover:text-[#E82C20] dark:hover:text-[#FF3B2F] transition-colors"
              >
                <span>
                  {showAllHonors
                    ? `Hide complete ${ACHIEVEMENTS.length}-item hackathon & honor ledger`
                    : `Explore all ${ACHIEVEMENTS.length} hackathon wins, qualifiers & honors`}
                </span>
                {showAllHonors ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              {showAllHonors && (
                <div
                  role="group"
                  aria-label="Filter honors by category"
                  className="flex overflow-x-auto md:inline-flex md:flex-wrap items-center gap-1 p-0.5 rounded-md bg-[#E2E2DE] dark:bg-[#161618] border border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 w-full md:w-auto"
                >
                  {(
                    [
                      'All',
                      'Winner',
                      'Podium & Qualifier',
                      'Open Source & Selection',
                    ] as const
                  ).map((cat) => {
                    const active = honorFilter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setHonorFilter(cat)}
                        className={`relative px-2.5 py-1.5 md:py-1 text-[11px] font-mono rounded transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'text-[#EDEDEA] dark:text-[#0E0E0F] font-semibold'
                            : 'text-[#525256] dark:text-[#A1A1A6] hover:text-[#0E0E0F] dark:hover:text-[#EDEDEA]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="honors-filter-pill"
                            transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                            className="absolute inset-0 rounded bg-[#0E0E0F] dark:bg-[#EDEDEA]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{cat}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <AnimatePresence initial={false}>
              {showAllHonors && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y divide-[#0E0E0F]/10 dark:divide-[#EDEDEA]/10 border-t border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10"
                >
                  {filteredAchievements.map((item, idx) => (
                    <div key={item.title} className="py-3 flex items-baseline justify-between gap-4">
                      <div className="min-w-0">
                        <span className="font-mono text-xs text-[#525256] dark:text-[#A1A1A6] mr-2 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-sm font-bold text-[#0E0E0F] dark:text-[#EDEDEA]">
                          {item.title}
                        </span>
                        <p className="text-xs text-[#525256] dark:text-[#A1A1A6] mt-0.5 pl-6">
                          {item.detail}
                        </p>
                      </div>
                      <span className="text-[11px] font-mono text-[#E82C20] dark:text-[#FF3B2F] shrink-0">
                        {item.category}
                      </span>
                    </div>
                  ))}

                  {/* Mobile Verified Programs & Credentials inside expanded View All drawer */}
                  <div className="md:hidden col-span-full pt-4 mt-2 border-t border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 space-y-2">
                    <p className="text-[11px] font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F]">
                      Selections, Internships &amp; Credentials
                    </p>
                    <div className="divide-y divide-dashed divide-[#0E0E0F]/10 dark:divide-[#EDEDEA]/10">
                      {VERIFIED_CREDENTIALS.map((cred, idx) => (
                        <div key={cred.title} className="py-2.5 flex items-baseline justify-between gap-3">
                          <div className="flex items-baseline gap-2 min-w-0">
                            <span className="text-[11px] font-mono text-[#E82C20] dark:text-[#FF3B2F] tabular-nums shrink-0">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="text-xs font-medium text-[#0E0E0F] dark:text-[#EDEDEA] truncate">
                              {cred.title}
                            </span>
                          </div>
                          <span className="text-[11px] font-mono text-[#525256] dark:text-[#A1A1A6] shrink-0">
                            {cred.issuer}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Verified Programs & Credentials — Desktop Always Visible (on mobile inside View All drawer) */}
          <div id="certifications" className="hidden md:block space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#0E0E0F]/14 dark:border-[#EDEDEA]/14 bg-[#F5F5F2] dark:bg-[#151518] text-[#E82C20] dark:text-[#FF3B2F]">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F]">
                    Verified Programs &amp; Credentials
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#0E0E0F] dark:text-[#EDEDEA]">
                    Selections, Internships &amp; Credentials
                  </h3>
                </div>
              </div>
              <span className="text-xs font-mono text-[#525256] dark:text-[#A1A1A6] tabular-nums">
                {VERIFIED_CREDENTIALS.length} verified entries
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 divide-y divide-[#0E0E0F]/10 dark:divide-[#EDEDEA]/10 border-t border-b border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12">
              {VERIFIED_CREDENTIALS.map((cred, idx) => (
                <div key={cred.title} className="py-3.5 flex items-baseline justify-between gap-3">
                  <div className="flex items-baseline gap-2.5 min-w-0">
                    <span className="text-[11px] font-mono text-[#E82C20] dark:text-[#FF3B2F] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs md:text-sm font-medium text-[#0E0E0F] dark:text-[#EDEDEA] truncate">
                      {cred.title}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-[#525256] dark:text-[#A1A1A6] shrink-0">
                    {cred.issuer}
                  </span>
                </div>
              ))}
            </div>
          </div>
          </ScrollReveal>
        </MobileRailFrame>
      </section>

      {/* 07. Global Communities & Memberships */}
      <section
        id="communities"
        className="relative border-b border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#EDEDEA] dark:bg-[#0E0E0F]"
      >
        <MobileRailFrame className="py-9 md:py-28 space-y-6 md:space-y-10">
          <ScrollReveal className="space-y-6 md:space-y-10">
          <div className="md:hidden">
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0E0E0F] dark:text-[#EDEDEA]">
              Communities
            </h2>
          </div>

          <div className="hidden md:block">
            <p className="text-xs font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F] mb-2">
              07. Memberships &amp; Affiliations
            </p>
            <h2
              className="font-display text-[42px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0E0E0F] dark:text-[#EDEDEA]"
              style={{ textWrap: 'balance' }}
            >
              Global{' '}
              <span className="text-[#6B6B72] dark:text-[#8E8E93] font-semibold">
                Communities
              </span>
            </h2>
          </div>

          {/* One hairline panel: each cell is a link, no nested boxes */}
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#0E0E0F]/10 dark:border-[#EDEDEA]/[0.08] bg-[#0E0E0F]/10 dark:bg-[#EDEDEA]/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {GLOBAL_COMMUNITIES.map((community) => (
              <a
                key={community.id}
                href={community.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${community.organization}: ${community.role} (opens ${community.linkLabel})`}
                className="group flex min-h-[200px] flex-col bg-[#F5F5F2] dark:bg-[#0A0A0B] p-6 transition-colors hover:bg-[#F8F8F5] dark:hover:bg-[#0E0E10] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#E82C20]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-8 w-8 items-center justify-center text-[#0E0E0F] dark:text-[#EDEDEA] opacity-80 grayscale transition group-hover:opacity-100 group-hover:grayscale-0">
                    {community.orgKey === 'IEEE' ? (
                      <span className="font-mono text-[10px] font-bold tracking-tight">IEEE</span>
                    ) : (
                      <OrganizationLogo org={community.orgKey} className="h-5 w-5" />
                    )}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#8E8E93] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0E0E0F] dark:group-hover:text-[#EDEDEA]"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-6">
                  <h3 className="font-display text-base font-semibold tracking-tight text-[#0E0E0F] dark:text-[#EDEDEA]">
                    {community.organization}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[#525256] dark:text-[#A1A1A6]">{community.role}</p>
                  <p className="mt-3 text-[13px] leading-relaxed text-[#737378] dark:text-[#8E8E93]">
                    {community.summary}
                  </p>
                </div>

                <p className="mt-auto flex items-center gap-2 pt-5 font-mono text-[10.5px] text-[#737378] dark:text-[#8E8E93]">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      community.active ? 'bg-[#E82C20] dark:bg-[#FF3B2F]' : 'bg-[#0E0E0F]/25 dark:bg-[#EDEDEA]/25'
                    }`}
                  />
                  {community.status}
                </p>
              </a>
            ))}
          </div>
          </ScrollReveal>
        </MobileRailFrame>
      </section>
    </>
  );
}
