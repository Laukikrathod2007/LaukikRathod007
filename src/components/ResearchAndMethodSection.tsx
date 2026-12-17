import { ArrowRight, ArrowUpRight, Calendar } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { CURRENT_RESEARCH } from '../data/portfolio';
import { splitResearchFocusTags, toggleDisclosureId } from '../utils/mobileLayout';
import { MobileRailFrame } from './MobileRailFrame';
import { ScrollReveal } from './ScrollReveal';

export function ResearchAndMethodSection() {
  const [mobileOpenMap, setMobileOpenMap] = useState<Record<string, boolean>>({});

  return (
    <section
      id="research"
      className="relative border-b border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#EDEDEA] dark:bg-[#0E0E0F]"
    >
      <MobileRailFrame className="py-9 md:py-16">
        <ScrollReveal className="space-y-5 md:space-y-7">
          <div className="md:hidden">
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0E0E0F] dark:text-[#EDEDEA]">
              Research
            </h2>
          </div>

          <div className="hidden md:flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F] mb-2">
                04. Research Glimpse
              </p>
              <h2
                className="font-display text-[34px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0E0E0F] dark:text-[#EDEDEA]"
                style={{ textWrap: 'balance' }}
              >
                Active{' '}
                <span className="text-[#6B6B72] dark:text-[#8E8E93] font-semibold">
                  Investigations
                </span>
              </h2>
              <p className="mt-2 text-sm md:text-base text-[#525256] dark:text-[#A1A1A6]">
                Two open questions I am working on next to shipped systems.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12 px-3 py-1 font-mono text-[11px] text-[#525256] dark:text-[#A1A1A6]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#E82C20] dark:bg-[#FF3B2F] animate-pulse" />
              {String(CURRENT_RESEARCH.length).padStart(2, '0')} active tracks
            </span>
          </div>

          {/* MOBILE ONLY (< md): Editorial Hairline Rows matching reference */}
          <div className="md:hidden" data-testid="mobile-research-list">
            <div className="-mx-4 border-t border-b border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 divide-y divide-dashed divide-[#0E0E0F]/15 dark:divide-[#EDEDEA]/15">
              {CURRENT_RESEARCH.map((item, idx) => {
                const isOpen = Boolean(mobileOpenMap[item.id]);
                const tags = [
                  ...splitResearchFocusTags(item.focus),
                  idx === 1 ? 'Error Taxonomy' : 'n8n Auditing',
                ].slice(0, 3);

                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      data-testid={`mobile-research-row-${item.id}`}
                      aria-expanded={isOpen}
                      onClick={() =>
                        setMobileOpenMap((prev) => toggleDisclosureId(prev, item.id))
                      }
                      className="w-full min-h-[72px] px-4 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#0E0E0F]/[0.025] dark:hover:bg-[#EDEDEA]/[0.03] transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-[15px] font-bold leading-snug text-[#0E0E0F] dark:text-[#EDEDEA]">
                          {item.title}
                        </h3>
                        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[11px] font-mono text-[#525256] dark:text-[#A1A1A6]">
                          <span className="inline-flex items-center gap-1 whitespace-nowrap">
                            <Calendar className="h-3 w-3" aria-hidden="true" />
                            <span>Active 2026</span>
                          </span>
                          <span aria-hidden="true" className="text-[#0E0E0F]/25 dark:text-[#EDEDEA]/25">
                            |
                          </span>
                          <div className="flex flex-wrap items-center gap-1.5">
                            {tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded border border-[#0E0E0F]/12 dark:border-[#EDEDEA]/14 bg-[#F5F5F2] dark:bg-[#151518] px-1.5 py-0.5 text-[10px] text-[#434347] dark:text-[#B4B4B9] whitespace-nowrap"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <ArrowRight
                        className={`h-4 w-4 shrink-0 text-[#525256] dark:text-[#A1A1A6] transition-transform duration-200 ${
                          isOpen ? 'rotate-90 text-[#E82C20] dark:text-[#FF3B2F]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          data-testid={`mobile-research-detail-${item.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 pt-1 space-y-2.5 border-t border-dashed border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 bg-[#E6E6E1]/60 dark:bg-[#131316]/75">
                            <p className="text-xs leading-relaxed text-[#2C2C30] dark:text-[#D1D1D6]">
                              {item.summary}
                            </p>
                            <p className="text-[11px] font-mono text-[#525256] dark:text-[#A1A1A6]">
                              <span className="text-[#E82C20] dark:text-[#FF3B2F] font-semibold">
                                Note:{' '}
                              </span>
                              {item.artifact}
                            </p>
                            {idx === 1 && (
                              <a
                                href="https://github.com/Laukikrathod2007/NavCore"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex min-h-[36px] items-center gap-1 text-xs font-mono font-semibold text-[#0E0E0F] dark:text-[#EDEDEA] hover:text-[#E82C20] dark:hover:text-[#FF3B2F]"
                              >
                                <span>Open NavCore Repository</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="pt-5 flex justify-center">
              <a
                href="https://github.com/Laukikrathod2007/NavCore"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#0E0E0F]/16 dark:border-[#EDEDEA]/16 bg-[#F5F5F2] dark:bg-[#151518] px-5 py-2.5 text-xs font-mono font-medium text-[#0E0E0F] dark:text-[#EDEDEA] hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors"
              >
                <span>View NavCore Track</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* DESKTOP ONLY (>= md): one framed panel, two tracks split by a hairline */}
          <div className="hidden md:grid md:grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#0E0E0F]/12 dark:border-[#EDEDEA]/10 bg-[#0E0E0F]/10 dark:bg-[#EDEDEA]/10">
            {CURRENT_RESEARCH.map((item, idx) => {
              const tags = splitResearchFocusTags(item.focus);
              const link = idx === 1 ? 'https://github.com/Laukikrathod2007/NavCore' : null;
              return (
                <article
                  key={item.id}
                  className="group relative flex flex-col gap-4 bg-[#F5F5F2] dark:bg-[#0A0A0B] p-6 transition-colors hover:bg-[#F8F8F5] dark:hover:bg-[#0E0E10]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-semibold tabular-nums text-[#E82C20] dark:text-[#FF3B2F]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {link ? (
                      <a
                        href={link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Open NavCore repository on GitHub"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#525256] dark:text-[#A1A1A6] hover:text-[#E82C20] dark:hover:text-[#FF3B2F] transition-colors"
                      >
                        <span>NavCore</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#737378] dark:text-[#8E8E93]">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#E8A33D]" />
                        In progress
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-[#0E0E0F] dark:text-[#EDEDEA]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#434347] dark:text-[#B4B4B9]">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 px-2 py-0.5 font-mono text-[10px] text-[#525256] dark:text-[#A1A1A6]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="flex items-start gap-2 border-t border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 pt-3 font-mono text-[11px] leading-relaxed text-[#525256] dark:text-[#A1A1A6]">
                    <ArrowRight className="mt-[3px] h-3 w-3 shrink-0 text-[#E82C20] dark:text-[#FF3B2F]" aria-hidden="true" />
                    <span>{item.artifact}</span>
                  </p>
                </article>
              );
            })}
          </div>
        </ScrollReveal>
      </MobileRailFrame>
    </section>
  );
}
