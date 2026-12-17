import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { ProjectItem } from '../data/portfolio';
import { getLocalVideoSrc, getYouTubeId, getYouTubeWatchUrl } from '../utils/youtube';

interface VideoLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Full-screen player for a project demo (YouTube embed or a self-hosted mp4). Loaded lazily on first play,
 * and the iframe only mounts while open, so no YouTube requests are made for
 * visitors who never press play.
 */
export function VideoLightbox({ project, onClose }: VideoLightboxProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const videoId = getYouTubeId(project?.video);
  const localSrc = getLocalVideoSrc(project?.video);
  const open = Boolean(project && (videoId || localSrc));

  useEffect(() => {
    if (!open) return;
    const overlay = overlayRef.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    // Keep the page from scrolling behind the player (wheel and touch).
    const block = (event: Event) => event.preventDefault();

    window.addEventListener('keydown', onKey);
    overlay?.addEventListener('wheel', block, { passive: false });
    overlay?.addEventListener('touchmove', block, { passive: false });
    return () => {
      window.removeEventListener('keydown', onKey);
      overlay?.removeEventListener('wheel', block);
      overlay?.removeEventListener('touchmove', block);
      previousFocus?.focus?.();
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && project && (
        <motion.div
          ref={overlayRef}
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E0E0F]/85 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} demo video`}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4 text-[#EDEDEA]">
              <div className="min-w-0">
                <p className="truncate font-display text-lg font-bold tracking-tight">{project.title}</p>
                <p className="truncate font-mono text-[11px] text-[#A1A1A6]">{project.oneLiner}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {videoId && (
                <a
                  href={getYouTubeWatchUrl(videoId)}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden items-center gap-1 rounded-md border border-[#EDEDEA]/20 px-3 py-1.5 font-mono text-xs text-[#EDEDEA] transition-colors hover:border-[#FF3B2F] sm:inline-flex"
                >
                  YouTube
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                )}
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close video"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#EDEDEA]/20 px-3 py-1.5 font-mono text-xs text-[#EDEDEA] transition-colors hover:border-[#FF3B2F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF3B2F]"
                >
                  Close
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#EDEDEA]/15 bg-black shadow-2xl">
              {localSrc ? (
                <video
                  src={localSrc}
                  poster={project.screenshots?.[0]?.src}
                  title={`${project.title} demo video`}
                  className="h-full w-full bg-black"
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                />
              ) : (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                title={`${project.title} demo video`}
                className="h-full w-full"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
