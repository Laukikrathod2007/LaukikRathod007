export type CommandGroup = 'Jump to Section' | 'Flagship Builds' | 'Quick Actions';

export interface CommandItem {
  id: string;
  group: CommandGroup;
  title: string;
  subtitle: string;
  keywords: readonly string[];
  shortcut?: string;
}

export function filterCommandItems(
  items: readonly CommandItem[],
  rawQuery: string,
): CommandItem[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return [...items];
  }

  return items.filter((item) => {
    if (item.title.toLowerCase().includes(query)) return true;
    if (item.subtitle.toLowerCase().includes(query)) return true;
    if (item.group.toLowerCase().includes(query)) return true;
    return item.keywords.some((kw) => kw.toLowerCase().includes(query));
  });
}

export function wrapCommandIndex(currentIndex: number, total: number, delta: number): number {
  if (total <= 0) return 0;
  return (currentIndex + delta + total) % total;
}
