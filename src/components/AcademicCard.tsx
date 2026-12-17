import { PROFILE, STORY_MILESTONES } from '../data/portfolio';

const DOTTED_RULE = {
  maskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
  WebkitMaskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
};

function DottedRule() {
  return <div aria-hidden="true" className="h-px bg-[#0E0E0F]/20 dark:bg-white/[0.16]" style={DOTTED_RULE} />;
}

/**
 * Education + origin story in one "credential" card: a warm paper panel in
 * light mode and a near-black panel in dark mode.
 */
export function AcademicCard() {
  const { education } = PROFILE;
  const cgpa = Number.parseFloat(education.cgpa);
  const cgpaPercent = Number.isFinite(cgpa) ? Math.min(100, (cgpa / 10) * 100) : 0;

  return (
    <div className="group relative">
      {/* Outer offset frame, same motif as the highlight cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[5px] rounded-[20px] border border-[#0E0E0F]/[0.08] dark:border-[#EDEDEA]/[0.06]"
      />

      <article className="relative overflow-hidden rounded-2xl border border-[#0E0E0F]/12 bg-[#FAFAF7] text-[#0E0E0F] shadow-[0_1px_2px_rgba(14,14,15,0.04),0_12px_32px_-16px_rgba(14,14,15,0.18)] dark:border-white/[0.08] dark:bg-[#0B0B0C] dark:text-[#EDEDEA] dark:shadow-xl dark:shadow-black/70">
        {/* Soft accent glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-32 h-80 w-80 rounded-full bg-[#E82C20]/[0.06] blur-3xl dark:bg-[#FF3B2F]/[0.12]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -left-24 h-80 w-80 rounded-full bg-[#E82C20]/[0.03] blur-3xl dark:bg-[#FF3B2F]/[0.05]"
        />
        {/* Faint 24px blueprint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 text-[#0E0E0F] opacity-[0.05] dark:text-white dark:opacity-[0.035]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg,transparent,transparent 23px,currentColor 23px,currentColor 24px),repeating-linear-gradient(90deg,transparent,transparent 23px,currentColor 23px,currentColor 24px)',
          }}
        />

        {/* Row 1 — institution + CGPA */}
        <div className="relative flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="flex min-w-0 flex-1 items-center gap-5">
            <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 ring-1 ring-[#0E0E0F]/10 shadow-sm dark:ring-white/20 dark:shadow-lg dark:shadow-black/40 md:h-[72px] md:w-[72px]">
              <img
                src="/logos/jspm.webp"
                alt="JSPM logo"
                width={244}
                height={231}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
                draggable={false}
              />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E82C20] dark:text-[#FF3B2F]">
                {education.gradYear} · {PROFILE.location}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold leading-snug tracking-tight text-[#0E0E0F] dark:text-white md:text-2xl">
                JSPM Rajarshi Shahu College of Engineering
              </h3>
              <p className="mt-1 text-sm text-[#525256] dark:text-[#A1A1A6]">
                {education.degree} · {education.period}
              </p>
            </div>
          </div>

          <div className="w-full shrink-0 md:w-56">
            <div className="flex items-baseline justify-between gap-3 md:justify-end">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#737378] dark:text-[#8E8E93] md:hidden">
                CGPA
              </span>
              <p className="font-display tabular-nums">
                <span className="text-4xl font-extrabold text-[#0E0E0F] dark:text-white md:text-[44px]">{education.cgpa}</span>
                <span className="ml-1 text-sm font-medium text-[#737378] dark:text-[#8E8E93]">/ 10</span>
              </p>
            </div>
            <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[#0E0E0F]/[0.08] dark:bg-white/[0.08]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#E82C20]/70 to-[#E82C20] dark:from-[#FF3B2F]/70 dark:to-[#FF3B2F]"
                style={{ width: `${cgpaPercent}%` }}
              />
            </div>
            <p className="mt-2 hidden text-right font-mono text-[10px] uppercase tracking-[0.16em] text-[#737378] dark:text-[#8E8E93] md:block">
              Current CGPA
            </p>
          </div>
        </div>

        <DottedRule />

        {/* Row 2 — coursework + story */}
        <div className="relative grid gap-6 p-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 md:p-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#737378] dark:text-[#8E8E93]">Coursework</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {education.coursework.map((course) => (
                <li
                  key={course}
                  className="rounded-md border border-[#0E0E0F]/12 bg-white/70 px-2.5 py-1 text-[12px] text-[#434347] dark:border-white/10 dark:bg-white/[0.03] dark:text-[#D1D1D6]"
                >
                  {course}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-[#434347] dark:text-[#B4B4B9]">
            {PROFILE.aboutParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>

        <DottedRule />

        {/* Row 3 — day-zero timeline */}
        <ol className="relative grid grid-cols-2 gap-x-6 gap-y-6 p-6 sm:grid-cols-3 md:p-8 lg:grid-cols-5">
          {/* Connector line behind the dots (desktop row only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-[39px] hidden h-px bg-gradient-to-r from-[#0E0E0F]/5 via-[#0E0E0F]/15 to-[#E82C20]/40 dark:from-white/5 dark:via-white/15 dark:to-[#FF3B2F]/40 lg:block"
          />
          {STORY_MILESTONES.map((step, idx) => {
            const isLast = idx === STORY_MILESTONES.length - 1;
            return (
              <li key={step.date} className="relative">
                <span
                  aria-hidden="true"
                  className={`relative z-10 block h-[9px] w-[9px] rounded-full ring-4 ring-[#FAFAF7] dark:ring-[#0B0B0C] ${
                    isLast ? 'bg-[#E82C20] shadow-[0_0_10px_rgba(232,44,32,0.45)] dark:bg-[#FF3B2F] dark:shadow-[0_0_12px_rgba(255,59,47,0.7)]' : 'bg-[#0E0E0F]/30 dark:bg-white/40'
                  }`}
                />
                <p className="mt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E82C20] dark:text-[#FF3B2F]">
                  {step.date}
                </p>
                <p className="mt-1 font-display text-sm font-bold text-[#0E0E0F] dark:text-white">{step.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#737378] dark:text-[#8E8E93]">{step.detail}</p>
              </li>
            );
          })}
        </ol>
      </article>
    </div>
  );
}
