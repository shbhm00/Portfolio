/**
 * Home Page — Stark Architectural Craft (Single Reading Rail)
 *
 * Radical restraint, crisp monochrome contrast, surgical International Orange accent,
 * and instant keyboard-first navigation via ⌘K.
 */

import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Section, openCommandPalette } from '@/components/layout';
import { ArrowUpRightIcon, CheckIcon, EmailIcon } from '@/components/ui';
import { ProjectCard } from '@/pages/Projects/components/ProjectCard';
import { SITE_CONFIG, PORTFOLIO_METRICS, getBlogPostPath } from '@/constants';
import { getFeaturedProjects, getAllExperiences, getAllBlogPosts } from '@/services';
import { useSEO } from '@/hooks';
import { formatDate, formatDateRange } from '@/utils';

export function Home() {
  useSEO({
    title: 'Home',
    description:
      'Shubham Mishra — Senior Software Engineer specializing in React Native, React, and scalable mobile applications. Explore my projects, blog, and experience.',
    path: '/',
  });

  const [copied, setCopied] = useState(false);

  const featuredProjects = getFeaturedProjects();
  const experiences = getAllExperiences();
  const recentPosts = getAllBlogPosts().slice(0, 4);

  const handleCopyEmail = useCallback(() => {
    void navigator.clipboard?.writeText(SITE_CONFIG.email).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  return (
    <>
      {/* Opening Manifesto */}
      <section className="pt-12 pb-10 md:pt-16 md:pb-12">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-6"
          >
            {/* Availability Meta */}
            <div className="inline-flex items-center gap-2 text-xs font-mono text-ink-muted">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-signal" />
              </span>
              <span>Available for senior roles</span>
              <span className="text-line-strong">·</span>
              <span>{SITE_CONFIG.location}</span>
            </div>

            {/* Principal Headline */}
            <h1 className="text-2xl sm:text-3xl md:text-[2.15rem] font-semibold text-ink tracking-tight leading-[1.22] text-balance">
              Senior Software Engineer building fast mobile apps &amp; video streaming platforms.
            </h1>

            {/* Concise Narrative */}
            <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
              I&apos;m <span className="text-ink font-medium">{SITE_CONFIG.author}</span>—5+ years
              architecting React Native, React, and TypeScript products for scale. From
              DRM-protected OTT streaming serving{' '}
              <span className="text-ink font-medium">35K+ concurrent viewers</span> to GraphQL
              commerce apps with <span className="text-ink font-medium">1M+ downloads</span>.
            </p>

            {/* Tactile Monochrome Action Strip */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-ink text-canvas text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <span>View Projects</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </Link>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface border border-line hover:border-line-strong text-sm text-ink transition-colors"
              >
                {copied ? (
                  <>
                    <CheckIcon className="w-3.5 h-3.5 text-signal" />
                    <span>Copied email</span>
                  </>
                ) : (
                  <>
                    <EmailIcon className="w-3.5 h-3.5 text-ink-muted" />
                    <span>Copy email</span>
                  </>
                )}
              </button>

              <button
                onClick={openCommandPalette}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-mono text-ink-muted hover:text-ink transition-colors"
              >
                <span>Press</span>
                <span className="kbd-chip">⌘K</span>
                <span className="hidden sm:inline">to navigate</span>
              </button>
            </div>
          </motion.div>

          {/* Architectural Tabular Metrics Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="mt-10 grid grid-cols-2 sm:grid-cols-4 border-y border-line divide-y sm:divide-y-0 sm:divide-x divide-line"
          >
            {PORTFOLIO_METRICS.map((metric) => (
              <div key={metric.label} className="py-4 sm:px-4 first:sm:pl-0 last:sm:pr-0">
                <p className="text-lg sm:text-xl font-semibold font-mono text-ink tracking-tight">
                  {metric.value}
                </p>
                <p className="text-xs text-ink-muted mt-0.5">{metric.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Selected Work — Architectural Project Rows */}
      <Section
        title="Selected Work"
        action={
          <Link
            to="/projects"
            className="inline-flex items-center gap-1 text-xs font-mono text-ink-muted hover:text-ink transition-colors"
          >
            All projects
            <ArrowUpRightIcon className="w-3.5 h-3.5" />
          </Link>
        }
      >
        <div className="divide-y divide-line border-t border-b border-line">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Section>

      {/* Experience Ledger */}
      <Section
        alternate
        title="Experience"
        action={
          <Link
            to="/about"
            className="inline-flex items-center gap-1 text-xs font-mono text-ink-muted hover:text-ink transition-colors"
          >
            Full profile
            <ArrowUpRightIcon className="w-3.5 h-3.5" />
          </Link>
        }
      >
        <div className="divide-y divide-line border-t border-b border-line">
          {experiences.map((exp) => (
            <Link
              key={exp.id}
              to="/about"
              className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 py-3.5 hover:bg-surface/60 -mx-3 px-3 rounded-lg transition-colors"
            >
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <span className="text-sm font-medium text-ink group-hover:text-signal transition-colors">
                  {exp.company}
                </span>
                <span className="text-sm text-ink-muted">{exp.position}</span>
              </div>
              <span className="text-xs font-mono text-ink-muted shrink-0">
                {formatDateRange(exp.startDate, exp.endDate)}
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Writing Index */}
      {recentPosts.length > 0 && (
        <Section
          alternate
          title="Writing"
          action={
            <Link
              to="/blog"
              className="inline-flex items-center gap-1 text-xs font-mono text-ink-muted hover:text-ink transition-colors"
            >
              All articles
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </Link>
          }
        >
          <div className="divide-y divide-line border-t border-b border-line">
            {recentPosts.map((post) => (
              <Link
                key={post.id}
                to={getBlogPostPath(post.slug)}
                className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 py-3.5 hover:bg-surface/60 -mx-3 px-3 rounded-lg transition-colors"
              >
                <span className="text-sm font-medium text-ink group-hover:text-signal transition-colors">
                  {post.title}
                </span>
                <span className="text-xs font-mono text-ink-muted shrink-0">
                  {formatDate(post.publishedAt, { month: 'short', year: 'numeric' })} ·{' '}
                  {post.readingTime}m
                </span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      {/* Quiet Closing Prompt */}
      <Section alternate>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-ink mb-1">Get in touch</h2>
            <p className="text-sm text-ink-muted">
              Open to senior React Native / React roles, architecture consulting, or saying hello.
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-ink text-canvas text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <span>Message me</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
