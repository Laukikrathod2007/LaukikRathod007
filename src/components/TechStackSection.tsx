import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolio';
import { TechLogo } from './BrandLogos';
import { CodingActivityDiagram } from './CodingActivityDiagram';
import { CodolioProfileDiagram } from './CodolioProfileDiagram';
import { MobileRailFrame } from './MobileRailFrame';
import { ScrollReveal } from './ScrollReveal';

interface TechStackSectionProps {
  onSelectSkill?: (skill: string) => void;
}

const STACK_SPEC: Record<string, string | boolean | string[]> = {
  engineer: 'Laukik Kishor Rathod',
  location: 'Pune, India',
  languages: ['Python', 'TypeScript', 'C++'],
  ai_ml: ['LangGraph', 'PyTorch', 'Qdrant', 'LightGBM', 'XGBoost', 'Ollama', 'Whisper', 'Gemini'],
  backend: ['FastAPI', 'PostgreSQL', 'Redis', 'SQLAlchemy', 'NetworkX'],
  frontend_devops: ['React', 'Next.js', 'three.js', 'Docker', 'Render', 'Vercel'],
  actively_shipping: true,
};

// Copied text: one key per line, arrays kept inline (same shape as the rendered card).
const STACK_SPEC_JSON = `{\n${Object.entries(STACK_SPEC)
  .map(([key, value]) => `  "${key}": ${JSON.stringify(value).replace(/","/g, '", "')}`)
  .join(',\n')}\n}`;

const PUNCT = 'text-[#9A9A9F] dark:text-[#6E6E73]';
const KEY = 'text-[#E82C20] dark:text-[#FF6B5F]';
const STR = 'text-[#2B2B2E] dark:text-[#D1D1D6]';
const BOOL = 'text-[#3A3F9A] dark:text-[#A5A8F0] font-semibold';

function JsonValue({ value }: { value: string | boolean | string[] }) {
  if (typeof value === 'boolean') return <span className={BOOL}>{String(value)}</span>;
  if (typeof value === 'string') return <span className={STR}>&quot;{value}&quot;</span>;
  return (
    <span className="inline">
      <span className={PUNCT}>[</span>
      {value.map((item, i) => (
        <span key={item} className="inline-block whitespace-nowrap">
          <span className={STR}>&quot;{item}&quot;</span>
          <span className={PUNCT}>{i < value.length - 1 ? ',\u00A0' : ''}</span>
        </span>
      ))}
      <span className={PUNCT}>]</span>
    </span>
  );
}

function StackJsonCard({ copied, onCopy }: { copied: boolean; onCopy: () => void }) {
  const entries = Object.entries(STACK_SPEC);
  return (
    <div className="soft-card rounded-xl border border-[#0E0E0F]/14 dark:border-[#EDEDEA]/14 bg-[#FBFBF8] dark:bg-[#141416] overflow-hidden">
      {/* Editor tab bar */}
      <div className="flex items-stretch justify-between border-b border-[#0E0E0F]/12 dark:border-[#EDEDEA]/10 bg-[#EDEDE8] dark:bg-[#18181B]">
        <div className="flex items-stretch">
          <span className="inline-flex items-center gap-2 border-r border-[#0E0E0F]/12 dark:border-[#EDEDEA]/10 bg-[#FBFBF8] dark:bg-[#141416] px-4 py-2.5 text-xs font-mono font-medium text-[#0E0E0F] dark:text-[#EDEDEA] -mb-px">
            <span aria-hidden="true" className="inline-block h-2 w-2 bg-[#E82C20] dark:bg-[#FF3B2F]" />
            stack.json
          </span>
          <span className="hidden sm:inline-flex items-center px-4 text-[11px] font-mono text-[#737378] dark:text-[#8E8E93]">
            ~/laukik/pune
          </span>
        </div>
        <div className="flex items-center pr-3">
          <button
            type="button"
            onClick={onCopy}
            className="soft-chip inline-flex items-center gap-1.5 rounded border border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#FBFBF8] dark:bg-transparent px-2.5 py-1 text-[11px] font-mono text-[#0E0E0F] dark:text-[#D1D1D6] dark:hover:border-[#FF3B2F] dark:hover:text-white transition-colors"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-[#E82C20] dark:text-[#FF3B2F]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Body: line numbers + wrapped JSON rows (no horizontal scrolling) */}
      <div className="py-4 text-xs md:text-[12.5px] font-mono leading-[1.75]" aria-label="stack.json contents">
        {[
          { key: 'open', node: <span className={PUNCT}>{'{'}</span> },
          ...entries.map(([key, value], i) => ({
            key,
            node: (
              <div className="pl-[2ch]">
                <span className={KEY}>&quot;{key}&quot;</span>
                <span className={PUNCT}>:&nbsp;</span>
                <JsonValue value={value} />
                <span className={PUNCT}>{i < entries.length - 1 ? ',' : ''}</span>
              </div>
            ),
          })),
          { key: 'close', node: <span className={PUNCT}>{'}'}</span> },
        ].map((row, n) => (
          <div key={row.key} className="grid grid-cols-[2.75rem_1fr] pr-5">
            <span className="select-none text-right pr-4 text-[#B4B4B9] dark:text-[#4A4A50] tabular-nums">
              {n + 1}
            </span>
            <div className="min-w-0">{row.node}</div>
          </div>
        ))}
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between border-t border-[#0E0E0F]/12 dark:border-[#EDEDEA]/10 px-4 py-2 text-[10.5px] font-mono uppercase tracking-wider text-[#737378] dark:text-[#8E8E93]">
        <span>JSON · {entries.length} keys</span>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-[#2F9E5B] animate-pulse" />
          Actively shipping
        </span>
      </div>
    </div>
  );
}

export function TechStackSection({ onSelectSkill }: TechStackSectionProps) {
  const [copiedJson, setCopiedJson] = useState(false);
  const [mobileTelemetryOpen, setMobileTelemetryOpen] = useState(false);

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(STACK_SPEC_JSON);
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 1800);
    } catch {
      setCopiedJson(false);
    }
  };

  return (
    <section
      id="stack"
      className="relative border-b border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#EDEDEA] dark:bg-[#0E0E0F]"
    >
      <MobileRailFrame className="py-9 md:py-24">
        {/* Two-Column Sticky Narrative + Bespoke Interactive Diagrams Track */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 md:gap-10 lg:gap-12 items-start">
          {/* Left Sticky Narrative & Clickable Tool Matrix */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5 md:space-y-7">
            <div className="md:hidden">
              <h2 className="font-display text-2xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0E0E0F] dark:text-[#EDEDEA]">
                Skills
              </h2>
            </div>

            <div className="hidden md:block">
              <p className="text-xs font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F] mb-2">
                03. Core Competencies &amp; Live Activity
              </p>
              <h2
                className="font-display text-3xl md:text-[40px] font-bold tracking-[-0.03em] leading-[1.06] text-[#0E0E0F] dark:text-[#EDEDEA]"
                style={{ textWrap: 'balance' }}
              >
                Systems built to ship.{' '}
                <span className="text-[#6B6B72] dark:text-[#8E8E93] font-semibold">
                  Proven in live telemetry.
                </span>
              </h2>
              <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-[#525256] dark:text-[#A1A1A6]">
                Live GitHub activity, 750+ problems solved across four judges, and the tools behind every build. Pick a tool to filter the projects above.
              </p>
            </div>

            {/* Mobile Only (< md): Uniform 2-Column Bordered Architectural Skill Tiles */}
            <div className="md:hidden space-y-5 pt-3 border-t border-dashed border-[#0E0E0F]/14 dark:border-[#EDEDEA]/14" data-testid="mobile-skill-grid">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category} className="space-y-2.5">
                  <div className="flex items-center gap-3">
                    <h3 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#525256] dark:text-[#A1A1A6] shrink-0">
                      {group.category}
                    </h3>
                    <div className="h-px flex-1 border-t border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15" aria-hidden="true" />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {group.items.map((skill) => {
                      const icon = TechLogo({ name: skill, className: 'h-3.5 w-3.5 shrink-0' });
                      return onSelectSkill ? (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => onSelectSkill(skill)}
                          className="soft-chip inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#0E0E0F]/14 dark:border-[#EDEDEA]/14 bg-[#F5F5F2] dark:bg-[#151518] px-3 py-2 text-xs font-mono font-medium text-[#0E0E0F] dark:text-[#EDEDEA] hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors truncate"
                        >
                          {icon}
                          <span className="truncate">{skill}</span>
                        </button>
                      ) : (
                        <span
                          key={skill}
                          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#0E0E0F]/14 dark:border-[#EDEDEA]/14 bg-[#F5F5F2] dark:bg-[#151518] px-3 py-2 text-xs font-mono font-medium text-[#0E0E0F] dark:text-[#EDEDEA] truncate"
                        >
                          {icon}
                          <span className="truncate">{skill}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop & Tablet (>= md): label column + chips, hairline rows */}
            <div className="hidden md:block divide-y divide-[#0E0E0F]/10 dark:divide-[#EDEDEA]/10 border-y border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category} className="grid grid-cols-[88px_1fr] items-start gap-4 py-4">
                  <h3 className="pt-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#737378] dark:text-[#8E8E93]">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => {
                      const icon = TechLogo({ name: skill, className: 'h-3.5 w-3.5 shrink-0' });
                      const chip =
                        'inline-flex h-7 items-center gap-1.5 rounded-md border border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 bg-[#F5F5F2]/70 dark:bg-[#0A0A0B] px-2.5 text-[12px] font-medium text-[#2C2C30] dark:text-[#D1D1D6] whitespace-nowrap';
                      return onSelectSkill ? (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => onSelectSkill(skill)}
                          className={`${chip} transition-colors hover:border-[#E82C20]/60 dark:hover:border-[#FF3B2F]/60 hover:text-[#0E0E0F] dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]`}
                        >
                          {icon}
                          <span>{skill}</span>
                        </button>
                      ) : (
                        <span key={skill} className={chip}>
                          {icon}
                          <span>{skill}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Telemetry Toggle */}
          <div className="md:hidden flex justify-center">
            <button
              type="button"
              data-testid="mobile-telemetry-toggle"
              onClick={() => setMobileTelemetryOpen((prev) => !prev)}
              aria-expanded={mobileTelemetryOpen}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#0E0E0F]/16 dark:border-[#EDEDEA]/16 bg-[#F5F5F2] dark:bg-[#151518] px-5 py-2.5 text-xs font-mono font-medium text-[#0E0E0F] dark:text-[#EDEDEA] hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors"
            >
              <span>
                {mobileTelemetryOpen
                  ? 'Hide Live Telemetry & stack.json'
                  : 'GitHub, Codolio & stack.json'}
              </span>
              <ArrowUpRight
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  mobileTelemetryOpen ? '-rotate-90' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Right Bespoke Interactive Diagram Specimen Stack (Always shown on desktop; toggleable on mobile) */}
          <div
            className={`${
              mobileTelemetryOpen ? 'block' : 'hidden md:block'
            } lg:col-span-7 space-y-7`}
          >
            {/* Specimen 01: Live GitHub Contributions Heatmap + Connected Coding Profiles */}
            <ScrollReveal>
              <CodingActivityDiagram />
            </ScrollReveal>

            {/* Specimen 02: Codolio Multi-Judge Coding & DSA Profile */}
            <ScrollReveal delay={0.05}>
              <CodolioProfileDiagram />
            </ScrollReveal>

            {/* Specimen 03: Clean Valid stack.json Blueprint */}
            <ScrollReveal delay={0.08}>
              <StackJsonCard copied={copiedJson} onCopy={handleCopyJson} />
            </ScrollReveal>
          </div>
        </div>
      </MobileRailFrame>
    </section>
  );
}
