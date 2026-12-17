import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { EXPERIENCES } from '../data/portfolio';
import { ensureVisibleAccordionId, toggleAccordionId } from '../utils/mobileLayout';
import { OrganizationLogo } from './BrandLogos';
import { MobileRailFrame } from './MobileRailFrame';
import { ScrollReveal } from './ScrollReveal';

type JourneyFilter = 'all' | 'internships' | 'leadership'; // 'internships' = paid work, 'leadership' = community roles

const INTERNSHIP_IDS = new Set(['freelance', 'infosys-springboard', 'iit-ropar', 'nvidia-6g']);

export function ProfessionalJourneySection() {
  const [filter, setFilter] = useState<JourneyFilter>('all');
  const [openIds, setOpenIds] = useState<string[]>([EXPERIENCES[0].id]);
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [mobileShowAll, setMobileShowAll] = useState(false);

  const visibleExperiences = EXPERIENCES.filter((exp) => {
    if (filter === 'internships') return INTERNSHIP_IDS.has(exp.id);
    if (filter === 'leadership') return !INTERNSHIP_IDS.has(exp.id);
    return true;
  });

  const handleFilterChange = (nextFilter: JourneyFilter) => {
    setFilter(nextFilter);
    const matching = EXPERIENCES.filter((exp) => {
      if (nextFilter === 'internships') return INTERNSHIP_IDS.has(exp.id);
      if (nextFilter === 'leadership') return !INTERNSHIP_IDS.has(exp.id);
      return true;
    });
    setExpandedIds((prev) =>
      ensureVisibleAccordionId(
        prev,
        matching.map((exp) => exp.id),
      ),
    );
  };

  return (
    <section
      id="experience"
      className="relative border-b border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#EDEDEA] dark:bg-[#0E0E0F]"
    >
      <MobileRailFrame className="py-9 md:py-28 space-y-6 md:space-y-10">
        <ScrollReveal className="space-y-5 md:space-y-10">
        {/* Clean Mobile Heading ("Experiences") vs Desktop Editorial Header + Filter */}
        <div className="md:hidden">
          <h2 className="font-display text-2xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0E0E0F] dark:text-[#EDEDEA]">
            Experiences
          </h2>
        </div>

        <div className="hidden md:flex md:flex-row md:items-end justify-between gap-5">
          <div>
            <p className="text-xs font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F] mb-2">
              01. Experience &amp; Internships
            </p>
            <h2
              className="font-display text-3xl md:text-[42px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0E0E0F] dark:text-[#EDEDEA]"
              style={{ textWrap: 'balance' }}
            >
              Professional <span className="font-jp italic font-semibold">Journey</span>
            </h2>
            <p className="mt-2.5 text-sm md:text-base text-[#525256] dark:text-[#A1A1A6]">
              Internships, programs and open-source roles.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter experience roles"
            className="inline-flex flex-wrap md:flex-nowrap items-center gap-1 p-1.5 rounded-xl bg-[#F5F5F2]/70 dark:bg-[#0A0A0B] border border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 self-start md:self-auto"
          >
            {(
              [
                ['all', 'All', EXPERIENCES.length],
                ['internships', 'Work', EXPERIENCES.filter((e) => INTERNSHIP_IDS.has(e.id)).length],
                ['leadership', 'Community', EXPERIENCES.filter((e) => !INTERNSHIP_IDS.has(e.id)).length],
              ] as const
            ).map(([key, label, count]) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleFilterChange(key)}
                  className={`relative inline-flex h-9 items-center gap-2 px-3.5 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20] ${
                    active
                      ? 'text-[#EDEDEA] dark:text-[#0E0E0F]'
                      : 'text-[#525256] dark:text-[#A1A1A6] hover:bg-[#0E0E0F]/[0.04] dark:hover:bg-[#EDEDEA]/[0.05] hover:text-[#0E0E0F] dark:hover:text-[#EDEDEA]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="journey-filter-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-lg bg-[#0E0E0F] dark:bg-[#EDEDEA]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                  <span
                    className={`relative z-10 font-mono text-[10px] tabular-nums ${
                      active ? 'text-[#EDEDEA]/60 dark:text-[#0E0E0F]/55' : 'text-[#737378] dark:text-[#6B6B72]'
                    }`}
                  >
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Only (< md): Seamless Hairline Experience Accordions (ashutoshx7 style) */}
        <div
          className="md:hidden -mx-4 border-t border-b border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 divide-y divide-dashed divide-[#0E0E0F]/14 dark:divide-[#EDEDEA]/14"
          data-testid="mobile-experience-accordions"
        >
          {(mobileShowAll ? EXPERIENCES : EXPERIENCES.slice(0, 3)).map((exp, idx) => {
            const isExpanded = expandedIds.includes(exp.id);
            return (
              <article
                key={exp.id}
                className={isExpanded ? 'bg-[#F5F5F2]/75 dark:bg-[#141417]/80' : ''}
              >
                <button
                  type="button"
                  data-testid={`mobile-exp-toggle-${exp.id}`}
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedIds((prev) => toggleAccordionId(prev, exp.id))}
                  className="w-full min-h-[64px] text-left px-4 py-4 flex items-start justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="mt-0.5 flex h-10 min-w-10 px-2 shrink-0 items-center justify-center rounded-lg border border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12 bg-[#F5F5F2] dark:bg-[#161618] text-[#0E0E0F] dark:text-[#EDEDEA]">
                      <OrganizationLogo org={exp.organization} />
                    </span>

                    <div className="min-w-0">
                      <h3 className="font-display text-[15px] font-bold text-[#0E0E0F] dark:text-[#EDEDEA] leading-snug">
                        {exp.organization}
                      </h3>
                      <p className="text-xs text-[#434347] dark:text-[#B4B4B9] mt-0.5">
                        {exp.role}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-[#737378] dark:text-[#8E8E93] tabular-nums mt-1.5">
                        <span className={isExpanded ? 'text-[#E82C20] dark:text-[#FF3B2F] font-semibold' : ''}>
                          0{idx + 1} · {exp.period}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isExpanded
                              ? 'rotate-180 text-[#E82C20] dark:text-[#FF3B2F]'
                              : ''
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="text-[11px] font-mono text-[#737378] dark:text-[#8E8E93] mt-0.5">
                        {exp.location}
                        {exp.isCurrent ? ' · Active 2026' : ''}
                      </div>
                    </div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      data-testid={`mobile-exp-body-${exp.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-1 pl-[70px] space-y-3">
                        <p className="text-[13px] leading-relaxed text-[#2C2C30] dark:text-[#D1D1D6]">
                          {exp.summary}
                        </p>

                        <ul className="space-y-2">
                          {exp.richDetails.map((item) => (
                            <li
                              key={`${exp.id}-mobile-${item.lead}`}
                              className="text-xs leading-relaxed text-[#434347] dark:text-[#B4B4B9] flex items-start gap-2"
                            >
                              <span
                                className="text-[#E82C20] dark:text-[#FF3B2F] font-mono font-bold select-none mt-0.5"
                                aria-hidden="true"
                              >
                                –
                              </span>
                              <span>
                                {item.lead}
                                {item.emphasis && (
                                  <strong className="font-semibold text-[#0E0E0F] dark:text-[#EDEDEA]">
                                    {item.emphasis}
                                  </strong>
                                )}
                                {item.tail}
                              </span>
                            </li>
                          ))}
                        </ul>

                        {exp.id === 'iit-ropar' && (
                          <div className="pt-2 flex items-center justify-between gap-2 text-xs font-mono">
                            <a
                              href="#work"
                              className="inline-flex min-h-[36px] items-center gap-1 font-semibold text-[#E82C20] dark:text-[#FF3B2F] hover:underline"
                            >
                              <span>Inspect CertifyPro in Work</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>

        {/* Mobile Centered [View All ↗] Button */}
        <div className="md:hidden flex justify-center pt-1">
          <button
            type="button"
            data-testid="mobile-exp-view-all"
            onClick={() => setMobileShowAll((prev) => !prev)}
            aria-expanded={mobileShowAll}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#0E0E0F]/16 dark:border-[#EDEDEA]/16 bg-[#F5F5F2] dark:bg-[#151518] px-5 py-2.5 text-xs font-mono font-medium text-[#0E0E0F] dark:text-[#EDEDEA] hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors"
          >
            <span>
              {mobileShowAll ? 'Show Less' : `View All (${EXPERIENCES.length})`}
            </span>
            <ArrowUpRight
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                mobileShowAll ? '-rotate-90' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Desktop & Tablet (>= md): minimal hairline list; click a row to open its details */}
        <div
          className="hidden md:block border-y border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 divide-y divide-[#0E0E0F]/10 dark:divide-[#EDEDEA]/10"
          data-testid="experience-detail-panel"
        >
          {visibleExperiences.map((exp) => {
            const isOpen = openIds.includes(exp.id);
            return (
              <div key={exp.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenIds((prev) =>
                      prev.includes(exp.id) ? prev.filter((id) => id !== exp.id) : [...prev, exp.id],
                    )
                  }
                  className="group -mx-3 grid w-[calc(100%+1.5rem)] grid-cols-[32px_1fr_auto_16px] items-center gap-5 rounded-lg px-3 py-5 text-left transition-colors hover:bg-[#0E0E0F]/[0.025] dark:hover:bg-[#EDEDEA]/[0.025] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
                >
                  <span className="flex h-8 w-8 items-center justify-center text-[#0E0E0F] dark:text-[#EDEDEA] opacity-80 grayscale transition group-hover:opacity-100 group-hover:grayscale-0">
                    <OrganizationLogo org={exp.organization} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-display text-base font-semibold tracking-tight text-[#0E0E0F] dark:text-[#EDEDEA]">
                      {exp.role}
                    </span>
                    <span className="mt-0.5 block truncate text-[13px] text-[#737378] dark:text-[#8E8E93]">
                      {exp.organization} · {exp.location}
                    </span>
                  </span>
                  <span className="flex items-center gap-3 font-mono text-[11px] tabular-nums text-[#737378] dark:text-[#8E8E93]">
                    {exp.isCurrent && (
                      <span
                        aria-label="Current role"
                        className="h-1.5 w-1.5 rounded-full bg-[#E82C20] dark:bg-[#FF3B2F]"
                      />
                    )}
                    {exp.period}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#8E8E93] transition-transform duration-200 group-hover:text-[#0E0E0F] dark:group-hover:text-[#EDEDEA] ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <ul className="space-y-2 pb-6 pl-[52px] pr-9">
                        {exp.richDetails.map((item) => (
                          <li
                            key={`${exp.id}-${item.lead}`}
                            className="text-sm leading-relaxed text-[#525256] dark:text-[#A1A1A6]"
                          >
                            {item.lead}
                            {item.emphasis && (
                              <span className="font-medium text-[#0E0E0F] dark:text-[#EDEDEA]">{item.emphasis}</span>
                            )}
                            {item.tail}
                          </li>
                        ))}
                        {exp.tech && exp.tech.length > 0 && (
                          <li className="pt-2 font-mono text-[11px] text-[#8E8E93] dark:text-[#6B6B72]">
                            {exp.tech.join('  ·  ')}
                          </li>
                        )}
                        {exp.id === 'iit-ropar' && (
                          <li>
                            <a
                              href="#work"
                              className="inline-flex items-center gap-1 text-sm text-[#0E0E0F] dark:text-[#EDEDEA] underline decoration-[#0E0E0F]/25 dark:decoration-[#EDEDEA]/25 underline-offset-4 hover:decoration-current"
                            >
                              See CertifyPro
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </li>
                        )}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        </ScrollReveal>
      </MobileRailFrame>
    </section>
  );
}
