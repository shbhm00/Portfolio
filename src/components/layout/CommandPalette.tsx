/**
 * CommandPalette Component (⌘K / Ctrl+K)
 *
 * Tactile keyboard-first navigation & quick-action palette.
 * Triggered globally via Cmd+K / Ctrl+K or via the custom 'open-command-palette' event.
 */

import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { getAllProjects, getAllBlogPosts } from '@/services';
import { SITE_CONFIG, SOCIAL_LINKS, getProjectPath, getBlogPostPath } from '@/constants';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  EmailIcon,
  MoonIcon,
  SunIcon,
} from '@/components/ui';

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Projects' | 'Writing' | 'Actions';
  label: string;
  meta?: string;
  shortcut?: string;
  external?: boolean;
  onSelect: () => void;
}

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedToast, setCopiedToast] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery('');
    setActiveIndex(0);
  }, []);

  const copyEmail = useCallback(() => {
    void navigator.clipboard?.writeText(SITE_CONFIG.email).catch(() => undefined);
    setCopiedToast(true);
    close();
    setTimeout(() => setCopiedToast(false), 2200);
  }, [close]);

  // Global keyboard shortcut (⌘K / Ctrl+K) & custom trigger listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        close();
      }
    };

    const handleCustomOpen = () => setIsOpen(true);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-command-palette', handleCustomOpen);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-command-palette', handleCustomOpen);
    };
  }, [isOpen, close]);

  // Autofocus input & lock scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const frame = requestAnimationFrame(() => inputRef.current?.focus());
      return () => {
        cancelAnimationFrame(frame);
        document.body.style.overflow = '';
      };
    }
    document.body.style.overflow = '';
    return undefined;
  }, [isOpen]);

  const allItems = useMemo<CommandItem[]>(() => {
    const projects = getAllProjects();
    const posts = getAllBlogPosts();

    const navItems: CommandItem[] = [
      {
        id: 'nav-home',
        group: 'Navigation',
        label: 'Home',
        meta: 'Overview & ledger',
        shortcut: 'G H',
        onSelect: () => {
          void navigate('/');
          close();
        },
      },
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Projects',
        meta: `${projects.length} case studies`,
        shortcut: 'G P',
        onSelect: () => {
          void navigate('/projects');
          close();
        },
      },
      {
        id: 'nav-blog',
        group: 'Navigation',
        label: 'Writing',
        meta: `${posts.length} articles`,
        shortcut: 'G W',
        onSelect: () => {
          void navigate('/blog');
          close();
        },
      },
      {
        id: 'nav-about',
        group: 'Navigation',
        label: 'About & Experience',
        meta: '5+ yrs · Skills · Career',
        shortcut: 'G A',
        onSelect: () => {
          void navigate('/about');
          close();
        },
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Contact',
        meta: 'Send a message',
        shortcut: 'G C',
        onSelect: () => {
          void navigate('/contact');
          close();
        },
      },
    ];

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `project-${project.id}`,
      group: 'Projects',
      label: project.title,
      meta: project.technologies
        .slice(0, 3)
        .map((t) => t.name)
        .join(' · '),
      onSelect: () => {
        void navigate(getProjectPath(project.slug));
        close();
      },
    }));

    const postItems: CommandItem[] = posts.map((post) => ({
      id: `post-${post.id}`,
      group: 'Writing',
      label: post.title,
      meta: `${post.readingTime} min read`,
      onSelect: () => {
        void navigate(getBlogPostPath(post.slug));
        close();
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: `Copy email (${SITE_CONFIG.email})`,
        shortcut: 'C',
        onSelect: copyEmail,
      },
      {
        id: 'action-toggle-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`,
        shortcut: 'T',
        onSelect: () => {
          toggleTheme();
          close();
        },
      },
      ...SOCIAL_LINKS.map((social) => ({
        id: `action-${social.platform.toLowerCase()}`,
        group: 'Actions' as const,
        label: `Open ${social.platform}`,
        meta: social.url.replace('https://', ''),
        external: true,
        onSelect: () => {
          window.open(social.url, '_blank', 'noopener,noreferrer');
          close();
        },
      })),
    ];

    return [...actionItems, ...navItems, ...projectItems, ...postItems];
  }, [navigate, close, copyEmail, theme, toggleTheme]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.meta?.toLowerCase().includes(q) ?? false) ||
        item.group.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  // Reset active index when query changes
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filteredItems.length ? (prev + 1) % filteredItems.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filteredItems.length ? (prev - 1 + filteredItems.length) % filteredItems.length : 0
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filteredItems[activeIndex]?.onSelect();
    }
  };

  // Group filtered items while preserving global flat index
  const grouped = useMemo(() => {
    const groups: Array<{
      name: CommandItem['group'];
      items: Array<CommandItem & { flatIndex: number }>;
    }> = [];
    const order: CommandItem['group'][] = ['Actions', 'Navigation', 'Projects', 'Writing'];
    let flatIndex = 0;

    for (const groupName of order) {
      const matches = filteredItems.filter((item) => item.group === groupName);
      if (matches.length > 0) {
        groups.push({
          name: groupName,
          items: matches.map((item) => ({ ...item, flatIndex: flatIndex++ })),
        });
      }
    }
    return groups;
  }, [filteredItems]);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={close}
              className="fixed inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm"
            />

            {/* Palette Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -8 }}
              transition={{ duration: 0.15 }}
              className="relative z-10 w-full max-w-lg rounded-2xl bg-canvas border border-line-strong shadow-soft-xl overflow-hidden"
            >
              {/* Search Input */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-line">
                <span className="font-mono text-xs text-signal font-semibold">⌘K</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Jump to project, article, or action..."
                  className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
                  aria-label="Search commands"
                />
                <button
                  onClick={close}
                  className="p-1 rounded-md text-ink-muted hover:text-ink transition-colors"
                  aria-label="Close command palette"
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              </div>

              {/* Results */}
              <div className="max-h-[58vh] overflow-y-auto p-2 space-y-3">
                {grouped.length === 0 ? (
                  <p className="py-10 text-center text-sm text-ink-muted">
                    No matching results for &ldquo;{query}&rdquo;
                  </p>
                ) : (
                  grouped.map((group) => (
                    <div key={group.name}>
                      <p className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                        {group.name}
                      </p>
                      <ul className="space-y-0.5">
                        {group.items.map((item) => {
                          const isActive = item.flatIndex === activeIndex;
                          return (
                            <li key={item.id}>
                              <button
                                onClick={item.onSelect}
                                onMouseEnter={() => setActiveIndex(item.flatIndex)}
                                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-colors ${
                                  isActive
                                    ? 'bg-surface-elevated text-ink'
                                    : 'text-ink-secondary hover:bg-surface-elevated'
                                }`}
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full shrink-0 transition-opacity ${
                                      isActive ? 'bg-signal opacity-100' : 'opacity-0'
                                    }`}
                                    aria-hidden="true"
                                  />
                                  {item.id === 'action-toggle-theme' &&
                                    (theme === 'dark' ? (
                                      <SunIcon className="w-4 h-4 text-ink-muted shrink-0" />
                                    ) : (
                                      <MoonIcon className="w-4 h-4 text-ink-muted shrink-0" />
                                    ))}
                                  {item.id === 'action-copy-email' && (
                                    <EmailIcon className="w-4 h-4 text-ink-muted shrink-0" />
                                  )}
                                  <span className="font-medium truncate">{item.label}</span>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  {item.meta && (
                                    <span className="hidden sm:inline text-xs text-ink-muted truncate max-w-[160px]">
                                      {item.meta}
                                    </span>
                                  )}
                                  {item.external && (
                                    <ArrowUpRightIcon className="w-3.5 h-3.5 text-ink-muted" />
                                  )}
                                  {item.shortcut && (
                                    <span className="kbd-chip">{item.shortcut}</span>
                                  )}
                                </div>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))
                )}
              </div>

              {/* Footer Hints */}
              <div className="flex items-center justify-between px-4 py-2.5 border-t border-line bg-surface text-[11px] font-mono text-ink-muted">
                <div className="flex items-center gap-3">
                  <span>↑↓ navigate</span>
                  <span>↵ open</span>
                </div>
                <span>ESC close</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Subtle Copy Email Toast */}
      <AnimatePresence>
        {copiedToast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-ink text-canvas text-xs font-mono shadow-soft-lg"
            role="status"
            aria-live="polite"
          >
            <CheckIcon className="w-3.5 h-3.5 text-signal" />
            <span>Copied {SITE_CONFIG.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
