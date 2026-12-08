"use client";

import Image from "next/image";
import Link from "next/link";
import { Github, Code2, ExternalLink } from "lucide-react";
import type { Project } from "@/lib/projects";
import { assetPath } from "@/lib/assetPath";

function isExternalDemo(path: string) {
  return /^https?:\/\//.test(path);
}

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const externalDemo = isExternalDemo(project.demoPath);
  const demoLabel =
    project.slug === "crimson-mart" ? "Watch demo" : "Open live demo";

  return (
    <article
      className="project-frame flex flex-col animate-fade-up"
      style={{ animationDelay: `${0.12 + index * 0.08}s` }}
    >
      <div className="relative border-b border-white/10 bg-ink-950/60">
        <div className="flex items-center gap-2 border-b border-white/5 px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-2 truncate font-sans text-[11px] text-white/40">
            {project.title}
          </span>
        </div>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink-900">
          {project.slug === "crimson-mart" ? (
            <iframe
              title="Crimson Mart homepage preview"
              src={assetPath("/static-demos/crimson-mart/index.html")}
              className="pointer-events-none absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 border-0 bg-[#FFF1F3]"
              loading="lazy"
              tabIndex={-1}
              aria-hidden
            />
          ) : (
            <Image
              src={assetPath(`/previews/${project.slug}.png`)}
              alt={`${project.title} preview`}
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority={index < 2}
            />
          )}
          {externalDemo ? (
            <a
              href={project.demoPath}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 z-10 flex items-end justify-end bg-gradient-to-t from-ink-950/70 via-transparent to-transparent p-3 opacity-0 transition hover:opacity-100 focus-visible:opacity-100"
              aria-label={`${demoLabel} for ${project.title}`}
            >
              <span className="btn-ghost gap-1.5 text-xs">
                {demoLabel} <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </a>
          ) : (
            <Link
              href={project.demoPath}
              className="absolute inset-0 z-10 flex items-end justify-end bg-gradient-to-t from-ink-950/70 via-transparent to-transparent p-3 opacity-0 transition hover:opacity-100 focus-visible:opacity-100"
              aria-label={`Open full ${project.title} demo`}
            >
              <span className="btn-ghost gap-1.5 text-xs">
                Open live demo <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </Link>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div>
          <h2 className="font-display text-2xl tracking-tight text-paper-50 sm:text-[1.65rem]">
            {project.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-paper-200/75">
            {project.tagline}
          </p>
        </div>

        <div className="mt-auto flex flex-wrap gap-2.5">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex-1 min-w-[140px]"
          >
            <Github className="h-4 w-4" />
            My GitHub
          </a>
          <a
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost flex-1 min-w-[140px]"
          >
            <Code2 className="h-4 w-4" />
            Source code
          </a>
        </div>
      </div>
    </article>
  );
}
