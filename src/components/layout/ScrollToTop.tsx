/**
 * ScrollToTop Component — Minimal Monochrome Rail Action
 */

import { useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollPosition } from '@/hooks';
import { ChevronRightIcon } from '@/components/ui';

export function ScrollToTop() {
  const { y } = useScrollPosition();
  const isVisible = y > 500;

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.15 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-30 p-2.5 bg-surface border border-line-strong text-ink hover:border-ink rounded-lg shadow-soft transition-colors"
          aria-label="Scroll to top"
        >
          <ChevronRightIcon className="w-4 h-4 -rotate-90" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
