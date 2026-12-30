/**
 * Blog Post Page — Distraction-Free Editorial Reader
 */

import { useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Section } from '@/components/layout';
import { Badge, ChevronLeftIcon } from '@/components/ui';
import { BlogCard } from './components/BlogCard';
import { MarkdownContent, extractHeadings } from './components/MarkdownContent';
import { ReadingProgress, useReadingProgress } from './components/ReadingProgress';
import { TableOfContents, MobileTableOfContents } from './components/TableOfContents';
import { ShareButtons } from './components/ShareButtons';
import { getBlogPostBySlug, getRelatedPosts } from '@/services';
import { useSEO } from '@/hooks';
import { formatDate } from '@/utils';

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;
  const relatedPosts = slug ? getRelatedPosts(slug, 2) : [];

  const headings = useMemo(() => {
    return post ? extractHeadings(post.content) : [];
  }, [post]);

  useSEO({
    title: post?.title,
    description: post?.excerpt,
    path: slug ? `/blog/${slug}` : '/blog',
    image: post?.coverImage,
    type: 'article',
  });

  const { minutesLeft, progress } = useReadingProgress(post?.readingTime ?? 0);

  if (!post) {
    return <Navigate to="/404" replace />;
  }

  return (
    <>
      <ReadingProgress />

      {/* Header */}
      <section className="pt-10 pb-6 md:pt-14">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-ink transition-colors"
            >
              <ChevronLeftIcon className="w-3.5 h-3.5" />
              Writing
            </Link>

            {progress > 0.05 && progress < 0.95 && (
              <span className="text-xs font-mono text-ink-muted">{minutesLeft} min left</span>
            )}
          </div>

          <motion.header
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-4"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-ink-muted">
              <span>{formatDate(post.publishedAt)}</span>
              <span className="text-line-strong">·</span>
              <span>{post.readingTime} min read</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-ink tracking-tight leading-tight text-balance">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 pb-6 border-b border-line">
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" size="sm">
                    {tag}
                  </Badge>
                ))}
              </div>
              <ShareButtons title={post.title} />
            </div>

            <div className="pt-2">
              <div className="relative aspect-video rounded-xl overflow-hidden border border-line bg-surface-elevated">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.header>
        </div>
      </section>

      {/* Article Body + Optional Desktop TOC */}
      <Section noPadding wide className="py-6">
        <div className="flex justify-center gap-12">
          <article className="w-full max-w-3xl min-w-0">
            <MobileTableOfContents headings={headings} />
            <MarkdownContent content={post.content} />
          </article>

          {headings.length >= 3 && (
            <aside className="hidden xl:block w-56 shrink-0">
              <TableOfContents headings={headings} />
            </aside>
          )}
        </div>
      </Section>

      {/* Author & Share Footer */}
      <Section noPadding className="py-8">
        <div className="pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-ink-muted mb-0.5">Written by</p>
            <p className="text-sm font-semibold text-ink">{post.author.name}</p>
          </div>
          <ShareButtons title={post.title} />
        </div>
      </Section>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <Section alternate title="More Writing">
          <div className="divide-y divide-line border-t border-b border-line">
            {relatedPosts.map((relatedPost) => (
              <BlogCard key={relatedPost.id} post={relatedPost} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
