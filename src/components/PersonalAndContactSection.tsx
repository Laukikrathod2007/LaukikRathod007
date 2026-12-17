import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import {
  PROFILE,
} from '../data/portfolio';
import {
  CodolioLogo,
  GitHubLogo,
  GmailLogo,
  GoogleDevLogo,
  HuggingFaceLogo,
  LinkedInLogo,
  MediumLogo,
  XLogo,
} from './BrandLogos';
import { MobileRailFrame } from './MobileRailFrame';
import { AcademicCard } from './AcademicCard';
import { OffTheClockBento } from './OffTheClockBento';
import { ScrollReveal } from './ScrollReveal';

// ARCHIVED — the "Interactive Brief Builder" (intent tabs + prefilled subject/body
// templates + Copy Note / Open Prefilled Email) was removed from the Contact section
// in favor of a plain static card. To restore: reinstate CONTACT_INTENTS, the
// intentId/copiedTemplate state, handleCopyTemplate, and swap the right column's
// JSX back to the tablist + AnimatePresence preview + copy/mailto buttons.
const ARCHIVED_CONTACT_INTENTS = [
  {
    id: 'internship',
    label: 'Roles & Internships',
    subject: 'AI/ML Engineering Opportunity — Laukik Rathod',
    body: 'Hi Laukik,\n\nWe enjoyed reviewing your background and would love to connect regarding an AI/ML internship or applied engineering role on our team. Let us know when you are free for a quick chat.',
    responseTime: 'Typically responds same day · Pune / Remote',
  },
  {
    id: 'collab',
    label: 'Collaborations',
    subject: 'Collaborating Together — Laukik Rathod',
    body: 'Hi Laukik,\n\nReaching out to explore collaborating on an engineering build, research idea, or upcoming technical initiative. Happy to share more context if you are open to it.',
    responseTime: 'Open to remote & on-site collaborations worldwide',
  },
  {
    id: 'hello',
    label: 'Say Hello',
    subject: 'Hello Laukik',
    body: 'Hi Laukik,\n\nJust wanted to reach out, say hello, and connect. Hope everything is going well!',
    responseTime: 'Always glad to chat about tech, craft, music, or motorsport',
  },
] as const;
void ARCHIVED_CONTACT_INTENTS;

const REACH_OUT_TOPICS = [
  { label: 'Roles & Internships', note: 'Pune / Remote · usually same-day reply' },
  { label: 'Collaborations', note: 'Open to remote & on-site builds worldwide' },
  { label: 'Just Say Hello', note: 'Happy to connect either way' },
] as const;

export function PersonalAndContactSection() {
  const [copied, setCopied] = useState(false);
  const [contactSheen, setContactSheen] = useState({ x: 50, y: 50, active: false });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleContactMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setContactSheen({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <>
      {/* 08. Academic Foundation & Origin + Interactive Personal Space */}
      <section
        id="academics"
        className="relative border-b border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#EDEDEA] dark:bg-[#0E0E0F]"
      >
        <MobileRailFrame className="py-9 md:py-24 space-y-10 md:space-y-16">
          {/* Academic Foundation */}
          <ScrollReveal className="space-y-6 md:space-y-8">
            <div className="md:hidden flex items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0E0E0F] dark:text-[#EDEDEA]">
                Academics &amp; Story
              </h2>
              <span className="text-[11px] font-mono text-[#525256] dark:text-[#A1A1A6]">
                <span className="font-jp">{PROFILE.katakana}</span>
              </span>
            </div>

            <div className="hidden md:flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F] mb-2">
                  08. Academic Foundation &amp; Origin
                </p>
                <h2
                  className="font-display text-[40px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0E0E0F] dark:text-[#EDEDEA]"
                  style={{ textWrap: 'balance' }}
                >
                  JSPM RSCOE &amp; Day-Zero Journey
                </h2>
              </div>
              <span className="text-xs font-mono text-[#525256] dark:text-[#A1A1A6]">
                <span className="font-jp">{PROFILE.katakana}</span> · {PROFILE.location}
              </span>
            </div>

            <AcademicCard />
          </ScrollReveal>

          {/* Off the Clock Bento & Notes */}
          <ScrollReveal>
            <OffTheClockBento />
          </ScrollReveal>
        </MobileRailFrame>
      </section>

      {/* 09. Architectural Contact Studio */}
      <section id="contact" className="relative bg-[#EDEDEA] dark:bg-[#0E0E0F] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 paper-grid" aria-hidden="true" />

        <MobileRailFrame className="pt-12 pb-10 md:pt-24 md:pb-12">
          <ScrollReveal>
          <div
            onMouseMove={handleContactMove}
            onMouseLeave={() => setContactSheen((prev) => ({ ...prev, active: false }))}
            className="relative overflow-hidden rounded-xl bg-[#FAFAF7] text-[#0E0E0F] border border-[#0E0E0F]/12 shadow-[0_1px_2px_rgba(14,14,15,0.04),0_12px_32px_-16px_rgba(14,14,15,0.18)] dark:bg-[#141416] dark:text-[#EDEDEA] dark:border-[#EDEDEA]/15 dark:shadow-none p-7 md:p-10 lg:p-12"
          >
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: contactSheen.active ? 1 : 0,
                background: `radial-gradient(360px circle at ${contactSheen.x}% ${contactSheen.y}%, rgba(255, 59, 47, 0.10), rgba(255, 255, 255, 0.03) 40%, transparent 72%)`,
              }}
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Core Identity & Channels */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <p className="hidden md:block text-xs font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F] mb-2">
                    09. Contact
                  </p>
                  <h2
                    className="font-display text-3xl sm:text-[46px] font-bold tracking-[-0.03em] leading-[1.04] text-[#0E0E0F] dark:text-[#EDEDEA]"
                    style={{ textWrap: 'balance' }}
                  >
                    Initialize <span className="font-jp italic font-semibold text-[#E82C20] dark:text-[#FF3B2F]">Connection.</span>
                  </h2>
                  <p className="mt-3 md:mt-4 text-sm md:text-base leading-relaxed text-[#434347] dark:text-[#B4B4B9] max-w-md">
                    {PROFILE.availability}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${PROFILE.links.email}`}
                    className="inline-flex items-center gap-2 rounded-md bg-[#0E0E0F] px-4 py-2.5 text-xs font-mono font-semibold text-[#EDEDEA] hover:bg-[#E82C20] hover:text-white dark:bg-[#EDEDEA] dark:text-[#0E0E0F] dark:hover:bg-[#FF3B2F] dark:hover:text-white transition-colors"
                  >
                    <GmailLogo className="h-3.5 w-3.5" />
                    <span>{PROFILE.links.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#0E0E0F]/20 px-3.5 py-2.5 text-xs font-mono font-medium text-[#0E0E0F] hover:border-[#E82C20] dark:border-[#EDEDEA]/25 dark:text-[#EDEDEA] dark:hover:border-[#FF3B2F] transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#E82C20] dark:text-[#FF3B2F]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="pt-4 border-t border-[#0E0E0F]/10 dark:border-[#EDEDEA]/12 flex flex-wrap items-center gap-2.5" aria-label="Direct contact channels">
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noreferrer"
                    title={PROFILE.links.githubHandle}
                    aria-label="GitHub Profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#0E0E0F]/12 bg-white text-[#0E0E0F] dark:border-[#EDEDEA]/15 dark:bg-[#1B1B1E] dark:text-[#EDEDEA] hover:border-[#FF3B2F] hover:-translate-y-0.5 transition-all"
                  >
                    <GitHubLogo className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    title={PROFILE.links.linkedinNote}
                    aria-label="LinkedIn Profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#0E0E0F]/12 bg-white text-[#0E0E0F] dark:border-[#EDEDEA]/15 dark:bg-[#1B1B1E] dark:text-[#EDEDEA] hover:border-[#FF3B2F] hover:-translate-y-0.5 transition-all"
                  >
                    <LinkedInLogo className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.links.email}`}
                    title={PROFILE.links.email}
                    aria-label="Send email"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#0E0E0F]/12 bg-white text-[#0E0E0F] dark:border-[#EDEDEA]/15 dark:bg-[#1B1B1E] dark:text-[#EDEDEA] hover:border-[#FF3B2F] hover:-translate-y-0.5 transition-all"
                  >
                    <GmailLogo className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.links.huggingface}
                    target="_blank"
                    rel="noreferrer"
                    title={`Hugging Face · ${PROFILE.links.huggingfaceHandle}`}
                    aria-label="Hugging Face Profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#0E0E0F]/12 bg-white text-[#0E0E0F] dark:border-[#EDEDEA]/15 dark:bg-[#1B1B1E] dark:text-[#EDEDEA] hover:border-[#FF3B2F] hover:-translate-y-0.5 transition-all"
                  >
                    <HuggingFaceLogo className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.links.codolio}
                    target="_blank"
                    rel="noreferrer"
                    title={PROFILE.links.codolioHandle}
                    aria-label="Codolio Profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#0E0E0F]/12 bg-white text-[#0E0E0F] dark:border-[#EDEDEA]/15 dark:bg-[#1B1B1E] dark:text-[#EDEDEA] hover:border-[#FF3B2F] hover:-translate-y-0.5 transition-all"
                  >
                    <CodolioLogo className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.links.googleDev}
                    target="_blank"
                    rel="noreferrer"
                    title={`Google Developer · ${PROFILE.links.googleDevHandle}`}
                    aria-label="Google Developer Profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#0E0E0F]/12 bg-white text-[#0E0E0F] dark:border-[#EDEDEA]/15 dark:bg-[#1B1B1E] dark:text-[#EDEDEA] hover:border-[#FF3B2F] hover:-translate-y-0.5 transition-all"
                  >
                    <GoogleDevLogo className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.links.medium}
                    target="_blank"
                    rel="noreferrer"
                    title={`Medium · ${PROFILE.links.mediumHandle}`}
                    aria-label="Medium Articles"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#0E0E0F]/12 bg-white text-[#0E0E0F] dark:border-[#EDEDEA]/15 dark:bg-[#1B1B1E] dark:text-[#EDEDEA] hover:border-[#FF3B2F] hover:-translate-y-0.5 transition-all"
                  >
                    <MediumLogo className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.links.x}
                    target="_blank"
                    rel="noreferrer"
                    title={`X · ${PROFILE.links.xHandle}`}
                    aria-label="X Profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#0E0E0F]/12 bg-white text-[#0E0E0F] dark:border-[#EDEDEA]/15 dark:bg-[#1B1B1E] dark:text-[#EDEDEA] hover:border-[#FF3B2F] hover:-translate-y-0.5 transition-all"
                  >
                    <XLogo className="h-4 w-4" />
                  </a>
                  <span className="ml-auto text-[11px] font-mono text-[#737378] dark:text-[#8E8E93]">
                    {PROFILE.location} · <span className="font-jp">{PROFILE.katakana}</span>
                  </span>
                </div>
              </div>

              {/* Right Column: What to reach out about */}
              <div className="lg:col-span-6 rounded-lg border border-[#0E0E0F]/10 bg-white p-5 dark:border-[#EDEDEA]/15 dark:bg-[#161619] md:p-6 space-y-4">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#E82C20] dark:text-[#FF3B2F]">
                  What to reach out about
                </span>

                <div className="divide-y divide-[#0E0E0F]/10 border-t border-[#0E0E0F]/10 dark:divide-[#EDEDEA]/10 dark:border-[#EDEDEA]/10">
                  {REACH_OUT_TOPICS.map((topic) => (
                    <div key={topic.label} className="py-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <span className="text-sm font-mono font-semibold text-[#0E0E0F] dark:text-[#EDEDEA]">{topic.label}</span>
                      <span className="text-xs text-[#737378] dark:text-[#8E8E93]">{topic.note}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0E0E0F] px-4 py-2 text-xs font-mono font-semibold text-[#EDEDEA] hover:bg-[#E82C20] hover:text-white dark:bg-[#EDEDEA] dark:text-[#0E0E0F] dark:hover:bg-[#FF3B2F] dark:hover:text-white transition-colors"
                >
                  <span>Email Me</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          </ScrollReveal>

          {/* Mobile Only (< md): Centered Architectural Epigraph */}
          <div className="md:hidden mt-10 pt-8 border-t border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 text-center space-y-3 px-2">
            <p className="font-display italic text-base leading-relaxed text-[#434347] dark:text-[#A1A1A6]">
              &ldquo;Build AI systems that survive real traffic, and publish honestly where they break.&rdquo;
            </p>
            <div className="flex items-center justify-center gap-3 text-[10px] font-mono uppercase tracking-[0.18em] text-[#737378] dark:text-[#8E8E93]">
              <span className="h-px w-6 bg-[#0E0E0F]/20 dark:bg-[#EDEDEA]/20" aria-hidden="true" />
              <span>{PROFILE.fullName}</span>
              <span className="h-px w-6 bg-[#0E0E0F]/20 dark:bg-[#EDEDEA]/20" aria-hidden="true" />
            </div>
          </div>
        </MobileRailFrame>
      </section>
    </>
  );
}
