import type { ProjectItem } from '../data/portfolio';
import { ProjectDiagram } from './ProjectDiagram';

interface ProjectVisualProps {
  project: ProjectItem;
  /** Eager-load the image (e.g. inside an opened modal). */
  eager?: boolean;
}

/**
 * Content of a project card's preview window: the first real screenshot under a
 * slim browser bar, or the illustrated diagram when no screenshot exists. The
 * parent supplies the window frame (border, radius, size).
 */
export function ProjectVisual({ project, eager = false }: ProjectVisualProps) {
  const shot = project.screenshots?.[0];
  if (!shot) return <ProjectDiagram type={project.diagramType} />;

  return (
    <div className="flex h-full w-full flex-col bg-white dark:bg-[#141416]">
      <div className="flex h-5 shrink-0 items-center gap-1 border-b border-[#0E0E0F]/10 bg-[#F4F4F1] px-2 dark:border-[#EDEDEA]/10 dark:bg-[#1A1A1D]">
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#0E0E0F]/20 dark:bg-[#EDEDEA]/25" />
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#0E0E0F]/20 dark:bg-[#EDEDEA]/25" />
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#0E0E0F]/20 dark:bg-[#EDEDEA]/25" />
      </div>
      <img
        src={shot.src}
        alt={shot.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        className="min-h-0 w-full flex-1 object-cover"
        style={{ objectPosition: shot.position ?? 'top' }}
      />
    </div>
  );
}
