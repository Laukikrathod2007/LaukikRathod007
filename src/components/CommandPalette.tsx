import {
  ArrowRight,
  Check,
  Command,
  Copy,
  Layers,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolio';
import {
  filterCommandItems,
  wrapCommandIndex,
  type CommandGroup,
  type CommandItem,
} from '../utils/commandPalette';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigateSection: (sectionId: string) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const SECTION_COMMANDS: readonly CommandItem[] = [
  {
    id: 'sec-experience',
    group: 'Jump to Section',
    title: 'Professional Journey',
    subtitle: '01 · Infosys Springboard, IIT Ropar, NVIDIA 6G',
    keywords: ['experience', 'internships', 'infosys', 'ropar', 'nvidia', 'google'],
  },
  {
    id: 'sec-work',
    group: 'Jump to Section',
    title: 'Systems I Shipped',
    subtitle: '02 · 10 shipped builds & case studies',
    keywords: ['projects', 'work', 'builds', 'portfolio'],
  },
  {
    id: 'sec-stack',
    group: 'Jump to Section',
    title: 'Live Activity & Stack',
    subtitle: '03 · GitHub heatmap, Codolio & stack.json',
    keywords: ['github', 'codolio', 'dsa', 'leetcode', 'stack', 'heatmap'],
  },
  {
    id: 'sec-research',
    group: 'Jump to Section',
    title: 'Research Glimpse',
    subtitle: '04 · Agent workflow security & Marathi voice robustness',
    keywords: ['research', 'security', 'n8n', 'marathi', 'voice'],
  },
  {
    id: 'sec-highlights',
    group: 'Jump to Section',
    title: 'Highlights',
    subtitle: '05 · Wins, certificates & proof',
    keywords: ['highlights', 'proof', 'certificates', 'wins', 'archive'],
  },
  {
    id: 'sec-milestones',
    group: 'Jump to Section',
    title: 'Milestones & Recognition',
    subtitle: '06 · 8+ hackathon wins & ICPC Rank 175',
    keywords: ['awards', 'hackathons', 'icpc', 'wins', 'credentials'],
  },
  {
    id: 'sec-about',
    group: 'Jump to Section',
    title: 'Off the Clock & Field Notes',
    subtitle: '09 · Guitar, Konkan, Fuel & Grit, IST Clock',
    keywords: ['off the clock', 'notes', 'writing', 'guitar', 'pune', 'blog'],
  },
  {
    id: 'sec-contact',
    group: 'Jump to Section',
    title: 'Initialize Connection',
    subtitle: '10 · Prefilled inquiry builder & direct links',
    keywords: ['contact', 'email', 'hire', 'internship'],
  },
];

const GROUP_ORDER: readonly CommandGroup[] = [
  'Quick Actions',
  'Flagship Builds',
  'Jump to Section',
];

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onNavigateSection,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = useMemo<CommandItem[]>(() => {
    const flagshipProjects = PROJECTS.filter((p) => p.tier === 'flagship').map<CommandItem>(
      (project) => ({
        id: `proj-${project.id}`,
        group: 'Flagship Builds',
        title: project.title,
        subtitle: project.oneLiner,
        keywords: [...project.stack, project.context, project.role],
      }),
    );

    const actions: CommandItem[] = [
      {
        id: 'act-theme',
        group: 'Quick Actions',
        title: theme === 'dark' ? 'Switch to Paper Light' : 'Switch to Ink Dark',
        subtitle: 'Toggle light and dark editorial surfaces',
        keywords: ['theme', 'dark', 'light', 'mode', 'color'],
        shortcut: 'T',
      },
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        title: copiedEmail ? 'Email Copied to Clipboard' : `Copy ${PROFILE.links.email}`,
        subtitle: 'Direct email for internships & research collaborations',
        keywords: ['email', 'gmail', 'copy', 'contact', 'mail'],
        shortcut: 'C',
      },
    ];

    return [...actions, ...flagshipProjects, ...SECTION_COMMANDS];
  }, [theme, copiedEmail]);

  const filteredItems = useMemo(
    () => filterCommandItems(allItems, query),
    [allItems, query],
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(timer);
  }, [open]);

  const executeItem = async (item: CommandItem) => {
    if (item.id === 'act-theme') {
      onToggleTheme();
      onClose();
      return;
    }
    if (item.id === 'act-copy-email') {
      try {
        await navigator.clipboard.writeText(PROFILE.links.email);
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 1800);
      } catch {
        setCopiedEmail(false);
      }
      onClose();
      return;
    }
    if (item.id.startsWith('proj-')) {
      const projectId = item.id.replace('proj-', '');
      const project = PROJECTS.find((p) => p.id === projectId);
      if (project) {
        onSelectProject(project);
      }
      onClose();
      return;
    }
    if (item.id.startsWith('sec-')) {
      const sectionId = item.id.replace('sec-', '');
      onNavigateSection(sectionId);
      onClose();
    }
  };

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) => wrapCommandIndex(prev, filteredItems.length, 1));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) => wrapCommandIndex(prev, filteredItems.length, -1));
      } else if (event.key === 'Enter' && filteredItems[activeIndex]) {
        event.preventDefault();
        void executeItem(filteredItems[activeIndex]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, filteredItems, activeIndex]);

  const groupedItems = useMemo(() => {
    return GROUP_ORDER.map((group) => ({
      group,
      items: filteredItems.filter((item) => item.group === group),
    })).filter((bucket) => bucket.items.length > 0);
  }, [filteredItems]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh]"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            data-testid="command-palette-modal"
            className="w-full max-w-xl rounded-2xl border border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 bg-[#F5F5F2] dark:bg-[#141416] text-[#0E0E0F] dark:text-[#EDEDEA] shadow-2xl overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10">
              <Search className="h-4 w-4 shrink-0 text-[#E82C20] dark:text-[#FF3B2F]" aria-hidden="true" />
              <label htmlFor="command-palette-search" className="sr-only">
                Search sections, flagship projects, or actions
              </label>
              <input
                ref={inputRef}
                id="command-palette-search"
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Jump to project, section, or action..."
                className="w-full bg-transparent text-sm text-[#0E0E0F] dark:text-[#EDEDEA] placeholder:text-[#737378] dark:placeholder:text-[#8E8E93] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#0E0E0F]/12 dark:border-[#EDEDEA]/12 text-[#525256] dark:text-[#A1A1A6] hover:border-[#E82C20] dark:hover:border-[#FF3B2F] transition-colors shrink-0"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[54vh] overflow-y-auto p-2.5 space-y-3">
              {groupedItems.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-[#737378] dark:text-[#8E8E93]">
                  No commands match &ldquo;{query}&rdquo;
                </div>
              ) : (
                groupedItems.map((bucket) => (
                  <div key={bucket.group} className="space-y-1">
                    <div className="px-2.5 pt-1 text-[10px] font-mono uppercase tracking-wider text-[#737378] dark:text-[#8E8E93]">
                      {bucket.group}
                    </div>
                    {bucket.items.map((item) => {
                      const flatIndex = filteredItems.findIndex((entry) => entry.id === item.id);
                      const isActive = flatIndex === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(flatIndex)}
                          onClick={() => void executeItem(item)}
                          className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors ${
                            isActive
                              ? 'bg-[#0E0E0F] text-[#EDEDEA] dark:bg-[#EDEDEA] dark:text-[#0E0E0F]'
                              : 'hover:bg-[#0E0E0F]/[0.04] dark:hover:bg-[#EDEDEA]/[0.05]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                                isActive
                                  ? 'border-current/20 bg-current/10'
                                  : 'border-[#0E0E0F]/10 dark:border-[#EDEDEA]/12 bg-[#EDEDEA] dark:bg-[#0E0E0F]'
                              }`}
                            >
                              {item.id === 'act-theme' ? (
                                theme === 'dark' ? (
                                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                                ) : (
                                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                                )
                              ) : item.id === 'act-copy-email' ? (
                                copiedEmail ? (
                                  <Check className="h-3.5 w-3.5 text-[#E82C20]" aria-hidden="true" />
                                ) : (
                                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                )
                              ) : item.group === 'Flagship Builds' ? (
                                <Sparkles className="h-3.5 w-3.5 text-[#E82C20] dark:text-[#FF3B2F]" aria-hidden="true" />
                              ) : (
                                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                            </span>
                            <div className="min-w-0">
                              <div className="font-display text-sm font-semibold truncate">
                                {item.title}
                              </div>
                              <div
                                className={`text-[11px] truncate ${
                                  isActive
                                    ? 'opacity-75'
                                    : 'text-[#525256] dark:text-[#8E8E93]'
                                }`}
                              >
                                {item.subtitle}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {item.shortcut && (
                              <kbd
                                className={`hidden sm:inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded text-[10px] font-mono border ${
                                  isActive
                                    ? 'border-current/25'
                                    : 'border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 text-[#737378] dark:text-[#8E8E93]'
                                }`}
                              >
                                {item.shortcut}
                              </kbd>
                            )}
                            <ArrowRight
                              className={`h-3.5 w-3.5 transition-transform ${
                                isActive ? 'translate-x-0.5' : 'opacity-40'
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Minimal Keyboard Hint Bar */}
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-t border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 text-[11px] font-mono text-[#737378] dark:text-[#8E8E93]">
              <span className="inline-flex items-center gap-1.5">
                <Command className="h-3 w-3" aria-hidden="true" />
                <span>↑↓ navigate · Enter select</span>
              </span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
