"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import { ProjectCard } from "@/components/ui/project-card";
import { Lightbox } from "@/components/ui/lightbox";
import { buttonVariants } from "@/components/ui/button";
import {
  getLocalizedProject,
  getProjectCoverImage,
  type Project,
} from "@/lib/projects-data";
import { useLocale } from "@/lib/i18n/locale-context";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export function ProjectDetail({
  project,
  related,
}: {
  project: Project;
  related: Project[];
}) {
  const { locale, t } = useLocale();
  const p = getLocalizedProject(project, locale);
  const tp = t.projectDetail;
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const whatsappMessage = tp.orderSimilarMessage.replace("{title}", p.title);

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4 rtl:rotate-180" />
        {tp.backToProjects}
      </Link>

      <h1 className="mt-5 text-2xl font-semibold tracking-tight sm:text-4xl">
        {p.title}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-lg">
        {p.tagline}
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={getWhatsAppUrl(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({
            variant: "gradient",
            size: "md",
            className: "w-full sm:w-auto",
          })}
        >
          <MessageCircle className="size-4" />
          {tp.orderSimilar}
        </a>
        {p.liveUrl && (
          <a
            href={p.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              variant: "outline",
              size: "md",
              className: "w-full sm:w-auto",
            })}
          >
            <ExternalLink className="size-4" />
            {tp.liveDemo}
          </a>
        )}
      </div>

      <button
        type="button"
        className="relative mt-8 flex aspect-video w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-2xl border border-border bg-surface"
        onClick={() => setLightboxSrc(getProjectCoverImage(project))}
      >
        <Image
          src={getProjectCoverImage(project)}
          alt={p.title}
          fill
          sizes="(max-width: 768px) 100vw, 800px"
          className="object-cover object-top"
          priority
        />
      </button>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-foreground sm:text-xl">
          {tp.overview}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
          {p.overview}
        </p>
      </section>

      <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
        <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
          <h3 className="text-sm font-semibold text-accent">{tp.problem}</h3>
          <p className="mt-2 text-sm leading-relaxed text-foreground">
            {p.problem}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
          <h3 className="text-sm font-semibold text-accent">{tp.solution}</h3>
          <p className="mt-2 text-sm leading-relaxed text-foreground">
            {p.solution}
          </p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-foreground sm:text-xl">
          {tp.features}
        </h2>
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {p.features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-2.5 rounded-xl border border-border bg-surface px-4 py-3 text-sm text-muted"
            >
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
              {f}
            </li>
          ))}
        </ul>
      </section>

      {project.images.length > 1 && (
        <section className="mt-10">
          <h2 className="text-lg font-semibold text-foreground sm:text-xl">
            {tp.gallery}
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {project.images.slice(1).map((src, i) => (
              <button
                type="button"
                key={src}
                onClick={() => setLightboxSrc(src)}
                className="relative flex aspect-video cursor-zoom-in items-center justify-center overflow-hidden rounded-xl border border-border bg-surface transition-opacity hover:opacity-90"
              >
                <Image
                  src={src}
                  alt={`${p.title} ${tp.screenshot} ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover object-top"
                />
              </button>
            ))}
          </div>
        </section>
      )}

      {project.videoUrl && (
        <section className="mt-10">
          <h2 className="text-lg font-semibold text-foreground sm:text-xl">
            {tp.videoWalkthrough}
          </h2>
          <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-surface">
            <video
              src={project.videoUrl}
              controls
              className="aspect-video w-full"
            />
          </div>
        </section>
      )}

      {lightboxSrc && (
        <Lightbox
          src={lightboxSrc}
          alt={p.title}
          onClose={() => setLightboxSrc(null)}
        />
      )}

      {related.length > 0 && (
        <section className="mt-14 border-t border-border pt-10">
          <h2 className="text-lg font-semibold text-foreground sm:text-xl">
            {tp.relatedProjects}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {related.map((rp) => (
              <ProjectCard key={rp.slug} project={rp} compact />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
