/**
 * Projects Page — Filterable Architectural Directory
 */

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Section } from '@/components/layout';
import { Button } from '@/components/ui';
import { ProjectCard } from './components/ProjectCard';
import { getAllProjects } from '@/services';
import { useSEO } from '@/hooks';
import type { ProjectStatus } from '@/types';

type FilterOption = 'all' | ProjectStatus;

const filterOptions: { value: FilterOption; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'completed', label: 'Completed' },
  { value: 'in-progress', label: 'In Progress' },
];

export function Projects() {
  useSEO({
    title: 'Projects',
    description:
      'Explore projects by Shubham Mishra — OTT streaming platforms, e-commerce apps, and open-source React Native libraries built for scale and performance.',
    path: '/projects',
  });

  const [filter, setFilter] = useState<FilterOption>('all');
  const allProjects = getAllProjects();

  const counts = useMemo(
    () => ({
      all: allProjects.length,
      completed: allProjects.filter((p) => p.status === 'completed').length,
      'in-progress': allProjects.filter((p) => p.status === 'in-progress').length,
      planned: allProjects.filter((p) => p.status === 'planned').length,
    }),
    [allProjects]
  );

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return allProjects;
    return allProjects.filter((project) => project.status === filter);
  }, [filter, allProjects]);

  return (
    <>
      <section className="pt-12 pb-6 md:pt-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <p className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-2">Work</p>
            <h1 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight mb-3">
              Projects
            </h1>
            <p className="text-base text-ink-muted leading-relaxed max-w-xl">
              Production mobile apps, OTT streaming systems, and engineering projects shipped for
              scale.
            </p>
          </motion.div>

          {/* Filter Strip */}
          <div className="flex flex-wrap gap-2 mt-6">
            {filterOptions.map((option) => (
              <Button
                key={option.value}
                variant={filter === option.value ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setFilter(option.value)}
              >
                <span>{option.label}</span>
                <span className="font-mono opacity-75">({counts[option.value]})</span>
              </Button>
            ))}
          </div>
        </div>
      </section>

      <Section noPadding className="pb-16">
        {filteredProjects.length > 0 ? (
          <div className="divide-y divide-line border-t border-b border-line">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 surface-card">
            <p className="text-sm text-ink-muted">No projects found with the current filter.</p>
            <Button variant="secondary" size="sm" className="mt-4" onClick={() => setFilter('all')}>
              Show All Projects
            </Button>
          </div>
        )}
      </Section>
    </>
  );
}
