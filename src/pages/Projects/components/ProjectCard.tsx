/**
 * ProjectCard Component — Tactile Architectural Directory Row
 *
 * Replaces generic 3-column SaaS card grids with a clean, scannable row
 * featuring a crisp preview thumbnail, summary, monospace stack tags, and hover arrow.
 */

import { Link } from 'react-router-dom';
import { Badge, ArrowUpRightIcon } from '@/components/ui';
import { getProjectPath } from '@/constants';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      to={getProjectPath(project.slug)}
      className="group flex flex-col sm:flex-row sm:items-center gap-4 py-5 -mx-3 px-3 rounded-xl hover:bg-surface/80 transition-colors"
      aria-label={`View ${project.title} project details`}
    >
      {/* Crisp Preview Thumbnail */}
      <div className="relative w-full sm:w-36 aspect-[16/10] shrink-0 rounded-lg overflow-hidden bg-surface-elevated border border-line">
        <img
          src={project.imageUrl}
          alt={`${project.title} screenshot`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-2 min-w-0">
            <h3 className="text-base font-semibold text-ink group-hover:text-signal transition-colors truncate">
              {project.title}
            </h3>
            {project.status === 'in-progress' && (
              <Badge variant="info" size="sm">
                WIP
              </Badge>
            )}
          </div>
          <ArrowUpRightIcon className="w-4 h-4 text-ink-muted shrink-0 group-hover:text-signal group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </div>

        <p className="text-sm text-ink-muted line-clamp-2 leading-relaxed mb-2.5">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <Badge key={tech.name} variant="secondary" size="sm">
              {tech.name}
            </Badge>
          ))}
          {project.technologies.length > 4 && (
            <Badge variant="secondary" size="sm">
              +{project.technologies.length - 4}
            </Badge>
          )}
        </div>
      </div>
    </Link>
  );
}
