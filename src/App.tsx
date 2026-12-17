/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { BrandMark } from './components/BrandMark';
import { DarkAtmosphere } from './components/DarkAtmosphere';
import { HeroSection } from './components/HeroSection';
import { HighlightsArchivePage } from './components/HighlightsArchivePage';
import { HighlightsSection } from './components/HighlightsSection';
import { MilestonesAndCommunitiesSection } from './components/MilestonesAndCommunitiesSection';
import { MobileRailFrame } from './components/MobileRailFrame';
import { Navbar } from './components/Navbar';
import { PixelCursorTrail } from './components/PixelCursorTrail';
import { PixelGround } from './components/PixelGround';
import { SectionRail } from './components/SectionRail';
import { PersonalAndContactSection } from './components/PersonalAndContactSection';
import { ProfessionalJourneySection } from './components/ProfessionalJourneySection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResearchAndMethodSection } from './components/ResearchAndMethodSection';
import { TechStackSection } from './components/TechStackSection';
import {
  PROFILE,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolio';
import { getAdjacentProject } from './utils/projectFilter';
import {
  NAVBAR_SCROLL_OFFSET,
  resolveAnchorTargetId,
  smoothScrollEaseOut,
} from './utils/smoothScroll';

// Overlays are not needed for first paint, so they load as separate chunks.
const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette })),
);
const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal })),
);

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') {
      return 'light';
    }
    const saved = window.localStorage.getItem('lr-portfolio-theme-v2');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const lenisRef = useRef<Lenis | null>(null);
  const pendingSectionRef = useRef<string | null>(null);
  const [route, setRoute] = useState<string>(() =>
    typeof window === 'undefined' ? '/' : window.location.pathname.replace(/\/+$/, '') || '/',
  );
  useEffect(() => {
    const handlePopState = () => {
      setRoute(window.location.pathname.replace(/\/+$/, '') || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);
  const navigate = (to: string) => {
    window.history.pushState({}, '', to);
    setRoute(to.replace(/\/+$/, '') || '/');
  };
  // After a route change: land on a pending section, or at the top of the new page.
  useEffect(() => {
    const pending = pendingSectionRef.current;
    pendingSectionRef.current = null;
    const timer = window.setTimeout(() => {
      const target = pending ? document.getElementById(pending) : null;
      if (target && lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: NAVBAR_SCROLL_OFFSET, immediate: true });
      } else if (target) {
        target.scrollIntoView();
      } else if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }, 50);
    return () => window.clearTimeout(timer);
  }, [route]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('lr-portfolio-theme-v2', theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.095,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      allowNestedScroll: true,
      anchors: {
        offset: NAVBAR_SCROLL_OFFSET,
        duration: 0.85,
        easing: smoothScrollEaseOut,
      },
    });

    lenisRef.current = lenis;

    const handleHashClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      const anchor = (event.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!anchor) return;
      const targetId = resolveAnchorTargetId(anchor.getAttribute('href'));
      if (!targetId) return;

      if (targetId === 'top') {
        event.preventDefault();
        lenis.scrollTo(0, { duration: 0.85, easing: smoothScrollEaseOut });
        return;
      }

      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        event.preventDefault();
        lenis.scrollTo(targetEl, {
          offset: NAVBAR_SCROLL_OFFSET,
          duration: 0.85,
          easing: smoothScrollEaseOut,
        });
      }
    };

    document.addEventListener('click', handleHashClick);

    return () => {
      document.removeEventListener('click', handleHashClick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const handleCommandShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleCommandShortcut);
    return () => window.removeEventListener('keydown', handleCommandShortcut);
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (selectedProject || commandOpen || mobileSheetOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [selectedProject, commandOpen, mobileSheetOpen]);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) {
      // On the highlights archive the home sections are not mounted: go home first.
      if (route !== '/') {
        pendingSectionRef.current = sectionId;
        navigate('/');
      }
      return;
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: NAVBAR_SCROLL_OFFSET,
        duration: 0.85,
        easing: smoothScrollEaseOut,
      });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSelectSkill = (skill: string) => {
    setActiveCategory('all');
    setSearchQuery(skill);
    const workSection = document.getElementById('work');
    if (lenisRef.current && workSection) {
      lenisRef.current.scrollTo(workSection, {
        offset: NAVBAR_SCROLL_OFFSET,
        duration: 0.85,
        easing: smoothScrollEaseOut,
      });
    } else {
      workSection?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateProject = (direction: 'prev' | 'next') => {
    if (!selectedProject) {
      return;
    }
    const nextProject = getAdjacentProject(PROJECTS, selectedProject.id, direction);
    if (nextProject) {
      setSelectedProject(nextProject);
    }
  };

  const overlays = (
      <Suspense fallback={null}>
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNavigate={handleNavigateProject}
        />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigateSection={scrollToSection}
          onSelectProject={setSelectedProject}
        />
      </Suspense>
  );
  if (route === '/highlights') {
    return (
      <MotionConfig reducedMotion="user">
        <HighlightsArchivePage
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommandPalette={() => setCommandOpen(true)}
          onBackToHighlights={() => scrollToSection('highlights')}
        />
        {overlays}
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <DarkAtmosphere enabled={theme === 'dark'} />
      <PixelCursorTrail enabled={theme === 'light'} />
      <div className="page-grid min-h-screen overflow-x-clip bg-[#EDEDEA] text-[#0E0E0F] dark:bg-[#0E0E0F] dark:text-[#EDEDEA] transition-colors duration-200">
        <Navbar
          onOpenCommandPalette={() => setCommandOpen(true)}
          onBottomSheetChange={setMobileSheetOpen}
        />
        <SectionRail />

        <main>
          <HeroSection
            theme={theme}
            onToggleTheme={toggleTheme}
            onSelectProject={setSelectedProject}
            onOpenCommandPalette={() => setCommandOpen(true)}
          />
        <ProfessionalJourneySection />
        <ProjectsSection
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
          searchQuery={searchQuery}
          onChangeSearchQuery={setSearchQuery}
          onSelectProject={setSelectedProject}
        />
        <TechStackSection onSelectSkill={handleSelectSkill} />
        <ResearchAndMethodSection />
        <HighlightsSection onOpenArchive={() => navigate('/highlights')} />
        <MilestonesAndCommunitiesSection />
        <PersonalAndContactSection />
      </main>

      {theme === 'light' && <PixelGround />}
      <footer className="border-t border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#EDEDEA] dark:bg-[#0E0E0F]">
        <MobileRailFrame topCrosshairs={false} className="pt-6 pb-24 md:py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 text-[11px] font-mono text-[#737378] dark:text-[#8E8E93]">
            <span className="inline-flex items-center gap-2.5">
              <BrandMark className="h-4 w-auto text-[#0E0E0F] dark:text-[#EDEDEA]" />
              <span className="text-[#0E0E0F] dark:text-[#EDEDEA]">© 2026 {PROFILE.displayName}</span>
              {' · '}
              {PROFILE.location}
            </span>

            <nav aria-label="Profiles" className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {(
                [
                  ['GitHub', PROFILE.links.github],
                  ['LinkedIn', PROFILE.links.linkedin],
                  ['Codolio', PROFILE.links.codolio],
                  ['Hugging Face', PROFILE.links.huggingface],
                  ['Google Dev', PROFILE.links.googleDev],
                  ['Medium', PROFILE.links.medium],
                  ['X', PROFILE.links.x],
                ] as const
              ).map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#E82C20] dark:hover:text-[#FF3B2F] transition-colors"
                >
                  {label}
                </a>
              ))}
              <a href="#top" className="text-[#0E0E0F] dark:text-[#EDEDEA] hover:text-[#E82C20] dark:hover:text-[#FF3B2F] transition-colors">
                Top ↑
              </a>
            </nav>
          </div>
        </MobileRailFrame>
      </footer>

      {overlays}
    </div>
    </MotionConfig>
  );
}
