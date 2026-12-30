/**
 * BlogCard & FeaturedBlogCard — Crisp Architectural Article Row
 */

import { Link } from 'react-router-dom';
import { Badge, ArrowUpRightIcon } from '@/components/ui';
import { getBlogPostPath } from '@/constants';
import { formatDate } from '@/utils';
import type { BlogPost } from '@/types';

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Link
      to={getBlogPostPath(post.slug)}
      className="group block py-5 -mx-3 px-3 rounded-xl hover:bg-surface/80 transition-colors"
      aria-label={`Read ${post.title}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 mb-1.5">
        <div className="flex items-center gap-2 min-w-0">
          <h2 className="text-base font-semibold text-ink group-hover:text-signal transition-colors">
            {post.title}
          </h2>
          <ArrowUpRightIcon className="w-3.5 h-3.5 text-ink-muted shrink-0 opacity-0 group-hover:opacity-100 group-hover:text-signal transition-all" />
        </div>
        <span className="text-xs font-mono text-ink-muted shrink-0">
          {formatDate(post.publishedAt, { month: 'short', day: 'numeric', year: 'numeric' })} ·{' '}
          {post.readingTime} min
        </span>
      </div>

      <p className="text-sm text-ink-muted line-clamp-2 leading-relaxed mb-2.5">{post.excerpt}</p>

      <div className="flex flex-wrap gap-1.5">
        {post.tags.slice(0, 3).map((tag) => (
          <Badge key={tag} variant="secondary" size="sm">
            {tag}
          </Badge>
        ))}
      </div>
    </Link>
  );
}

export function FeaturedBlogCard({ post }: BlogCardProps) {
  return <BlogCard post={post} />;
}
