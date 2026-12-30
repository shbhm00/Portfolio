/**
 * Footer Component — Stark Single-Rail Colophon
 */

import { SOCIAL_LINKS, SITE_CONFIG } from '@/constants';
import { openCommandPalette } from './commandPaletteEvents';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-12 border-t border-line">
      <div className="container-custom py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-muted">
        <div className="flex items-center gap-2 font-mono">
          <span>
            © {currentYear} {SITE_CONFIG.author}
          </span>
          <span className="text-line-strong" aria-hidden="true">
            ·
          </span>
          <span>{SITE_CONFIG.location}</span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors"
            >
              {social.platform}
            </a>
          ))}
          <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-ink transition-colors">
            Email
          </a>
          <button
            onClick={openCommandPalette}
            className="kbd-chip hover:text-ink hover:border-ink-muted transition-colors"
            aria-label="Open command palette"
          >
            ⌘K
          </button>
        </div>
      </div>
    </footer>
  );
}
