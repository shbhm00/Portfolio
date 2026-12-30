/**
 * Layout Component — Centered Architectural Rail + Global ⌘K Palette
 */

import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';
import { CommandPalette } from './CommandPalette';

function ScrollRestoration() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <ScrollRestoration />
      <Header />

      <main id="main-content" className="flex-grow pt-16" tabIndex={-1}>
        <Outlet />
      </main>

      <Footer />
      <ScrollToTop />
      <CommandPalette />
    </div>
  );
}
