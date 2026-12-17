import { ArrowUpRight, ChevronDown, ChevronUp, Lock, Pin, Play, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { lazy, Suspense, useMemo, useState } from 'react';
import {
  OTHER_BUILDS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { getMobileProjectStatus } from '../utils/mobileLayout';
import { countProjectsByCategory, filterProjects, PROJECT_CATEGORIES } from '../utils/projectFilter';
import { getLocalVideoSrc, getYouTubeId } from '../utils/youtube';
import { PayKavachLogo, TechLogo } from './BrandLogos';
import { MobileRailFrame } from './MobileRailFrame';
import { ProjectVisual } from './ProjectVisual';
import { ScrollReveal } from './ScrollReveal';

const VideoLightbox = lazy(() =>
  import('./VideoLightbox').then((m) => ({ default: m.VideoLightbox })),
);

/** Cards per desktop row, and the cards shown on phones before "View all". */
const CARDS_PER_ROW = 4;
const MOBILE_VISIBLE_COUNT = 4;

interface ProjectsSectionProps {
  activeCategory: ProjectCategory;
  onChangeCategory: (category: ProjectCategory) => void;
  searchQuery: string;
  onChangeSearchQuery: (query: string) => void;
  onSelectProject: (project: ProjectItem) => void;
}

function chunkRows<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) rows.push(items.slice(i, i + size));
  return rows;
}

function StatusPill({ project }: { project: ProjectItem }) {
  const status = getMobileProjectStatus(project);
  const dot =
    status.tone === 'live'
      ? 'bg-[#16A34A] dark:bg-[#22C55E]'
      : status.tone === 'shipped'
        ? 'bg-[#0E0E0F] dark:bg-[#EDEDEA]'
        : 'bg-[#F59E0B]';
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#0E0E0F]/14 bg-[#E9E9E4] px-2 py-0.5 font-mono text-[10.5px] text-[#0E0E0F] dark:border-[#EDEDEA]/14 dark:bg-[#17171B] dark:text-[#EDEDEA]">
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      <span>{status.label}</span>
    </span>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  pinned: boolean;
  onSelectProject: (project: ProjectItem) => void;
  onPlayVideo: (project: ProjectItem) => void;
}

function ProjectCard({ project, pinned, onSelectProject, onPlayVideo }: ProjectCardProps) {
  const videoId = getYouTubeId(project.video) ?? getLocalVideoSrc(project.video);
  const open = () => onSelectProject(project);
  const logos = project.stack.filter((item) => Boolean(TechLogo({ name: item }))).slice(0, 6);
  // The same hover treatment shows on every card; it says "Play video" only when a link exists.
  const actionLabel = videoId ? 'Play video' : 'View project';

  return (
    <article className="flex h-full min-w-0 flex-col" data-testid={`project-card-${project.id}`}>
      {/* Preview frame: the screenshot (or diagram) sits as a window bleeding off the bottom.
          On hover a sunburst fades in behind it, the window settles back slightly, and a
          label and round button appear. */}
      <div className="group/media relative">
        <div className="soft-card soft-card-hover relative aspect-[16/11] overflow-hidden rounded-2xl border border-[#0E0E0F]/16 bg-[#E4E4DF] transition-colors hover:border-[#E82C20]/60 dark:border-[#EDEDEA]/12 dark:bg-[#0A0A0C] dark:hover:border-[#FF3B2F]/60">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-300 group-hover/media:opacity-100 group-has-[:focus-visible]/media:opacity-100"
          >
            <div className="sunburst" />
          </div>

          <div className="absolute inset-x-[7%] bottom-0 z-10 h-[82%] origin-bottom overflow-hidden rounded-t-xl border border-b-0 border-[#0E0E0F]/18 bg-white shadow-[0_8px_24px_-10px_rgba(14,14,15,0.4)] transition-transform duration-[380ms] ease-[cubic-bezier(0.34,1.4,0.64,1)] group-hover/media:scale-[0.94] group-has-[:focus-visible]/media:scale-[0.94] dark:border-[#EDEDEA]/14 dark:bg-[#141416]">
            <ProjectVisual project={project} />
          </div>

          <button
            type="button"
            onClick={videoId ? () => onPlayVideo(project) : open}
            aria-label={videoId ? `Play ${project.title} demo video` : `Open ${project.title} case study`}
            className="absolute inset-0 z-20 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#E82C20]"
          >
            <span className="pointer-events-none absolute inset-x-0 top-3 flex translate-y-[-6px] justify-center opacity-0 transition-all duration-300 group-hover/media:translate-y-0 group-hover/media:opacity-100 group-has-[:focus-visible]/media:translate-y-0 group-has-[:focus-visible]/media:opacity-100">
              <span className="rounded-full bg-[#0E0E0F] px-2.5 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#EDEDEA]">
                {actionLabel}
              </span>
            </span>
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover/media:opacity-100 group-has-[:focus-visible]/media:opacity-100">
              <span className="flex h-12 w-12 scale-90 items-center justify-center rounded-full bg-white text-[#0E0E0F] shadow-xl transition-transform duration-300 group-hover/media:scale-100 group-has-[:focus-visible]/media:scale-100">
                {videoId ? (
                  <Play className="h-[18px] w-[18px] translate-x-px fill-current" aria-hidden="true" />
                ) : (
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                )}
              </span>
            </span>
            {videoId && (
              <span className="pointer-events-none absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-[#0E0E0F]/85 px-2 py-0.5 font-mono text-[9.5px] text-[#EDEDEA] backdrop-blur transition-opacity duration-200 group-hover/media:opacity-0">
                <Play className="h-2 w-2 fill-current" aria-hidden="true" />
                Demo
              </span>
            )}
          </button>

          {pinned && (
            <span
              aria-label="Pinned project"
              className="pointer-events-none absolute right-2.5 top-2.5 z-30 inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#0E0E0F]/16 bg-[#F5F5F2]/90 text-[#525256] backdrop-blur transition-opacity duration-200 group-hover/media:opacity-0 dark:border-[#EDEDEA]/18 dark:bg-[#0E0E0F]/80 dark:text-[#A1A1A6]"
            >
              <Pin className="h-3 w-3" aria-hidden="true" />
            </span>
          )}
        </div>
      </div>

      {/* Title + status */}
      <div className="mt-3.5 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5">
          {project.id === 'paykavach' && <PayKavachLogo className="h-4 w-4 shrink-0" />}
          <h3 className="min-w-0 font-display text-[17px] font-bold tracking-tight text-[#0E0E0F] dark:text-[#EDEDEA]">
            <button
              type="button"
              onClick={open}
              className="block max-w-full truncate text-left transition-colors hover:text-[#E82C20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20] dark:hover:text-[#FF3B2F]"
            >
              {project.title}
            </button>
          </h3>
        </div>
        <StatusPill project={project} />
      </div>

      <p className="mt-0.5 truncate font-mono text-[10.5px] text-[#737378] dark:text-[#8E8E93]">
        {project.context}
      </p>
      <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-[#434347] dark:text-[#B4B4B9]">
        {project.oneLiner}
      </p>

      {/* Stack + link */}
      <div className="mt-auto flex items-end justify-between gap-2 pt-3.5">
        <div className="flex min-w-0 flex-wrap items-center gap-1">
          {logos.length > 0 ? (
            logos.map((tech) => (
              <span
                key={tech}
                title={tech}
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#0E0E0F]/10 bg-[#F5F5F2] dark:border-[#EDEDEA]/12 dark:bg-[#151518]"
              >
                <TechLogo name={tech} className="h-3 w-3" />
              </span>
            ))
          ) : (
            <span className="truncate font-mono text-[10.5px] text-[#525256] dark:text-[#A1A1A6]">
              {project.stack.slice(0, 3).join(' · ')}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={open}
          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-mono text-[11px] font-medium text-[#525256] transition-colors hover:text-[#E82C20] dark:text-[#A1A1A6] dark:hover:text-[#FF3B2F]"
        >
          {project.repoStatus && (
            <Lock className="h-3 w-3" aria-label="Private repository" />
          )}
          <span>View Project</span>
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
export function ProjectsSection({
  activeCategory,
  onChangeCategory,
  searchQuery,
  onChangeSearchQuery,
  onSelectProject,
}: ProjectsSectionProps) {
  const [showArchive, setShowArchive] = useState(false);
  const [mobileShowAll, setMobileShowAll] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [videoProject, setVideoProject] = useState<ProjectItem | null>(null);
  const counts = useMemo(() => countProjectsByCategory(PROJECTS), []);
  const filteredProjects = useMemo(
    () => filterProjects(PROJECTS, activeCategory, searchQuery),
    [activeCategory, searchQuery],
  );

  const hasFilters = activeCategory !== 'all' || searchQuery.trim().length > 0;

  // Flagship and "more" builds share one grid, in the order they are listed in the data.
  const gridProjects = hasFilters
    ? filteredProjects
    : filteredProjects.filter((p) => p.tier !== 'archive');
  const archiveProjects = hasFilters ? [] : filteredProjects.filter((p) => p.tier === 'archive');
  const rows = useMemo(() => chunkRows(gridProjects, CARDS_PER_ROW), [gridProjects]);
  const collapseOnMobile = !hasFilters && !mobileShowAll;

  return (
    <section
      id="work"
      className="relative border-b border-dashed border-[#0E0E0F]/15 bg-[#EDEDEA] dark:border-[#EDEDEA]/15 dark:bg-[#0E0E0F]"
    >
      <MobileRailFrame className="py-9 md:py-24">
        <ScrollReveal>
          {/* Mobile Only (< md): Clean "Projects" Heading + Compact Filter/Search Icon Toggle */}
          <div className="md:hidden flex items-center justify-between gap-3 mb-5">
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0E0E0F] dark:text-[#EDEDEA]">
              Projects
            </h2>
            <button
              type="button"
              data-testid="mobile-projects-filter-toggle"
              onClick={() => setMobileFilterOpen((prev) => !prev)}
              aria-expanded={mobileFilterOpen || hasFilters}
              aria-label="Toggle project search and category filters"
              className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-mono transition-colors ${
                mobileFilterOpen || hasFilters
                  ? 'border-[#E82C20] dark:border-[#FF3B2F] bg-[#E82C20]/10 dark:bg-[#FF3B2F]/12 text-[#E82C20] dark:text-[#FF3B2F]'
                  : 'border-[#0E0E0F]/14 dark:border-[#EDEDEA]/14 bg-[#F5F5F2] dark:bg-[#151518] text-[#525256] dark:text-[#A1A1A6]'
              }`}
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{hasFilters ? `Filtered (${filteredProjects.length})` : 'Filter'}</span>
            </button>
          </div>

          {/* Desktop Only (>= md): Editorial Section Header */}
          <div className="hidden md:flex md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F] mb-2">
                02. Project Showcase
              </p>
              <h2
                className="font-display text-[42px] font-bold tracking-[-0.03em] leading-[1.06] text-[#0E0E0F] dark:text-[#EDEDEA]"
                style={{ textWrap: 'balance' }}
              >
                Systems I <span className="font-jp italic font-semibold">Shipped</span>
              </h2>
              <p className="mt-2 text-sm md:text-base text-[#525256] dark:text-[#A1A1A6]">
                Open any card for the full case study. Known limits are published on every build.
              </p>
            </div>
            <span className="text-xs font-mono text-[#525256] dark:text-[#A1A1A6] tabular-nums shrink-0">
              {PROJECTS.length} builds · 5 flagship
            </span>
          </div>

          {/* Filter toolbar: category tabs + search in one framed row (always on desktop; toggleable on mobile) */}
          <div
            className={`${
              mobileFilterOpen || hasFilters ? 'flex' : 'hidden md:flex'
            } flex-col gap-2 rounded-xl border border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 bg-[#F5F5F2]/70 dark:bg-[#0A0A0B] p-1.5 mb-6 md:mb-10 lg:flex-row lg:items-center`}
          >
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {PROJECT_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onChangeCategory(cat.id)}
                    aria-pressed={isActive}
                    className={`relative inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20] ${
                      isActive
                        ? 'text-[#EDEDEA] dark:text-[#0E0E0F]'
                        : 'text-[#525256] dark:text-[#A1A1A6] hover:bg-[#0E0E0F]/[0.04] dark:hover:bg-[#EDEDEA]/[0.05] hover:text-[#0E0E0F] dark:hover:text-[#EDEDEA]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projects-filter-pill"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        className="absolute inset-0 rounded-lg bg-[#0E0E0F] dark:bg-[#EDEDEA]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                    <span
                      className={`relative z-10 font-mono text-[10px] tabular-nums ${
                        isActive ? 'text-[#EDEDEA]/60 dark:text-[#0E0E0F]/55' : 'text-[#737378] dark:text-[#6B6B72]'
                      }`}
                    >
                      {String(counts[cat.id]).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            <div aria-hidden="true" className="hidden h-6 w-px shrink-0 bg-[#0E0E0F]/10 dark:bg-[#EDEDEA]/10 lg:block" />

            <div className="flex items-center gap-2">
              <div className="relative flex-1 lg:w-64 lg:flex-none">
                <label htmlFor="project-search" className="sr-only">
                  Search projects by name or technology
                </label>
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737378] dark:text-[#8E8E93]"
                  aria-hidden="true"
                />
                <input
                  id="project-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onChangeSearchQuery(e.target.value)}
                  placeholder="Search stack or project"
                  className="h-9 w-full rounded-lg border border-transparent bg-[#EDEDEA] dark:bg-[#111113] pl-9 pr-9 text-[13px] text-[#0E0E0F] dark:text-[#EDEDEA] placeholder:text-[#737378] transition-colors focus:border-[#E82C20]/60 dark:focus:border-[#FF3B2F]/60 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onChangeSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#525256] dark:text-[#A1A1A6] hover:text-[#0E0E0F] dark:hover:text-[#EDEDEA]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    onChangeCategory('all');
                    onChangeSearchQuery('');
                  }}
                  className="inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-lg px-3 font-mono text-[11px] font-semibold text-[#E82C20] dark:text-[#FF3B2F] hover:bg-[#E82C20]/10 dark:hover:bg-[#FF3B2F]/10 transition-colors"
                >
                  Reset · {filteredProjects.length}
                </button>
              )}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="rounded-xl border border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12 bg-[#F5F5F2] dark:bg-[#161618] p-10 md:p-14 text-center">
              <p className="font-display text-xl font-semibold text-[#0E0E0F] dark:text-[#EDEDEA]">
                No projects match &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mt-2 text-sm text-[#525256] dark:text-[#A1A1A6]">
                Try resetting your search or switching back to all projects.
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    onChangeCategory('all');
                    onChangeSearchQuery('');
                  }}
                  className="mt-5 inline-flex items-center rounded-md bg-[#0E0E0F] dark:bg-[#EDEDEA] px-4 py-2 text-xs font-semibold text-[#EDEDEA] dark:text-[#0E0E0F]"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <>
              <div data-testid="projects-grid">
                {rows.map((row, rowIndex) => (
                  <div
                    key={row.map((p) => p.id).join('-')}
                    className={`grid grid-cols-1 gap-y-9 py-8 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-6 md:py-10 ${
                      rowIndex === 0
                        ? 'pt-0'
                        : 'border-t border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15'
                    } ${collapseOnMobile && rowIndex * CARDS_PER_ROW >= MOBILE_VISIBLE_COUNT ? 'hidden md:grid' : ''}`}
                  >
                    {row.map((project, colIndex) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        pinned={!hasFilters && rowIndex === 0 && colIndex === 0}
                        onSelectProject={onSelectProject}
                        onPlayVideo={setVideoProject}
                      />
                    ))}
                  </div>
                ))}
              </div>

              {!hasFilters && gridProjects.length > MOBILE_VISIBLE_COUNT && (
                <div className="md:hidden pt-2 flex justify-center">
                  <button
                    type="button"
                    data-testid="mobile-projects-view-all"
                    onClick={() => setMobileShowAll((prev) => !prev)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#0E0E0F]/16 dark:border-[#EDEDEA]/16 bg-[#F5F5F2] dark:bg-[#151518] px-5 py-2.5 text-xs font-mono font-medium text-[#0E0E0F] dark:text-[#EDEDEA] hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors"
                  >
                    <span>
                      {mobileShowAll
                        ? 'Show fewer'
                        : `View All (${PROJECTS.length + OTHER_BUILDS.length})`}
                    </span>
                    <ArrowUpRight
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        mobileShowAll ? '-rotate-90' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              )}

              {archiveProjects.length > 0 && (
                <div
                  className={`mt-10 pt-8 border-t border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 ${
                    collapseOnMobile ? 'hidden md:block' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setShowArchive((prev) => !prev)}
                    aria-expanded={showArchive}
                    className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#525256] dark:text-[#A1A1A6] hover:text-[#E82C20] dark:hover:text-[#FF3B2F] transition-colors"
                  >
                    <span>
                      {showArchive
                        ? 'Hide archive & early builds'
                        : `View archive & early builds (${archiveProjects.length + OTHER_BUILDS.length})`}
                    </span>
                    {showArchive ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {showArchive && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-6 space-y-5"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          {archiveProjects.map((project) => (
                            <div
                              key={project.id}
                              className="rounded-lg border border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 bg-[#F5F5F2] dark:bg-[#161618] p-5 flex items-start justify-between gap-4"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 text-xs font-mono text-[#525256] dark:text-[#A1A1A6]">
                                  <span className="font-semibold text-[#0E0E0F] dark:text-[#EDEDEA]">
                                    {project.title}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>{project.statusNote}</span>
                                </div>
                                <p className="mt-1.5 text-xs text-[#434347] dark:text-[#B4B4B9]">
                                  {project.knownLimits}
                                </p>
                              </div>

                              <div className="flex items-center gap-3 shrink-0 text-xs font-mono">
                                {project.links[0] && (
                                  <a
                                    href={project.links[0].url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 text-[#0E0E0F] dark:text-[#EDEDEA] hover:text-[#E82C20] dark:hover:text-[#FF3B2F]"
                                  >
                                    <span>GitHub</span>
                                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                  </a>
                                )}
                                <button
                                  type="button"
                                  onClick={() => onSelectProject(project)}
                                  className="text-[#E82C20] dark:text-[#FF3B2F] font-semibold hover:underline"
                                >
                                  Details
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#0E0E0F]/10 dark:divide-[#EDEDEA]/10 border-t border-b border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10">
                          {OTHER_BUILDS.map((build) => (
                            <div key={build.title} className="py-4 md:px-6 first:pl-0 last:pr-0">
                              <h4 className="font-display text-sm font-bold text-[#0E0E0F] dark:text-[#EDEDEA]">
                                {build.title}
                              </h4>
                              <p className="mt-1 text-xs text-[#434347] dark:text-[#B4B4B9]">
                                {build.detail}
                              </p>
                              <p className="mt-1.5 text-[11px] font-mono text-[#525256] dark:text-[#A1A1A6]">
                                {build.stack}
                              </p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </>
          )}
        </ScrollReveal>
      </MobileRailFrame>

      <Suspense fallback={null}>
        {videoProject && <VideoLightbox project={videoProject} onClose={() => setVideoProject(null)} />}
      </Suspense>
    </section>
  );
}
