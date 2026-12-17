import { useEffect, useState } from 'react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectDiagram } from './ProjectDiagram';

/**
 * Case-study gallery for the project modal: the real screenshots at full
 * width with a caption and a small picker, or the diagram when there are none.
 */
export function ProjectGallery({ project }: { project: ProjectItem }) {
  const shots = project.screenshots ?? [];
  const [active, setActive] = useState(0);

  useEffect(() => setActive(0), [project.id]);

  if (shots.length === 0) {
    return (
      <div className="aspect-[16/10] w-full overflow-hidden rounded-md border border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12 bg-[#F5F5F2] dark:bg-[#0E0E0F]">
        <ProjectDiagram type={project.diagramType} />
      </div>
    );
  }

  const shot = shots[Math.min(active, shots.length - 1)];

  return (
    <figure className="space-y-2.5">
      <div className="overflow-hidden rounded-md border border-[#0E0E0F]/15 dark:border-[#EDEDEA]/14 bg-white dark:bg-[#0A0A0C]">
        <div className="flex h-7 items-center gap-1.5 border-b border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 bg-[#F4F4F1] dark:bg-[#1A1A1D] px-3">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#0E0E0F]/18 dark:bg-[#EDEDEA]/22" />
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#0E0E0F]/18 dark:bg-[#EDEDEA]/22" />
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#0E0E0F]/18 dark:bg-[#EDEDEA]/22" />
          <span className="ml-2 truncate text-[10.5px] font-mono text-[#737378] dark:text-[#8E8E93]">
            {project.title} · {shot.caption}
          </span>
        </div>
        <img
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          decoding="async"
          className="block aspect-[16/9] w-full object-cover"
          style={{ objectPosition: shot.position ?? 'top' }}
        />
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-mono text-[#737378] dark:text-[#8E8E93]">
          Real screenshot · {active + 1} / {shots.length}
        </span>
        {shots.length > 1 && (
          <div className="flex items-center gap-1.5" role="group" aria-label={`${project.title} screenshots`}>
            {shots.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                aria-label={`Show screenshot: ${s.caption}`}
                className={`rounded border px-2.5 py-1 text-[11px] font-mono transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20] ${
                  i === active
                    ? 'border-[#0E0E0F] dark:border-[#EDEDEA] bg-[#0E0E0F] dark:bg-[#EDEDEA] text-[#EDEDEA] dark:text-[#0E0E0F]'
                    : 'border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 text-[#525256] dark:text-[#A1A1A6] hover:border-[#E82C20] dark:hover:border-[#FF3B2F]'
                }`}
              >
                {s.caption.split(' · ')[0]}
              </button>
            ))}
          </div>
        )}
      </figcaption>
    </figure>
  );
}
