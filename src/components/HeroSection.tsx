import { ArrowDownRight, ArrowUpRight, Check, Copy, Moon, Search, Sun } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState, type MouseEvent } from 'react';
import {
  KEY_PROOF_METRICS,
  PROFILE,
  PROJECTS,
  STREET_STRIP_ITEMS,
  type ProjectItem,
} from '../data/portfolio';
import {
  CodolioLogo,
  GitHubLogo,
  GmailLogo,
  GoogleLogo,
  GoogleDevLogo,
  HuggingFaceLogo,
  IITRoparLogo,
  MediumLogo,
  XLogo,
  InfosysLogo,
  LinkedInLogo,
  NvidiaLogo,
  OpenSourceConnectLogo,
  TechLogo,
} from './BrandLogos';
import { MobileRailFrame } from './MobileRailFrame';


const SPOTLIGHT_IDS = ['drillwise', 'paykavach', 'inboxiq', 'navcore', 'certifypro'] as const;

type SocialPreviewKey =
  | 'github'
  | 'linkedin'
  | 'email'
  | 'huggingface'
  | 'codolio'
  | 'googledev'
  | 'medium'
  | 'x';
type AffiliationKey = 'infosys' | 'ropar' | 'google' | 'nvidia' | 'osc';

const SOCIAL_PREVIEWS: Record<
  SocialPreviewKey,
  { handle: string; title: string; detail: string; stat: string }
> = {
  github: {
    handle: '@Laukikrathod2007',
    title: 'GitHub',
    detail: 'Pune, India · Open Source & AI Systems',
    stat: '58 Public Repos',
  },
  linkedin: {
    handle: 'in/laukik-rathod-182337311',
    title: 'LinkedIn',
    detail: 'Build Notes, Systems & Known Limits',
    stat: '6,500+ Followers',
  },
  email: {
    handle: PROFILE.links.email,
    title: 'Direct Email',
    detail: 'AI/ML Internships & Research Collaborations',
    stat: 'Same-day reply',
  },
  huggingface: {
    handle: '@Laukik007',
    title: 'Hugging Face',
    detail: 'Open AI demos & Spaces',
    stat: 'InBoxIQ Space',
  },
  codolio: {
    handle: 'Legend007',
    title: 'Codolio DSA Profile',
    detail: '4-Judge Competitive Programming Tracker',
    stat: '750+ Solved · ICPC #175',
  },
  googledev: {
    handle: PROFILE.links.googleDevHandle,
    title: 'Google Developer Profile',
    detail: 'Badges, programs & Google AI activity',
    stat: 'Gemini Ambassador',
  },
  medium: {
    handle: PROFILE.links.mediumHandle,
    title: 'Medium',
    detail: 'Technical write-ups on what I build',
    stat: 'Writing',
  },
  x: {
    handle: PROFILE.links.xHandle,
    title: 'X',
    detail: 'Short updates on what I build',
    stat: 'Updates',
  },
};

const AFFILIATION_TOOLTIPS: Record<AffiliationKey, { org: string; role: string }> = {
  infosys: { org: 'Infosys Springboard', role: 'AI Intern · Coronary U-Net' },
  ropar: { org: 'VLED Lab, IIT Ropar', role: 'AI/ML Intern · CertifyPro' },
  google: { org: 'Google · Pune', role: 'Gemini Student Ambassador' },
  nvidia: { org: 'NVIDIA', role: 'NVIDIA 6G Developer' },
  osc: { org: 'Open Source Connect', role: 'Campus Lead · 2026' },
};

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenCommandPalette?: () => void;
}

export function HeroSection({
  theme,
  onToggleTheme,
  onSelectProject,
  onOpenCommandPalette,
}: HeroSectionProps) {
  const [spotlightId, setSpotlightId] = useState<(typeof SPOTLIGHT_IDS)[number]>('drillwise');
  const [hoveredSocial, setHoveredSocial] = useState<SocialPreviewKey | null>(null);
  const [hoveredAffiliation, setHoveredAffiliation] = useState<AffiliationKey | null>(null);
  const [spotlightSheen, setSpotlightSheen] = useState({ x: 50, y: 50, active: false });
  const [copiedHeroEmail, setCopiedHeroEmail] = useState(false);

  const handleCopyHeroEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopiedHeroEmail(true);
      window.setTimeout(() => setCopiedHeroEmail(false), 1800);
    } catch {
      setCopiedHeroEmail(false);
    }
  };

  const handleSpotlightMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlightSheen({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const spotlightProjects = SPOTLIGHT_IDS.map((id) =>
    PROJECTS.find((project) => project.id === id),
  ).filter((project): project is ProjectItem => Boolean(project));

  const activeSpotlight =
    spotlightProjects.find((project) => project.id === spotlightId) ?? spotlightProjects[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#EDEDEA] dark:bg-[#0E0E0F]"
    >
      <div className="pointer-events-none absolute inset-0 paper-grid" aria-hidden="true" />

      <MobileRailFrame
        topCrosshairs={false}
        className="md:pt-12"
      >
        {/* MOBILE ONLY (< md): Architectural Monograph Hero (inspired by ashutoshx7.me) */}
        <div className="md:hidden pb-7" data-testid="mobile-hero-monograph">
          {/* Top Atmospheric Blueprint Header Strip */}
          <div className="relative -mx-4 h-28 overflow-hidden border-b border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#E3E3DE] dark:bg-[#121215]">
            <svg
              aria-hidden="true"
              viewBox="0 0 390 112"
              className="h-full w-full opacity-80 dark:opacity-90"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <pattern id="mobile-hero-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.6"
                    className="text-[#0E0E0F]/12 dark:text-[#EDEDEA]/10"
                  />
                </pattern>
                <radialGradient id="mobile-hero-glow" cx="72%" cy="38%" r="58%">
                  <stop offset="0%" stopColor="#E82C20" stopOpacity="0.24" />
                  <stop offset="55%" stopColor="#E82C20" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#E82C20" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="390" height="112" fill="url(#mobile-hero-grid)" />
              <rect width="390" height="112" fill="url(#mobile-hero-glow)" />
              <path
                d="M0 92 Q 95 54, 195 76 T 390 42"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                className="text-[#0E0E0F]/24 dark:text-[#EDEDEA]/22"
              />
              <path
                d="M0 104 Q 120 74, 240 88 T 390 64"
                fill="none"
                stroke="#E82C20"
                strokeOpacity="0.45"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
            </svg>

            <div className="absolute inset-x-4 bottom-2.5 flex items-center justify-between text-[10px] font-mono text-[#525256] dark:text-[#A1A1A6]">
              <span>18.5204° N · 73.8567° E</span>
              <span className="font-jp tracking-wider">{PROFILE.katakana}</span>
            </div>
          </div>

          {/* Identity Header + Top-Right Command & Theme Triggers */}
          <div className="pt-4 flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl border border-[#0E0E0F]/16 dark:border-[#EDEDEA]/18 bg-[#0E0E0F] dark:bg-[#EDEDEA] text-[#EDEDEA] dark:text-[#0E0E0F] shadow-sm">
                <img
                  src="/avatar.webp"
                  alt=""
                  width={48}
                  height={48}
                  className="h-full w-full rounded-[11px] object-cover"
                />
              </div>

              <div className="min-w-0">
                <h1 className="font-display text-[21px] font-extrabold tracking-[-0.03em] text-[#0E0E0F] dark:text-[#EDEDEA] leading-tight">
                  {PROFILE.displayName}
                </h1>
                <p className="mt-0.5 text-[11px] font-mono text-[#525256] dark:text-[#A1A1A6]">
                  B.Tech IT · {PROFILE.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {onOpenCommandPalette && (
                <button
                  type="button"
                  data-testid="hero-mobile-command"
                  onClick={onOpenCommandPalette}
                  aria-label="Open quick search"
                  className="inline-flex h-10 items-center gap-1 rounded-lg border border-[#0E0E0F]/15 dark:border-[#EDEDEA]/16 bg-[#F5F5F2] dark:bg-[#171719] px-2 text-[11px] font-mono font-medium text-[#0E0E0F] dark:text-[#EDEDEA] hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors"
                >
                  <Search className="h-3.5 w-3.5 text-[#525256] dark:text-[#A1A1A6]" aria-hidden="true" />
                  <span>⌘K</span>
                </button>
              )}

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0E0E0F]/15 dark:border-[#EDEDEA]/16 bg-[#F5F5F2] dark:bg-[#171719] text-[#0E0E0F] dark:text-[#EDEDEA] hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-[#A1A1A6]" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4 text-[#525256]" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Concise Tagline & Bulleted Monograph Bio */}
          <div className="mt-5 space-y-3">
            <p className="text-[15px] font-medium leading-snug text-[#0E0E0F] dark:text-[#EDEDEA]">
              I build AI systems that ship,{' '}
              <span className="text-[#6B6B72] dark:text-[#8E8E93]">
                and publish where they break.
              </span>
            </p>

            <ul className="space-y-2 text-[13px] leading-relaxed text-[#434347] dark:text-[#B4B4B9]">
              <li className="flex items-start gap-2.5">
                <span className="text-[#E82C20] dark:text-[#FF3B2F] font-mono font-bold select-none" aria-hidden="true">
                  •
                </span>
                <span>
                  Multilingual RAG, agent workflows &amp; deterministic fraud tooling from Pune.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#E82C20] dark:text-[#FF3B2F] font-mono font-bold select-none" aria-hidden="true">
                  •
                </span>
                <span>
<strong className="font-semibold text-[#0E0E0F] dark:text-[#EDEDEA]">8+ national hackathon &amp; coding wins</strong>; ICPC Asia West Rank 175.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#E82C20] dark:text-[#FF3B2F] font-mono font-bold select-none" aria-hidden="true">
                  •
                </span>
                <span>
                  Shipping <strong className="font-semibold text-[#0E0E0F] dark:text-[#EDEDEA]">DrillWise, PayKavach, NavCore</strong> &amp; CertifyPro.
                </span>
              </li>
            </ul>
          </div>

          {/* Mobile Action Bar */}
          <div className="mt-5 flex items-center gap-2.5">
            <a
              href="#work"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#0E0E0F] dark:bg-[#EDEDEA] px-4 text-xs font-mono font-semibold text-[#EDEDEA] dark:text-[#0E0E0F] active:scale-[0.99] transition-transform"
            >
              <span>See the work</span>
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyHeroEmail}
              aria-label="Copy email address"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#0E0E0F]/18 dark:border-[#EDEDEA]/18 bg-[#F5F5F2] dark:bg-[#161618] px-4 text-xs font-mono font-medium text-[#0E0E0F] dark:text-[#EDEDEA] active:scale-[0.99] transition-transform"
            >
              {copiedHeroEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#E82C20] dark:text-[#FF3B2F]" aria-hidden="true" />
                  <span className="text-[#E82C20] dark:text-[#FF3B2F]">Email copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          {/* Labeled Social Tiles ("Here are my socials" style) */}
          <div className="mt-5 pt-4 border-t border-dashed border-[#0E0E0F]/14 dark:border-[#EDEDEA]/14 space-y-2.5">
            <p className="text-xs font-mono text-[#525256] dark:text-[#A1A1A6]">
              Here are my <strong className="font-semibold text-[#0E0E0F] dark:text-[#EDEDEA]">socials</strong>
            </p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  {
                    key: 'github',
                    name: 'GitHub',
                    href: PROFILE.links.github,
                    external: true,
                    icon: <GitHubLogo className="h-4 w-4" />,
                  },
                  {
                    key: 'linkedin',
                    name: 'LinkedIn',
                    href: PROFILE.links.linkedin,
                    external: true,
                    icon: <LinkedInLogo className="h-4 w-4" />,
                  },
                  {
                    key: 'huggingface',
                    name: 'HuggingFace',
                    href: PROFILE.links.huggingface,
                    external: true,
                    icon: <HuggingFaceLogo className="h-4 w-4" />,
                  },
                  {
                    key: 'codolio',
                    name: 'Codolio',
                    href: PROFILE.links.codolio,
                    external: true,
                    icon: <CodolioLogo className="h-4 w-4" />,
                  },
                  {
                    key: 'googledev',
                    name: 'Google Dev',
                    href: PROFILE.links.googleDev,
                    external: true,
                    icon: <GoogleDevLogo className="h-4 w-4" />,
                  },
                  {
                    key: 'medium',
                    name: 'Medium',
                    href: PROFILE.links.medium,
                    external: true,
                    icon: <MediumLogo className="h-4 w-4 text-[#0E0E0F] dark:text-[#EDEDEA]" />,
                  },
                  {
                    key: 'x',
                    name: 'X',
                    href: PROFILE.links.x,
                    external: true,
                    icon: <XLogo className="h-4 w-4 text-[#0E0E0F] dark:text-[#EDEDEA]" />,
                  },
                  {
                    key: 'email',
                    name: 'Email',
                    href: `mailto:${PROFILE.links.email}`,
                    external: false,
                    icon: <GmailLogo className="h-4 w-4" />,
                  },
                ] as const
              ).map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#0E0E0F]/14 dark:border-[#EDEDEA]/14 bg-[#F5F5F2] dark:bg-[#151518] px-3 py-1.5 text-xs font-mono font-medium text-[#0E0E0F] dark:text-[#EDEDEA] hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors"
                >
                  {item.icon}
                  <span>{item.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Mobile 2x2 Dashed Proof Readout */}
          <div className="mt-5 -mx-4 border-t border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 grid grid-cols-2 divide-x divide-dashed divide-[#0E0E0F]/15 dark:divide-[#EDEDEA]/15">
            {KEY_PROOF_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`p-3.5 ${
                  idx >= 2 ? 'border-t border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15' : ''
                }`}
              >
                <div className="font-display text-lg font-bold text-[#0E0E0F] dark:text-[#EDEDEA] tabular-nums">
                  {metric.value}
                </div>
                <div className="mt-0.5 text-[11px] leading-snug text-[#525256] dark:text-[#A1A1A6]">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DESKTOP & TABLET (>= md): Original Full Editorial Split Hero Preserved Unchanged */}
        <div className="hidden md:block">
        <div className="mb-7 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-mono text-[#525256] dark:text-[#A1A1A6] min-w-0">
            <span className="text-[#0E0E0F] dark:text-[#EDEDEA] font-medium truncate">
              {PROFILE.location}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-jp shrink-0">{PROFILE.katakana}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex h-10 min-w-10 sm:min-w-0 md:h-auto items-center justify-center gap-2 rounded-md border border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#F5F5F2] dark:bg-[#171719] px-2.5 sm:px-3 py-1.5 text-xs font-mono font-medium text-[#0E0E0F] dark:text-[#EDEDEA] hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#A1A1A6]" aria-hidden="true" />
                  <span className="hidden sm:inline">Paper Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[#525256]" aria-hidden="true" />
                  <span className="hidden sm:inline">Ink Dark</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="font-semibold text-[#E82C20] dark:text-[#FF3B2F]">
                  {PROFILE.fullName}
                </span>
                <span className="text-[#0E0E0F]/25 dark:text-[#EDEDEA]/25" aria-hidden="true">/</span>
                <span className="text-[#525256] dark:text-[#A1A1A6]">
                  {PROFILE.tagline}
                </span>
              </div>

              <h1
                className="font-display font-extrabold tracking-[-0.035em] text-[#0E0E0F] dark:text-[#EDEDEA] leading-[1.03]"
                style={{ fontSize: 'clamp(2.3rem, 4vw, 3.55rem)', textWrap: 'balance' }}
              >
                I build AI systems that ship,{' '}
                <span className="text-[#6B6B72] dark:text-[#8E8E93] font-bold">
                  and publish where they break.
                </span>
              </h1>

              <p className="text-base md:text-[17px] leading-relaxed text-[#434347] dark:text-[#B4B4B9] max-w-[54ch]">
                {PROFILE.bio}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-0.5" aria-label="Direct profile links">
                {(
                  [
                    {
                      key: 'github',
                      href: PROFILE.links.github,
                      label: 'GitHub Profile',
                      external: true,
                      icon: <GitHubLogo className="h-[18px] w-[18px]" />,
                    },
                    {
                      key: 'linkedin',
                      href: PROFILE.links.linkedin,
                      label: 'LinkedIn Profile',
                      external: true,
                      icon: <LinkedInLogo className="h-[18px] w-[18px]" />,
                    },
                    {
                      key: 'email',
                      href: `mailto:${PROFILE.links.email}`,
                      label: 'Email via Gmail',
                      external: false,
                      icon: <GmailLogo className="h-[18px] w-[18px]" />,
                    },
                    {
                      key: 'huggingface',
                      href: PROFILE.links.huggingface,
                      label: 'Hugging Face Profile',
                      external: true,
                      icon: <HuggingFaceLogo className="h-[19px] w-[19px]" />,
                    },
                    {
                      key: 'codolio',
                      href: PROFILE.links.codolio,
                      label: 'Codolio Profile',
                      external: true,
                      icon: <CodolioLogo className="h-[18px] w-[18px]" />,
                    },
                    {
                      key: 'googledev',
                      href: PROFILE.links.googleDev,
                      label: 'Google Developer Profile',
                      external: true,
                      icon: <GoogleDevLogo className="h-[18px] w-[18px]" />,
                    },
                    {
                      key: 'medium',
                      href: PROFILE.links.medium,
                      label: 'Medium Articles',
                      external: true,
                      icon: <MediumLogo className="h-[18px] w-[18px]" />,
                    },
                    {
                      key: 'x',
                      href: PROFILE.links.x,
                      label: 'X Profile',
                      external: true,
                      icon: <XLogo className="h-[17px] w-[17px]" />,
                    },
                  ] as const
                ).map((social) => {
                  const preview = SOCIAL_PREVIEWS[social.key];
                  const isHovered = hoveredSocial === social.key;
                  return (
                    <div
                      key={social.key}
                      className="relative"
                      onMouseEnter={() => setHoveredSocial(social.key)}
                      onMouseLeave={() => setHoveredSocial(null)}
                      onFocus={() => setHoveredSocial(social.key)}
                      onBlur={() => setHoveredSocial(null)}
                    >
                      <a
                        href={social.href}
                        target={social.external ? '_blank' : undefined}
                        rel={social.external ? 'noreferrer' : undefined}
                        aria-label={social.label}
                        data-testid={`hero-social-${social.key}`}
                        className="soft-chip inline-flex h-11 w-11 md:h-10 md:w-10 items-center justify-center rounded-md border border-[#0E0E0F]/14 dark:border-[#EDEDEA]/15 bg-[#F5F5F2] dark:bg-[#171719] text-[#0E0E0F] dark:text-[#EDEDEA] hover:border-[#E82C20] dark:hover:border-[#FF3B2F] hover:-translate-y-0.5 active:scale-95 transition-all"
                      >
                        {social.icon}
                      </a>

                      <AnimatePresence>
                        {isHovered && (
                          <motion.div
                            initial={{ opacity: 0, y: -5, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -4, scale: 0.97 }}
                            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                            data-testid={`social-hover-card-${social.key}`}
                            className="pointer-events-none hidden sm:block absolute left-0 top-full mt-2.5 z-30 w-72 rounded-xl border border-[#0E0E0F]/14 dark:border-[#EDEDEA]/16 bg-[#F5F5F2] dark:bg-[#161619] p-3.5 shadow-xl"
                          >
                            <div className="flex items-start justify-between gap-2.5">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#0E0E0F]/10 dark:border-[#EDEDEA]/12 bg-[#EDEDEA] dark:bg-[#0E0E0F]">
                                  {social.icon}
                                </span>
                                <div className="min-w-0">
                                  <span className="block font-display text-xs font-bold text-[#0E0E0F] dark:text-[#EDEDEA] whitespace-nowrap">
                                    {preview.title}
                                  </span>
                                  <span className="block text-[11px] font-mono text-[#525256] dark:text-[#A1A1A6] truncate">
                                    {preview.handle}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="mt-2.5 pt-2 border-t border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 flex items-center justify-between gap-2 text-[11px] leading-snug">
                              <span className="text-[#434347] dark:text-[#B4B4B9] truncate">
                                {preview.detail}
                              </span>
                              <span className="text-[10px] font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F] whitespace-nowrap shrink-0">
                                {preview.stat}
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3.5 border-t border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 text-xs">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#737378] dark:text-[#8E8E93] block">
                    Education
                  </span>
                  <span className="text-[#0E0E0F] dark:text-[#EDEDEA] font-medium mt-0.5 block">
                    B.Tech IT · JSPM RSCOE &rsquo;28 (CGPA{' '}
                    <span className="font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F] tabular-nums">
                      {PROFILE.education.cgpa}
                    </span>
                    )
                  </span>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#737378] dark:text-[#8E8E93] block">
                    Availability
                  </span>
                  <span className="text-[#0E0E0F] dark:text-[#EDEDEA] font-medium mt-0.5 block">
                    Full-time · Internships · Freelance
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex min-h-[44px] md:min-h-0 items-center gap-2 rounded-md bg-[#0E0E0F] dark:bg-[#EDEDEA] px-5 py-2.5 text-sm font-semibold text-[#EDEDEA] dark:text-[#0E0E0F] hover:bg-[#E82C20] dark:hover:bg-[#FF3B2F] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
              >
                <span>See the work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${PROFILE.links.email}`}
                className="soft-chip inline-flex min-h-[44px] md:min-h-0 items-center gap-1.5 rounded-md border border-[#0E0E0F]/20 dark:border-[#EDEDEA]/20 bg-[#F5F5F2] dark:bg-[#171719] px-4 py-2.5 text-sm font-medium text-[#0E0E0F] dark:text-[#EDEDEA] hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
              >
                <span>Say hello</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyHeroEmail}
                data-testid="hero-copy-email"
                aria-label="Copy email address"
                className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1.5 rounded-md border border-dashed border-[#0E0E0F]/20 dark:border-[#EDEDEA]/20 bg-transparent px-3.5 py-2.5 text-xs font-mono font-medium text-[#525256] dark:text-[#A1A1A6] hover:text-[#0E0E0F] dark:hover:text-[#EDEDEA] hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
              >
                {copiedHeroEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#E82C20] dark:text-[#FF3B2F]" aria-hidden="true" />
                    <span className="text-[#E82C20] dark:text-[#FF3B2F]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between gap-3.5"
          >
            {activeSpotlight && (
              <div
                onMouseMove={handleSpotlightMove}
                onMouseLeave={() => setSpotlightSheen((prev) => ({ ...prev, active: false }))}
                className="soft-card group/spot relative overflow-hidden flex flex-1 flex-col justify-between rounded-lg border border-[#0E0E0F]/14 dark:border-[#EDEDEA]/14 bg-[#F5F5F2] dark:bg-[#161618] p-5 md:p-6"
              >
                {/* Architectural precision corner ticks */}
                <span aria-hidden="true" className="pointer-events-none absolute top-2 left-2.5 text-[10px] font-mono leading-none text-[#0E0E0F]/22 dark:text-[#EDEDEA]/22 group-hover/spot:text-[#E82C20] transition-colors select-none">+</span>
                <span aria-hidden="true" className="pointer-events-none absolute top-2 right-2.5 text-[10px] font-mono leading-none text-[#0E0E0F]/22 dark:text-[#EDEDEA]/22 group-hover/spot:text-[#E82C20] transition-colors select-none">+</span>
                <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2.5 text-[10px] font-mono leading-none text-[#0E0E0F]/22 dark:text-[#EDEDEA]/22 group-hover/spot:text-[#E82C20] transition-colors select-none">+</span>
                <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2.5 text-[10px] font-mono leading-none text-[#0E0E0F]/22 dark:text-[#EDEDEA]/22 group-hover/spot:text-[#E82C20] transition-colors select-none">+</span>
                <div
                  className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                  style={{
                    opacity: spotlightSheen.active ? 1 : 0,
                    background: `radial-gradient(240px circle at ${spotlightSheen.x}% ${spotlightSheen.y}%, rgba(232, 44, 32, 0.08), transparent 72%)`,
                  }}
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="flex items-center justify-between gap-3 mb-3.5">
                    <span className="text-xs font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F]">
                      Flagship Case Studies
                    </span>
                    <span className="text-xs font-mono text-[#525256] dark:text-[#A1A1A6] tabular-nums">
                      0{spotlightProjects.findIndex((p) => p.id === activeSpotlight.id) + 1} / 0{spotlightProjects.length}
                    </span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Flagship projects"
                    className="flex flex-wrap items-center justify-between gap-0.5 p-1 rounded-md bg-[#EDEDEA] dark:bg-[#0E0E0F] border border-[#0E0E0F]/8 dark:border-[#EDEDEA]/8 mb-3.5"
                  >
                    {spotlightProjects.map((project) => {
                      const active = project.id === activeSpotlight.id;
                      return (
                        <button
                          key={project.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSpotlightId(project.id as (typeof SPOTLIGHT_IDS)[number])}
                          className={`relative px-1.5 py-1 text-[11px] font-mono font-medium rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20] ${
                            active
                              ? 'text-[#EDEDEA] dark:text-[#0E0E0F]'
                              : 'text-[#525256] dark:text-[#A1A1A6] hover:text-[#0E0E0F] dark:hover:text-[#EDEDEA]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="hero-spotlight-pill"
                              transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                              className="absolute inset-0 rounded bg-[#0E0E0F] dark:bg-[#EDEDEA]"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10">{project.title}</span>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSpotlight.id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="text-xs font-mono text-[#525256] dark:text-[#A1A1A6] mb-1 truncate">
                        {activeSpotlight.role} · {activeSpotlight.context}
                      </div>
                      <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E0E0F] dark:text-[#EDEDEA]">
                        {activeSpotlight.title}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#434347] dark:text-[#B4B4B9]">
                        {activeSpotlight.oneLiner}
                      </p>

                      {activeSpotlight.benchmarks && activeSpotlight.benchmarks.length > 0 && (
                        <div className="mt-4 grid grid-cols-3 gap-3 border-t border-b border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 py-3">
                          {activeSpotlight.benchmarks.slice(0, 3).map((metric) => (
                            <div key={metric.label}>
                              <div className="font-mono text-base font-semibold text-[#E82C20] dark:text-[#FF3B2F] tabular-nums">
                                {metric.value}
                              </div>
                              <div className="text-[11px] leading-tight text-[#525256] dark:text-[#A1A1A6]">
                                {metric.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="relative mt-4 pt-3.5 border-t border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 overflow-hidden">
                    {activeSpotlight.stack
                      .filter((item) => Boolean(TechLogo({ name: item })))
                      .slice(0, 5)
                      .map((tech) => (
                        <span
                          key={tech}
                          title={tech}
                          className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#0E0E0F]/10 dark:border-[#EDEDEA]/12 bg-[#EDEDEA] dark:bg-[#0E0E0F] shrink-0"
                        >
                          <TechLogo name={tech} className="h-3.5 w-3.5" />
                        </span>
                      ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(activeSpotlight)}
                    className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
                  >
                    <span>Inspect Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            <div className="soft-card rounded-lg border border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12 bg-[#F5F5F2] dark:bg-[#161618] px-4 py-3">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="text-[11px] font-mono font-medium text-[#525256] dark:text-[#A1A1A6] whitespace-nowrap">
                  Experience &amp; Affiliations
                </span>
                <span className="text-[11px] font-mono text-[#525256] dark:text-[#8E8E93] whitespace-nowrap">
                  2025 – Present
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {(
                  [
                    {
                      key: 'infosys',
                      href: '#experience',
                      label: 'Infosys Springboard experience',
                      logo: <InfosysLogo className="h-4.5 w-11" />,
                    },
                    {
                      key: 'ropar',
                      href: '#experience',
                      label: 'VLED Lab, IIT Ropar experience',
                      logo: <IITRoparLogo className="h-5 w-5" />,
                    },
                    {
                      key: 'google',
                      href: '#communities',
                      label: 'Google Gemini Student Ambassador',
                      logo: <GoogleLogo className="h-4.5 w-4.5" />,
                    },
                    {
                      key: 'nvidia',
                      href: '#milestones',
                      label: 'NVIDIA 6G Program',
                      logo: <NvidiaLogo className="h-4.5 w-4.5" />,
                    },
                    {
                      key: 'osc',
                      href: '#communities',
                      label: 'Open Source Connect 2026',
                      logo: <OpenSourceConnectLogo className="h-4.5 w-4.5" />,
                    },
                  ] as const
                ).map((item) => {
                  const tip = AFFILIATION_TOOLTIPS[item.key];
                  const isTipOpen = hoveredAffiliation === item.key;
                  return (
                    <div
                      key={item.key}
                      className="relative"
                      onMouseEnter={() => setHoveredAffiliation(item.key)}
                      onMouseLeave={() => setHoveredAffiliation(null)}
                      onFocus={() => setHoveredAffiliation(item.key)}
                      onBlur={() => setHoveredAffiliation(null)}
                    >
                      <a
                        href={item.href}
                        aria-label={item.label}
                        className="flex h-9 items-center justify-center rounded border border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 bg-[#EDEDEA] dark:bg-[#0E0E0F] px-1 text-[#0E0E0F] dark:text-[#EDEDEA] hover:border-[#E82C20] dark:hover:border-[#FF3B2F] hover:-translate-y-0.5 transition-all"
                      >
                        {item.logo}
                      </a>
                      <AnimatePresence>
                        {isTipOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 4, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 3, scale: 0.96 }}
                            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                            className="pointer-events-none hidden sm:block absolute left-1/2 -translate-x-1/2 bottom-full mb-2 z-30 whitespace-nowrap rounded-lg border border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#0E0E0F] dark:bg-[#F5F5F2] text-[#EDEDEA] dark:text-[#0E0E0F] px-2.5 py-1.5 text-[11px] font-mono shadow-lg"
                          >
                            <span className="font-semibold">{tip.org}</span>{' '}
                            <span className="opacity-70">· {tip.role}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 border-t border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 divide-y lg:divide-y-0 lg:divide-x divide-dashed divide-[#0E0E0F]/15 dark:divide-[#EDEDEA]/15">
          {KEY_PROOF_METRICS.map((metric) => (
            <div key={metric.label} className="py-4 px-5 first:pl-0 last:pr-0">
              <div className="font-display text-2xl md:text-[26px] font-bold tracking-tight text-[#0E0E0F] dark:text-[#EDEDEA] tabular-nums">
                {metric.value}
              </div>
              <div className="mt-0.5 text-xs md:text-[13px] text-[#525256] dark:text-[#A1A1A6]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
        </div>
      </MobileRailFrame>

      {/* StreetStrip: Desktop architectural ribbon framed seamlessly inside the dashed vertical rails */}
      <div className="hidden md:block border-t border-b border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15">
        <div
          aria-label="Engineering coordinates strip"
          className="street-strip mx-auto max-w-[1240px] border-x border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#0E0E0F] dark:bg-[#161618] text-[#EDEDEA] overflow-hidden select-none"
        >
          <div className="street-track py-2.5 text-[11px] font-mono tracking-[0.06em]">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center shrink-0">
                {STREET_STRIP_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="inline-flex items-center whitespace-nowrap">
                    <span className="px-4">{item}</span>
                    <span className="text-[#E82C20] dark:text-[#FF3B2F] font-bold" aria-hidden="true">
                      /
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
