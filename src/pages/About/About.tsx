/**
 * About Page — Architectural Biography, Skill Ledger & Career Dossier
 */

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Section } from '@/components/layout';
import { Badge, ArrowUpRightIcon } from '@/components/ui';
import { getAllExperiences, getAllSkillCategories } from '@/services';
import { SITE_CONFIG, PORTFOLIO_METRICS } from '@/constants';
import { formatDateRange } from '@/utils';
import { useSEO } from '@/hooks';

export function About() {
  useSEO({
    title: 'About',
    description:
      'Learn about Shubham Mishra — 5+ years of experience building high-performance mobile apps with React Native, video streaming platforms, and e-commerce solutions.',
    path: '/about',
  });

  const experiences = getAllExperiences();
  const skillCategories = getAllSkillCategories();

  return (
    <>
      {/* Bio */}
      <section className="pt-12 pb-10 md:pt-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-5"
          >
            <p className="text-xs font-mono uppercase tracking-wider text-ink-muted">About</p>

            <h1 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight leading-snug">
              Engineering mobile products that feel effortless under real-world scale.
            </h1>

            <div className="space-y-4 text-base text-ink-muted leading-relaxed">
              <p>
                I&apos;m <strong className="text-ink font-medium">{SITE_CONFIG.author}</strong>, a
                Senior Software Engineer based in{' '}
                <strong className="text-ink font-medium">{SITE_CONFIG.location}</strong> with 5+
                years of experience specializing in React Native, React, and TypeScript.
              </p>
              <p>
                My work spans the complete mobile lifecycle—architecting DRM-protected OTT video
                playback, adaptive bitrate delivery, and short-video feeds, as well as cutting app
                startup latency and maintaining 60fps commerce experiences. I&apos;ve delivered apps
                with <strong className="text-ink font-medium">1M+ downloads</strong> and handled{' '}
                <strong className="text-ink font-medium">35K+ peak concurrent users</strong>.
              </p>
              <p>
                Beyond feature delivery, I focus on modernizing legacy React Native codebases to
                strict TypeScript, mentoring engineers through architectural reviews, and building
                reusable UI component libraries and CI/CD pipelines.
              </p>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-signal transition-colors"
              >
                <span>Get in touch</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Compact Metrics */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 border-y border-line divide-y sm:divide-y-0 sm:divide-x divide-line">
            {PORTFOLIO_METRICS.map((metric) => (
              <div key={metric.label} className="py-4 sm:px-4 first:sm:pl-0 last:sm:pr-0">
                <p className="text-lg font-semibold font-mono text-ink">{metric.value}</p>
                <p className="text-xs text-ink-muted mt-0.5">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Dossier */}
      <Section title="Experience" subtitle="Career history and production impact.">
        <div className="divide-y divide-line border-t border-b border-line">
          {experiences.map((exp) => (
            <div key={exp.id} className="py-7 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="text-base font-semibold text-ink">{exp.position}</h3>
                  <p className="text-sm text-ink-muted">
                    {exp.company} · {exp.location}
                  </p>
                </div>
                <span className="text-xs font-mono text-ink-muted shrink-0">
                  {formatDateRange(exp.startDate, exp.endDate)}
                </span>
              </div>

              <p className="text-sm text-ink-secondary leading-relaxed">{exp.description}</p>

              <ul className="space-y-1.5 pt-1">
                {exp.achievements.map((achievement, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-ink-muted leading-relaxed"
                  >
                    <span className="mt-2 w-1 h-1 rounded-full bg-signal shrink-0" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.technologies.map((tech) => (
                  <Badge key={tech} variant="secondary" size="sm">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Technical Stack Ledger */}
      <Section alternate title="Technical Stack" subtitle="Core expertise highlighted in contrast.">
        <div className="divide-y divide-line border-t border-b border-line">
          {skillCategories.map((category) => (
            <div
              key={category.name}
              className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
            >
              <div className="sm:col-span-4">
                <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted pt-1">
                  {category.name}
                </h3>
              </div>
              <div className="sm:col-span-8 flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <Badge
                    key={skill.name}
                    variant={skill.level === 'expert' ? 'primary' : 'secondary'}
                    size="sm"
                  >
                    {skill.name}
                    {skill.yearsOfExperience ? ` · ${skill.yearsOfExperience}y` : ''}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
