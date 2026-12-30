/**
 * Header Component — Whisper-Quiet Architectural Rail Navigation + ⌘K Trigger
 */

import { useState, useCallback, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { useIsScrolled, useIsMobile } from '@/hooks';
import { NAV_LINKS, SITE_CONFIG } from '@/constants';
import { cn } from '@/utils';
import { MenuIcon, CloseIcon, SunIcon, MoonIcon } from '@/components/ui';
import { openCommandPalette } from './commandPaletteEvents';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isScrolled = useIsScrolled(12);
  const isMobile = useIsMobile();
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-colors duration-200',
        isScrolled
          ? 'bg-canvas/85 backdrop-blur-md border-b border-line'
          : 'bg-canvas/60 backdrop-blur-sm border-b border-transparent'
      )}
    >
      <nav className="container-custom" role="navigation" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16">
          {/* Minimal Identity — Surgical International Orange Dot + Name */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-ink hover:opacity-80 transition-opacity"
            aria-label={`${SITE_CONFIG.author} - Home`}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-signal" />
            </span>
            <span>{SITE_CONFIG.author}</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5">
            <ul className="flex items-center gap-5">
              {NAV_LINKS.filter((l) => l.path !== '/').map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      cn(
                        'text-sm transition-colors',
                        isActive ? 'text-ink font-medium' : 'text-ink-muted hover:text-ink'
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <span className="h-4 w-px bg-line" aria-hidden="true" />

            {/* Tactile ⌘K Command Palette Trigger */}
            <button
              onClick={openCommandPalette}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface border border-line hover:border-line-strong text-xs font-mono text-ink-muted hover:text-ink transition-colors"
              aria-label="Open command palette"
              title="Command Palette (⌘K)"
            >
              <span>⌘K</span>
            </button>

            {/* Minimal Theme Switcher */}
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-surface-elevated transition-colors"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <SunIcon className="w-4 h-4" />
              ) : (
                <MoonIcon className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={openCommandPalette}
              className="px-2 py-1 rounded-lg bg-surface border border-line text-xs font-mono text-ink-muted hover:text-ink transition-colors"
              aria-label="Open command palette"
            >
              ⌘K
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-ink-muted hover:text-ink hover:bg-surface-elevated transition-colors"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <SunIcon className="w-4 h-4" />
              ) : (
                <MoonIcon className="w-4 h-4" />
              )}
            </button>

            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-lg text-ink hover:bg-surface-elevated transition-colors"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? (
                <CloseIcon className="w-5 h-5" />
              ) : (
                <MenuIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobile && isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="md:hidden bg-canvas border-b border-line"
          >
            <ul className="container-custom py-3 space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    end={link.path === '/'}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors',
                        isActive
                          ? 'bg-surface-elevated text-ink font-medium'
                          : 'text-ink-muted hover:bg-surface hover:text-ink'
                      )
                    }
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {({ isActive }) => (
                      <>
                        <span>{link.label}</span>
                        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-signal" />}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
