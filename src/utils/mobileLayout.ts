import type { ProjectItem } from '../data/portfolio';

export function toggleAccordionId(expandedIds: string[], targetId: string): string[] {
  if (!targetId) {
    return expandedIds;
  }
  if (expandedIds.includes(targetId)) {
    return expandedIds.filter((id) => id !== targetId);
  }
  return [...expandedIds, targetId];
}

export function ensureVisibleAccordionId(
  expandedIds: string[],
  visibleIds: string[],
): string[] {
  if (visibleIds.length === 0) {
    return [];
  }
  const stillVisible = expandedIds.filter((id) => visibleIds.includes(id));
  if (stillVisible.length > 0) {
    return stillVisible;
  }
  return [visibleIds[0]];
}

export function toggleDisclosureId(
  expandedMap: Record<string, boolean>,
  targetId: string,
): Record<string, boolean> {
  if (!targetId) {
    return expandedMap;
  }
  return {
    ...expandedMap,
    [targetId]: !expandedMap[targetId],
  };
}

export function getMobileProjectStatus(
  project: Pick<ProjectItem, 'tier' | 'statusNote' | 'links'>,
): { label: string; tone: 'live' | 'shipped' | 'dev' } {
  const note = project.statusNote?.toLowerCase() ?? '';
  if (note.includes('progress')) {
    return { label: 'Building', tone: 'dev' };
  }
  if (note.includes('write-up')) {
    return { label: 'Archive', tone: 'dev' };
  }
  const hasLiveLink = project.links.some(
    (link) => link.label.startsWith('Live') || link.label.includes('Hugging Face'),
  );
  if (hasLiveLink) {
    return { label: 'Live', tone: 'live' };
  }
  if (project.tier === 'flagship') {
    return { label: 'Shipped', tone: 'shipped' };
  }
  return { label: 'Built', tone: 'shipped' };
}

export function getVisibleMobileProjects<T extends Pick<ProjectItem, 'tier'>>(
  filteredProjects: T[],
  hasFilters: boolean,
  showAll: boolean,
  flagshipLimit = 4,
): T[] {
  if (hasFilters || showAll) {
    return filteredProjects;
  }
  return filteredProjects.filter((project) => project.tier === 'flagship').slice(0, flagshipLimit);
}

export function splitResearchFocusTags(focus: string): string[] {
  return focus
    .split(/\s*(?:&|·|\/)\s*/g)
    .map((part) => part.trim())
    .filter(Boolean);
}
