/**
 * 404 Not Found Page — Stark Architectural Minimal
 */

import { Link } from 'react-router-dom';
import { Button, ArrowUpRightIcon } from '@/components/ui';
import { useSEO } from '@/hooks';

export function NotFound() {
  useSEO({
    title: 'Page Not Found',
    description: 'The page you are looking for does not exist.',
  });

  return (
    <section className="py-24">
      <div className="container-custom">
        <p className="text-xs font-mono text-signal mb-2">404</p>
        <h1 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight mb-3">
          Page not found
        </h1>
        <p className="text-sm text-ink-muted mb-6 max-w-md leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or was moved. Press{' '}
          <span className="kbd-chip">⌘K</span> to jump anywhere or head back home.
        </p>

        <div className="flex flex-wrap gap-2.5">
          <Link to="/">
            <Button
              variant="primary"
              size="sm"
              rightIcon={<ArrowUpRightIcon className="w-3.5 h-3.5" />}
            >
              Home
            </Button>
          </Link>
          <Link to="/projects">
            <Button variant="secondary" size="sm">
              Projects
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
