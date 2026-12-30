/**
 * Project Detail Page — Focused Single-Rail Case Study
 */

import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Section } from '@/components/layout';
import { Button, Badge, GitHubIcon, ExternalLinkIcon, ChevronLeftIcon } from '@/components/ui';
import { ProjectCard } from './components/ProjectCard';
import { getProjectBySlug, getRelatedProjects } from '@/services';
import { useSEO } from '@/hooks';
import { formatDateRange } from '@/utils';

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const relatedProjects = slug ? getRelatedProjects(slug, 2) : [];

  useSEO({
    title: project?.title,
    description: project?.description,
    path: slug ? `/projects/${slug}` : '/projects',
    image: project?.imageUrl,
  });

  if (!project) {
    return <Navigate to="/404" replace />;
  }

  return (
    <>
      <section className="pt-10 pb-8 md:pt-14">
        <div className="container-custom">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-ink transition-colors mb-8"
          >
            <ChevronLeftIcon className="w-3.5 h-3.5" />
            Projects
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-5"
          >
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-ink-muted">
              <Badge variant={project.status === 'completed' ? 'secondary' : 'info'} size="sm">
                {project.status === 'completed' ? 'Completed' : 'In Progress'}
              </Badge>
              <span>{formatDateRange(project.startDate, project.endDate)}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-ink tracking-tight">
              {project.title}
            </h1>

            <p className="text-base text-ink-muted leading-relaxed">{project.description}</p>

            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <Badge key={tech.name} variant="secondary" size="sm">
                  {tech.name}
                </Badge>
              ))}
            </div>

            {(project.liveUrl ?? project.githubUrl) && (
              <div className="flex flex-wrap gap-2.5 pt-2">
                {project.liveUrl && (
                  <Button
                    as="a"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="sm"
                    rightIcon={<ExternalLinkIcon className="w-3.5 h-3.5" />}
                  >
                    Live Site
                  </Button>
                )}
                {project.githubUrl && (
                  <Button
                    as="a"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="sm"
                    leftIcon={<GitHubIcon className="w-3.5 h-3.5" />}
                  >
                    Source Code
                  </Button>
                )}
              </div>
            )}

            {/* Cover Image */}
            <div className="pt-4">
              <div className="relative aspect-video rounded-xl overflow-hidden border border-line bg-surface-elevated">
                <img
                  src={project.imageUrl}
                  alt={`${project.title} screenshot`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Case Study Content */}
      {project.longDescription && (
        <Section alternate title="Overview">
          <div className="space-y-3">
            {project.longDescription.split('\n').map((paragraph, idx) => {
              if (paragraph.startsWith('## ')) {
                return (
                  <h3 key={idx} className="text-base font-semibold pt-4 text-ink">
                    {paragraph.replace('## ', '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('- ')) {
                const text = paragraph.replace('- ', '');
                const boldMatch = text.match(/^\*\*(.+?)\*\*:\s*(.+)$/);
                return (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-ink-muted leading-relaxed list-none"
                  >
                    <span className="mt-2 w-1 h-1 rounded-full bg-signal shrink-0" />
                    <span>
                      {boldMatch ? (
                        <>
                          <strong className="font-medium text-ink">{boldMatch[1]}:</strong>{' '}
                          {boldMatch[2]}
                        </>
                      ) : (
                        text
                      )}
                    </span>
                  </li>
                );
              }
              if (paragraph.trim()) {
                return (
                  <p key={idx} className="text-sm text-ink-secondary leading-relaxed">
                    {paragraph}
                  </p>
                );
              }
              return null;
            })}
          </div>
        </Section>
      )}

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <Section alternate title="More Work">
          <div className="divide-y divide-line border-t border-b border-line">
            {relatedProjects.map((relatedProject) => (
              <ProjectCard key={relatedProject.id} project={relatedProject} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
