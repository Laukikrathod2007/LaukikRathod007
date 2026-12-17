import { ArrowLeft, ArrowRight, ArrowUpRight, Lock, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect } from 'react';
import type { ProjectItem } from '../data/portfolio';
import { TechLogo } from './BrandLogos';
import { ProjectGallery } from './ProjectGallery';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate?: (direction: 'prev' | 'next') => void;
}

export function ProjectModal({ project, onClose, onNavigate }: ProjectModalProps) {
  useEffect(() => {
    if (!project) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && onNavigate) {
        onNavigate('prev');
      } else if (event.key === 'ArrowRight' && onNavigate) {
        onNavigate('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E0E0F]/75 backdrop-blur-sm p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            data-lenis-prevent
            initial={{ opacity: 0, y: 10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.99 }}
            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg border border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#EDEDEA] dark:bg-[#141416] text-[#0E0E0F] dark:text-[#EDEDEA] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12 bg-[#EDEDEA]/95 dark:bg-[#141416]/95 backdrop-blur-md px-6 py-4">
              <div className="text-xs font-mono text-[#525256] dark:text-[#A1A1A6] truncate">
                {project.role} · {project.context}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {onNavigate && (
                  <>
                    <button
                      type="button"
                      onClick={() => onNavigate('prev')}
                      aria-label="Previous project"
                      className="inline-flex items-center justify-center rounded-md border border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 p-1.5 hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('next')}
                      aria-label="Next project"
                      className="inline-flex items-center justify-center rounded-md border border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 p-1.5 hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
                    >
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={`Close ${project.title} details`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 px-3 py-1.5 text-xs font-mono font-medium hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Real screenshots get the full modal width; diagrams keep the side layout. */}
              {project.screenshots?.length ? <ProjectGallery project={project} /> : null}

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                {!project.screenshots?.length && (
                  <div className="md:col-span-5">
                    <ProjectGallery project={project} />
                  </div>
                )}

                <div className={project.screenshots?.length ? 'md:col-span-12' : 'md:col-span-7'}>
                  <h2
                    id="project-modal-title"
                    className="font-display text-3xl font-bold tracking-tight text-[#0E0E0F] dark:text-[#EDEDEA]"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#434347] dark:text-[#B4B4B9]">
                    {project.description}
                  </p>
                </div>
              </div>

              {project.benchmarks && project.benchmarks.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-b border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12 py-4">
                  {project.benchmarks.map((metric) => (
                    <div key={metric.label}>
                      <div className="font-mono text-2xl font-semibold text-[#E82C20] dark:text-[#FF3B2F] tabular-nums">
                        {metric.value}
                      </div>
                      <div className="text-xs font-medium text-[#0E0E0F] dark:text-[#EDEDEA]">
                        {metric.label}
                      </div>
                      {metric.context && (
                        <div className="text-xs text-[#525256] dark:text-[#A1A1A6]">
                          {metric.context}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <div>
                <h3 className="text-xs font-mono font-semibold text-[#525256] dark:text-[#A1A1A6] mb-3">
                  Key Engineering Highlights
                </h3>
                <ul className="space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0E0E0F] dark:text-[#EDEDEA]"
                    >
                      <span className="text-[#E82C20] dark:text-[#FF3B2F] font-mono select-none" aria-hidden="true">
                        –
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.deterministicNote && (
                <div className="rounded-md border border-[#E82C20]/30 dark:border-[#FF3B2F]/35 bg-[#F5F5F2] dark:bg-[#1A1A1D] p-4">
                  <p className="text-xs font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F] mb-1">
                    Deterministic Architecture Boundary
                  </p>
                  <p className="text-sm text-[#0E0E0F] dark:text-[#EDEDEA]">
                    {project.deterministicNote}
                  </p>
                </div>
              )}

              <div className="rounded-md border border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12 bg-[#F5F5F2] dark:bg-[#1A1A1D] p-4">
                <p className="text-xs font-mono font-semibold text-[#525256] dark:text-[#A1A1A6] mb-1">
                  Published Known Limits
                </p>
                <p className="text-sm text-[#0E0E0F] dark:text-[#EDEDEA]">
                  {project.knownLimits}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-mono font-semibold text-[#525256] dark:text-[#A1A1A6] mb-2.5">
                  Technology Stack
                </h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-mono text-[#0E0E0F] dark:text-[#EDEDEA]">
                  {project.stack.map((tech, idx) => {
                    const icon = TechLogo({ name: tech, className: 'h-3.5 w-3.5 shrink-0' });
                    return (
                      <span key={tech} className="inline-flex items-center gap-1.5">
                        {icon}
                        <span>{tech}</span>
                        {idx < project.stack.length - 1 && (
                          <span className="ml-1.5 text-[#0E0E0F]/25 dark:text-[#EDEDEA]/25 select-none" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>
              </div>

              {(project.links.length > 0 || project.repoStatus) && (
                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#0E0E0F] dark:bg-[#EDEDEA] px-4 py-2 text-xs font-semibold text-[#EDEDEA] dark:text-[#0E0E0F] hover:bg-[#E82C20] dark:hover:bg-[#FF3B2F] dark:hover:text-white transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                  {project.repoStatus && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#525256] dark:text-[#A1A1A6]">
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.repoStatus}</span>
                    </span>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
