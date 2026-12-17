import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'flagship', label: 'Flagship' },
  { id: 'ai-systems', label: 'AI Systems' },
  { id: 'research', label: 'Research' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'solo', label: 'Solo' },
];

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  searchQuery = '',
): ProjectItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory =
      category === 'all' ||
      (category === 'flagship'
        ? project.tier === 'flagship'
        : project.categories.includes(category));

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = [
      project.title,
      project.role,
      project.context,
      project.oneLiner,
      project.description,
      project.knownLimits,
      ...project.stack,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function getProjectById(id: string | null): ProjectItem | undefined {
  if (!id) {
    return undefined;
  }
  return PROJECTS.find((project) => project.id === id);
}

export function countProjectsByCategory(projects: ProjectItem[]): Record<ProjectCategory, number> {
  return {
    all: projects.length,
    flagship: projects.filter((p) => p.tier === 'flagship').length,
    'ai-systems': projects.filter((p) => p.categories.includes('ai-systems')).length,
    research: projects.filter((p) => p.categories.includes('research')).length,
    hackathons: projects.filter((p) => p.categories.includes('hackathons')).length,
    solo: projects.filter((p) => p.categories.includes('solo')).length,
  };
}

export function getAdjacentProject(
  projects: ProjectItem[],
  currentId: string,
  direction: 'prev' | 'next',
): ProjectItem | undefined {
  if (projects.length === 0) {
    return undefined;
  }
  const index = projects.findIndex((p) => p.id === currentId);
  if (index === -1) {
    return projects[0];
  }
  const offset = direction === 'next' ? 1 : -1;
  const targetIndex = (index + offset + projects.length) % projects.length;
  return projects[targetIndex];
}
