/**
 * Blog Page — Stark Typographic Writing Index
 */

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Section } from '@/components/layout';
import { Button } from '@/components/ui';
import { BlogCard } from './components/BlogCard';
import { getAllBlogPosts, getAllTags } from '@/services';
import { useSEO } from '@/hooks';

export function Blog() {
  useSEO({
    title: 'Writing',
    description:
      'Technical articles on React Native, mobile development, video streaming, performance optimization, and TypeScript by Shubham Mishra.',
    path: '/blog',
  });

  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const allPosts = getAllBlogPosts();
  const allTags = getAllTags();

  const filteredPosts = useMemo(() => {
    if (!selectedTag) return allPosts;
    return allPosts.filter((post) => post.tags.includes(selectedTag));
  }, [selectedTag, allPosts]);

  return (
    <>
      <section className="pt-12 pb-6 md:pt-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <p className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-2">
              Writing
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight mb-3">
              Notes &amp; Articles
            </h1>
            <p className="text-base text-ink-muted leading-relaxed max-w-xl">
              Engineering notes on React Native, video streaming, TypeScript, and mobile
              performance.
            </p>
          </motion.div>

          {/* Tag Filter Strip */}
          <div className="flex flex-wrap gap-2 mt-6">
            <Button
              variant={selectedTag === null ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setSelectedTag(null)}
            >
              All ({allPosts.length})
            </Button>
            {allTags.map((tag) => (
              <Button
                key={tag}
                variant={selectedTag === tag ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setSelectedTag(tag)}
              >
                {tag}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <Section noPadding className="pb-16">
        {filteredPosts.length > 0 ? (
          <div className="divide-y divide-line border-t border-b border-line">
            {filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 surface-card">
            <p className="text-sm text-ink-muted">No articles found for this tag.</p>
            <Button
              variant="secondary"
              size="sm"
              className="mt-4"
              onClick={() => setSelectedTag(null)}
            >
              Show All Articles
            </Button>
          </div>
        )}
      </Section>
    </>
  );
}
