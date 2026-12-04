"use client";

import { SectionTitle } from "@/components/ui/section-title";
import { ProjectCard } from "@/components/ui/project-card";
import type { Project } from "@/lib/projects-data";
import { useLocale } from "@/lib/i18n/locale-context";

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  const { t } = useLocale();

  return (
    <section
      id="projects"
      className="relative scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow={t.featuredProjects.eyebrow}
          title={t.featuredProjects.title}
          description={t.featuredProjects.description}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 lg:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              delay={(i % 2) * 0.06}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
