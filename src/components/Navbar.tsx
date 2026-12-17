import { ArrowUp, ArrowUpRight, Menu, Search, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { BrandLockup, BrandMark } from './BrandMark';
import { computeScrollPercent, shouldMinimizeNavbar } from '../utils/scrollDock';

const TOP_LINKS = [
  { id: 'experience', label: 'Journey', href: '#experience' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'stack', label: 'Stack', href: '#stack' },
  { id: 'about', label: 'Notes', href: '#about' },
  { id: 'contact', label: 'Connect', href: '#contact' },
] as const;

const NAV_ITEMS = [
  { id: 'experience', num: '01', label: 'Journey', meta: 'Internships & Roles', href: '#experience' },
  { id: 'work', num: '02', label: 'Work', meta: '10 Systems & Demos', href: '#work' },
  { id: 'stack', num: '03', label: 'Stack', meta: 'Tools & Infrastructure', href: '#stack' },
  { id: 'research', num: '04', label: 'Research', meta: 'Active Notes · 2 Tracks', href: '#research' },
  { id: 'highlights', num: '05', label: 'Highlights', meta: 'Wins, Certificates & Proof', href: '#highlights' },
  { id: 'milestones', num: '06', label: 'Milestones', meta: '12 Honors & Programs', href: '#milestones' },
  { id: 'communities', num: '07', label: 'Communities', meta: 'Ambassadorships & Open Source', href: '#communities' },
  { id: 'academics', num: '08', label: 'Academics', meta: 'JSPM RSCOE & Personal', href: '#academics' },
  { id: 'about', num: '09', label: 'Off the Clock', meta: 'Photos, Clock & Writing', href: '#about' },
  { id: 'contact', num: '10', label: 'Connect', meta: 'Email & Direct Profiles', href: '#contact' },
] as const;

function updatePointerCoords(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}%`);
  e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}%`);
}

interface NavbarProps {
  onOpenCommandPalette?: () => void;
  onBottomSheetChange?: (open: boolean) => void;
}

export function Navbar({ onOpenCommandPalette, onBottomSheetChange }: NavbarProps = {}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [isMinimized, setIsMinimized] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.4,
    restDelta: 0.001,
  });

  useEffect(() => {
    onBottomSheetChange?.(mobileSheetOpen);
  }, [mobileSheetOpen, onBottomSheetChange]);

  useEffect(() => {
    let frameId = 0;

    const updateScrollState = () => {
      frameId = 0;
      const scrollY = window.scrollY;
      setIsMinimized(shouldMinimizeNavbar(scrollY));
      setScrollPercent(
        computeScrollPercent(
          scrollY,
          document.documentElement.scrollHeight,
          window.innerHeight,
        ),
      );

      if (window.innerWidth >= 768) {
        setMobileSheetOpen(false);
      }

      const offsetTop = 160;
      let current = '';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offsetTop) {
          current = item.id;
        }
      }

      setActiveSection(current);
    };

    const handleScroll = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  useEffect(() => {
    if (!menuOpen && !mobileSheetOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setMobileSheetOpen(false);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (menuOpen && headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [menuOpen, mobileSheetOpen]);

  const activeItem = NAV_ITEMS.find((item) => item.id === activeSection);
  const topActiveId = TOP_LINKS.some((l) => l.id === activeSection) ? activeSection : '';

  return (
    <>
      <header
        ref={headerRef}
        className="hidden md:block sticky top-3 z-40 px-4 pointer-events-none"
      >
      <AnimatePresence mode="wait" initial={false}>
        {isMinimized ? (
          /* Minimized Compact Corner Dock on Scroll */
          <motion.div
            key="minimized-dock"
            data-testid="nav-minimized-dock"
            onMouseMove={updatePointerCoords}
            initial={{ opacity: 0, y: -8, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            className="group/dock pointer-events-auto relative ml-auto w-fit rounded-full border border-[#0E0E0F]/16 dark:border-[#EDEDEA]/18 bg-[#F5F5F2]/88 dark:bg-[#141416]/90 backdrop-blur-xl backdrop-saturate-150 shadow-[0_12px_30px_-10px_rgba(14,14,15,0.22),inset_0_1px_0_rgba(255,255,255,0.72)] dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.14)] overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="glass-shine-surface pointer-events-none absolute inset-0 opacity-0 group-hover/dock:opacity-100 transition-opacity duration-200"
            />
            <div
              aria-hidden="true"
              className="glass-shine-border pointer-events-none absolute inset-0 rounded-full opacity-0 group-hover/dock:opacity-100 transition-opacity duration-200"
            />

            <div className="relative z-10 flex h-9 items-center gap-1.5 px-2">
              <a
                href="#top"
                onClick={() => setMenuOpen(false)}
                aria-label="Scroll to top"
                className="inline-flex h-6 w-7 items-center justify-center text-[#0E0E0F] dark:text-[#EDEDEA] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
              >
                <BrandMark className="h-[18px] w-auto" />
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Open section index"
                title={activeItem ? `${activeItem.num} · ${activeItem.label}` : 'Overview'}
                className="inline-flex h-7 items-center gap-1.5 rounded-full px-1.5 text-[11px] font-mono text-[#434347] dark:text-[#B4B4B9] hover:text-[#0E0E0F] dark:hover:text-[#EDEDEA] transition-colors whitespace-nowrap min-w-0"
              >
                <span className="text-[#E82C20] dark:text-[#FF3B2F] font-semibold tabular-nums">
                  {activeItem ? activeItem.num : '00'}
                </span>
                <span aria-hidden="true" className="opacity-30">/</span>
                <span className="font-medium text-[#0E0E0F] dark:text-[#EDEDEA] truncate max-w-[78px]">
                  {activeItem ? activeItem.label : 'Overview'}
                </span>
                <span aria-hidden="true" className="opacity-30">·</span>
                <span className="tabular-nums text-[#525256] dark:text-[#A1A1A6]">
                  {scrollPercent}%
                </span>
              </button>

              <div className="flex items-center gap-1 shrink-0">
                {onOpenCommandPalette && (
                  <button
                    type="button"
                    data-testid="command-palette-trigger"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenCommandPalette();
                    }}
                    aria-label="Open command palette (Cmd+K)"
                    title="Quick jump (⌘K)"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#0E0E0F]/14 dark:border-[#EDEDEA]/16 bg-[#EDEDEA]/65 dark:bg-[#0E0E0F]/60 text-[#525256] dark:text-[#A1A1A6] hover:text-[#0E0E0F] dark:hover:text-[#EDEDEA] hover:border-[#E82C20]/60 dark:hover:border-[#FF3B2F]/60 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
                  >
                    <Search className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  data-testid="menu-toggle"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-label={menuOpen ? 'Minimize navigation menu' : 'Expand navigation menu'}
                  aria-expanded={menuOpen}
                  aria-controls="glass-menu-panel"
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-full border transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20] ${
                    menuOpen
                      ? 'border-[#E82C20] dark:border-[#FF3B2F] bg-[#E82C20]/12 text-[#E82C20] dark:text-[#FF3B2F]'
                      : 'border-[#0E0E0F]/14 dark:border-[#EDEDEA]/16 bg-[#EDEDEA]/65 dark:bg-[#0E0E0F]/60 text-[#0E0E0F] dark:text-[#EDEDEA] hover:border-[#E82C20]/60 dark:hover:border-[#FF3B2F]/60'
                  }`}
                >
                  {menuOpen ? (
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Menu className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>

                <a
                  href="#top"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Back to top"
                  title="Back to top"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0E0E0F] dark:bg-[#EDEDEA] text-[#EDEDEA] dark:text-[#0E0E0F] hover:bg-[#E82C20] dark:hover:bg-[#FF3B2F] dark:hover:text-white transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <motion.div
              aria-hidden="true"
              className="relative z-10 h-[2px] w-full origin-left bg-[#E82C20] dark:bg-[#FF3B2F]"
              style={{ scaleX }}
            />
          </motion.div>
        ) : (
          /* Expanded 3-Zone Editorial Bar at Top of Page */
          <motion.div
            key="expanded-dock"
            data-testid="nav-glass-dock"
            onMouseMove={updatePointerCoords}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 36 }}
            className="group/dock pointer-events-auto relative mx-auto max-w-[960px] rounded-2xl border border-[#0E0E0F]/14 dark:border-[#EDEDEA]/16 bg-[#F5F5F2]/75 dark:bg-[#141416]/76 backdrop-blur-xl backdrop-saturate-150 shadow-[0_10px_30px_-10px_rgba(14,14,15,0.14),inset_0_1px_0_rgba(255,255,255,0.72)] dark:shadow-[0_14px_36px_-10px_rgba(0,0,0,0.74),inset_0_1px_0_rgba(255,255,255,0.12)] overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="glass-shine-surface pointer-events-none absolute inset-0 opacity-0 group-hover/dock:opacity-100 transition-opacity duration-200"
            />
            <div
              aria-hidden="true"
              className="glass-shine-border pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover/dock:opacity-100 transition-opacity duration-200"
            />

            <div className="relative z-10 flex h-12 items-center justify-between gap-4 px-3.5 md:px-4">
              {/* Zone 1: Clean Brand Wordmark */}
              <a
                href="#top"
                onClick={() => setMenuOpen(false)}
                aria-label={`${PROFILE.displayName}, back to top`}
                className="inline-flex items-center text-[#0E0E0F] dark:text-[#EDEDEA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E82C20]"
              >
                <BrandLockup markClassName="h-[26px] w-auto" />
              </a>

              {/* Zone 2: Single-line Architectural Nav Links */}
              <nav
                aria-label="Primary quick navigation"
                className="hidden md:flex items-center gap-6"
              >
                {TOP_LINKS.map((link) => {
                  const isActive = topActiveId === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      className={`relative py-1 text-xs font-mono font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'text-[#0E0E0F] dark:text-[#EDEDEA]'
                          : 'text-[#525256] dark:text-[#A1A1A6] hover:text-[#0E0E0F] dark:hover:text-[#EDEDEA]'
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-underline"
                          transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                          className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#E82C20] dark:bg-[#FF3B2F]"
                        />
                      )}
                    </a>
                  );
                })}
              </nav>

              {/* Zone 3: Quick Search + Primary Action (Menu on small viewports) */}
              <div className="flex items-center gap-2 shrink-0">
                {onOpenCommandPalette && (
                  <button
                    type="button"
                    data-testid="command-palette-trigger"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenCommandPalette();
                    }}
                    aria-label="Open command palette (Cmd+K)"
                    title="Quick jump (⌘K)"
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#0E0E0F]/14 dark:border-[#EDEDEA]/16 bg-[#EDEDEA]/55 dark:bg-[#0E0E0F]/45 px-2.5 py-1.5 text-[11px] font-mono font-medium text-[#525256] dark:text-[#A1A1A6] hover:text-[#0E0E0F] dark:hover:text-[#EDEDEA] hover:border-[#E82C20]/60 dark:hover:border-[#FF3B2F]/60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
                  >
                    <Search className="h-3 w-3" aria-hidden="true" />
                    <span>⌘K</span>
                  </button>
                )}

                <button
                  type="button"
                  data-testid="menu-toggle"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-label={menuOpen ? 'Minimize navigation menu' : 'Expand navigation menu'}
                  aria-expanded={menuOpen}
                  aria-controls="glass-menu-panel"
                  className={`md:hidden inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-mono font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20] ${
                    menuOpen
                      ? 'border-[#E82C20] dark:border-[#FF3B2F] bg-[#E82C20]/10 dark:bg-[#FF3B2F]/15 text-[#E82C20] dark:text-[#FF3B2F]'
                      : 'border-[#0E0E0F]/14 dark:border-[#EDEDEA]/16 bg-[#EDEDEA]/55 dark:bg-[#0E0E0F]/45 text-[#0E0E0F] dark:text-[#EDEDEA]'
                  }`}
                >
                  {menuOpen ? (
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Menu className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{menuOpen ? 'Close' : 'Menu'}</span>
                </button>

                <a
                  href={PROFILE.links.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-[#0E0E0F]/14 dark:border-[#EDEDEA]/16 px-2.5 py-1.5 text-[11px] font-mono font-medium text-[#0E0E0F] dark:text-[#EDEDEA] hover:border-[#E82C20]/60 dark:hover:border-[#FF3B2F]/60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
                >
                  Resume
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center rounded-lg bg-[#0E0E0F] dark:bg-[#EDEDEA] px-3.5 py-1.5 text-[11px] font-mono font-semibold text-[#EDEDEA] dark:text-[#0E0E0F] hover:bg-[#E82C20] dark:hover:bg-[#FF3B2F] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
                >
                  Say hello
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expandable Frosted Glassmorphic Index Panel (accessible via Minimized Pill or Mobile Menu) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="glass-menu-panel"
            data-testid="menu-panel"
            onMouseMove={updatePointerCoords}
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.985 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className={`group/panel pointer-events-auto relative mt-2.5 rounded-2xl border border-[#0E0E0F]/14 dark:border-[#EDEDEA]/16 bg-[#F5F5F2]/92 dark:bg-[#141416]/94 backdrop-blur-xl backdrop-saturate-150 shadow-[0_24px_56px_-14px_rgba(14,14,15,0.24),inset_0_1px_0_rgba(255,255,255,0.72)] dark:shadow-[0_28px_60px_-14px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(255,255,255,0.14)] overflow-hidden ${
              isMinimized ? 'ml-auto max-w-[540px]' : 'mx-auto max-w-[680px]'
            }`}
          >
            <div
              aria-hidden="true"
              className="glass-shine-surface pointer-events-none absolute inset-0 opacity-0 group-hover/panel:opacity-100 transition-opacity duration-200"
            />
            <div
              aria-hidden="true"
              className="glass-shine-border pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover/panel:opacity-100 transition-opacity duration-200"
            />

            <div className="relative z-10 p-4 md:p-5 space-y-3">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#525256] dark:text-[#A1A1A6] px-1">
                <span>Portfolio Index · 01–09</span>
                <span>Esc or click outside to minimize</span>
              </div>

              <nav
                aria-label="Primary navigation"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`group/item flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20] ${
                        isActive
                          ? 'border-[#E82C20]/60 dark:border-[#FF3B2F]/60 bg-[#E82C20]/8 dark:bg-[#FF3B2F]/12'
                          : 'border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 bg-[#EDEDEA]/42 dark:bg-[#0E0E0F]/38 hover:border-[#E82C20]/45 dark:hover:border-[#FF3B2F]/45 hover:bg-[#FFFFFF]/70 dark:hover:bg-[#1E1E22]/75'
                      }`}
                    >
                      <div className="flex items-baseline gap-2 min-w-0">
                        <span
                          className={`font-mono text-[11px] font-semibold shrink-0 ${
                            isActive
                              ? 'text-[#E82C20] dark:text-[#FF3B2F]'
                              : 'text-[#737378] dark:text-[#8E8E93] group-hover/item:text-[#E82C20] dark:group-hover/item:text-[#FF3B2F]'
                          }`}
                        >
                          {item.num}
                        </span>
                        <div className="min-w-0">
                          <span className="block font-display text-sm font-bold text-[#0E0E0F] dark:text-[#EDEDEA] truncate">
                            {item.label}
                          </span>
                          <span className="block text-[10px] font-mono text-[#525256] dark:text-[#A1A1A6] truncate">
                            {item.meta}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-[#737378] dark:text-[#8E8E93] group-hover/item:text-[#E82C20] dark:group-hover/item:text-[#FF3B2F] group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-transform shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>

      {/* Mobile Only (< md): Thumb-Zone Bottom Command Capsule & Slide-Up Index Sheet */}
      <div className="md:hidden">
        <div
          data-testid="mobile-bottom-dock"
          className="fixed bottom-3 inset-x-4 z-40 mx-auto max-w-[390px] rounded-full border border-[#0E0E0F]/18 dark:border-[#EDEDEA]/18 bg-[#F5F5F2] dark:bg-[#141416] shadow-[0_14px_34px_-10px_rgba(14,14,15,0.28),inset_0_1px_0_rgba(255,255,255,0.72)] dark:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)] overflow-hidden"
        >
          <div className="flex h-12 items-center justify-between gap-1 px-1.5">
            <a
              href="#top"
              onClick={() => setMobileSheetOpen(false)}
              aria-label="Scroll to top"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full shrink-0 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
            >
              <BrandMark className="h-[22px] w-auto text-[#0E0E0F] dark:text-[#EDEDEA]" />
            </a>

            <button
              type="button"
              data-testid="mobile-index-trigger"
              onClick={() => setMobileSheetOpen((prev) => !prev)}
              aria-label="Open section index sheet"
              aria-expanded={mobileSheetOpen}
              aria-controls="mobile-index-sheet"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full px-2 text-[11px] font-mono text-[#434347] dark:text-[#B4B4B9] active:bg-[#0E0E0F]/6 dark:active:bg-[#EDEDEA]/8 transition-colors whitespace-nowrap min-w-0 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#E82C20]"
            >
              <span className="text-[#E82C20] dark:text-[#FF3B2F] font-semibold tabular-nums">
                {activeItem ? activeItem.num : '00'}
              </span>
              <span aria-hidden="true" className="opacity-35">/</span>
              <span className="font-medium text-[#0E0E0F] dark:text-[#EDEDEA] truncate max-w-[105px]">
                {activeItem ? activeItem.label : 'Overview'}
              </span>
              <span aria-hidden="true" className="opacity-35">·</span>
              <span className="tabular-nums text-[#737378] dark:text-[#8E8E93]">
                {scrollPercent}%
              </span>
            </button>

            <div className="flex items-center gap-0.5 shrink-0">
              {onOpenCommandPalette && (
                <button
                  type="button"
                  data-testid="mobile-command-trigger"
                  onClick={() => {
                    setMobileSheetOpen(false);
                    onOpenCommandPalette();
                  }}
                  aria-label="Open quick search"
                  className="inline-flex h-11 w-10 items-center justify-center rounded-full text-[#525256] dark:text-[#A1A1A6] hover:text-[#0E0E0F] dark:hover:text-[#EDEDEA] active:scale-95 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                data-testid="mobile-sheet-toggle"
                onClick={() => setMobileSheetOpen((prev) => !prev)}
                aria-label={mobileSheetOpen ? 'Close section sheet' : 'Open section sheet'}
                aria-expanded={mobileSheetOpen}
                aria-controls="mobile-index-sheet"
                className={`inline-flex h-11 w-10 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20] ${
                  mobileSheetOpen
                    ? 'text-[#E82C20] dark:text-[#FF3B2F]'
                    : 'text-[#0E0E0F] dark:text-[#EDEDEA]'
                }`}
              >
                {mobileSheetOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <a
                href="#top"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="Back to top"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0E0E0F] dark:bg-[#EDEDEA] text-[#EDEDEA] dark:text-[#0E0E0F] hover:bg-[#E82C20] dark:hover:bg-[#FF3B2F] dark:hover:text-white transition-colors">
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>

          <motion.div
            aria-hidden="true"
            className="h-[2px] w-full origin-left bg-[#E82C20] dark:bg-[#FF3B2F]"
            style={{ scaleX }}
          />
        </div>

        <AnimatePresence>
          {mobileSheetOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                onClick={() => setMobileSheetOpen(false)}
                className="fixed inset-0 z-50 bg-black/55"
                aria-hidden="true"
              />

              <motion.div
                id="mobile-index-sheet"
                data-testid="mobile-bottom-sheet"
                role="dialog"
                aria-modal="true"
                aria-label="Portfolio sections index"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="fixed inset-x-0 bottom-0 z-50 rounded-t-2xl border-t border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#F5F5F2] dark:bg-[#141416] shadow-[0_-20px_50px_rgba(0,0,0,0.28)] max-h-[82vh] flex flex-col"
              >
                <div className="pt-2.5 pb-2 px-5 border-b border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10">
                  <div
                    aria-hidden="true"
                    className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-[#0E0E0F]/20 dark:bg-[#EDEDEA]/25"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#E82C20] dark:text-[#FF3B2F] font-semibold">
                        Portfolio Index · 01–09
                      </p>
                      <p className="text-xs font-mono text-[#525256] dark:text-[#A1A1A6] tabular-nums">
                        Scroll position: {scrollPercent}%
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMobileSheetOpen(false)}
                      aria-label="Close section index sheet"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0E0E0F]/14 dark:border-[#EDEDEA]/14 text-[#0E0E0F] dark:text-[#EDEDEA] hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <nav
                  aria-label="Mobile section index"
                  className="overflow-y-auto px-4 py-3 space-y-1.5"
                >
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileSheetOpen(false)}
                        className={`flex min-h-[48px] items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-colors ${
                          isActive
                            ? 'border-[#E82C20]/60 dark:border-[#FF3B2F]/60 bg-[#E82C20]/8 dark:bg-[#FF3B2F]/12'
                            : 'border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 bg-[#EDEDEA]/50 dark:bg-[#0E0E0F]/50'
                        }`}
                      >
                        <div className="flex items-baseline gap-3 min-w-0">
                          <span
                            className={`font-mono text-xs font-semibold shrink-0 tabular-nums ${
                              isActive
                                ? 'text-[#E82C20] dark:text-[#FF3B2F]'
                                : 'text-[#737378] dark:text-[#8E8E93]'
                            }`}
                          >
                            {item.num}
                          </span>
                          <div className="min-w-0">
                            <span className="block font-display text-sm font-bold text-[#0E0E0F] dark:text-[#EDEDEA] truncate">
                              {item.label}
                            </span>
                            <span className="block text-[11px] font-mono text-[#525256] dark:text-[#A1A1A6] truncate">
                              {item.meta}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 text-[#737378] dark:text-[#8E8E93] shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}
                </nav>

                <div className="px-4 pt-3 pb-5 border-t border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 flex items-center justify-between gap-2.5">
                  {onOpenCommandPalette && (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileSheetOpen(false);
                        onOpenCommandPalette();
                      }}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#EDEDEA] dark:bg-[#0E0E0F] px-3.5 text-xs font-mono font-semibold text-[#0E0E0F] dark:text-[#EDEDEA]"
                    >
                      <Search className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Search (⌘K)</span>
                    </button>
                  )}

                  <a
                    href="#contact"
                    onClick={() => setMobileSheetOpen(false)}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[#0E0E0F] dark:bg-[#EDEDEA] px-4 text-xs font-mono font-semibold text-[#EDEDEA] dark:text-[#0E0E0F]"
                  >
                    Say hello
                  </a>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
