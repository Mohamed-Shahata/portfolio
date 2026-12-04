"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ExternalLink, Images } from "lucide-react";
import { AnimatedCard } from "@/components/ui/animated-card";
import { buttonVariants } from "@/components/ui/button";
import { Lightbox } from "@/components/ui/lightbox";
import {
  getLocalizedProject,
  getProjectCoverImage,
  type Project,
} from "@/lib/projects-data";
import { useLocale } from "@/lib/i18n/locale-context";

interface ProjectCardProps {
  project: Project;
  delay?: number;
  compact?: boolean;
}

export function ProjectCard({
  project,
  delay = 0,
  compact = false,
}: ProjectCardProps) {
  const { locale, t } = useLocale();
  const p = getLocalizedProject(project, locale);
  const coverImage = getProjectCoverImage(project);
  const galleryThumbs = project.images.slice(1, 5);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  return (
    <>
      <AnimatedCard
        delay={delay}
        className="flex h-full flex-col overflow-hidden p-0"
      >
        <button
          type="button"
          onClick={() => setLightboxSrc(coverImage)}
          aria-label={p.title}
          className="relative flex aspect-video w-full cursor-zoom-in items-center justify-center overflow-hidden bg-background-elevated"
        >
          <Image
            src={coverImage}
            alt={p.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </button>

        {!compact && galleryThumbs.length > 0 && (
          <div className="grid grid-cols-4 gap-2 border-b border-border bg-background-elevated/60 px-4 py-2.5">
            {galleryThumbs.map((src, idx) => (
              <button
                key={src}
                type="button"
                onClick={() => setLightboxSrc(src)}
                aria-label={`${p.title} ${idx + 2}`}
                className="relative aspect-video overflow-hidden rounded-lg border border-border transition-opacity hover:opacity-85 cursor-zoom-in"
              >
                <Image
                  src={src}
                  alt={`${p.title} ${idx + 2}`}
                  fill
                  sizes="(max-width: 768px) 22vw, 140px"
                  className="object-cover object-top"
                />
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="text-lg font-semibold text-foreground">{p.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {p.tagline}
          </p>

          {!compact && (
            <div className="mt-5 flex flex-col gap-3.5 text-sm">
              <div className="rounded-xl border border-border bg-background-elevated/70 p-3.5">
                <p className="text-xs font-semibold text-accent">
                  {t.featuredProjects.problemLabel}
                </p>
                <p className="mt-1 leading-relaxed text-muted">{p.problem}</p>
              </div>

              <div className="rounded-xl border border-border bg-background-elevated/70 p-3.5">
                <p className="text-xs font-semibold text-accent">
                  {t.featuredProjects.solutionLabel}
                </p>
                <p className="mt-1 leading-relaxed text-muted">{p.solution}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-foreground">
                  {t.featuredProjects.featuresLabel}
                </p>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {p.features.slice(0, 5).map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs leading-relaxed text-muted sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-accent" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-col gap-2.5 pt-2 sm:flex-row">
            {p.liveUrl && (
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  variant: "gradient",
                  size: "md",
                  className: "w-full sm:flex-1",
                })}
              >
                <ExternalLink className="size-4" />
                {t.featuredProjects.liveDemo}
              </a>
            )}
            <Link
              href={`/projects/${project.slug}`}
              className={buttonVariants({
                variant: p.liveUrl ? "outline" : "gradient",
                size: "md",
                className: "w-full sm:flex-1",
              })}
            >
              <Images className="size-4" />
              {t.featuredProjects.viewDetails}
            </Link>
          </div>
        </div>
      </AnimatedCard>

      {lightboxSrc && (
        <Lightbox
          src={lightboxSrc}
          alt={p.title}
          onClose={() => setLightboxSrc(null)}
        />
      )}
    </>
  );
}
