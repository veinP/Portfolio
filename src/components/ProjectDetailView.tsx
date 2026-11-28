import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ExternalLink,
  PlayCircle,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { Reveal } from "@/components/MotionPrimitives";
import { ProjectMediaGallery } from "@/components/ProjectMediaGallery";
import type { ProjectItem } from "@/data/projects";

interface ProjectDetailViewProps {
  project: ProjectItem;
  previousProject?: ProjectItem;
  nextProject?: ProjectItem;
}

export function ProjectDetailView({
  project,
  previousProject,
  nextProject,
}: ProjectDetailViewProps) {
  return (
    <article className="bg-offwhite py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        {/* Back link */}
        <Link
          href="/#portfolio"
          className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-muted uppercase transition-colors hover:text-charcoal"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        {/* Header */}
        <Reveal className="mt-6 border-b border-charcoal/12 pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-sm bg-mustard px-3 py-1 text-xs font-bold text-charcoal">
              {project.role}
            </span>
            {project.year && (
              <span className="rounded-sm border border-charcoal/15 bg-surface px-2.5 py-1 text-xs font-semibold text-muted">
                {project.year}
              </span>
            )}
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="rounded-sm border border-charcoal/15 bg-surface px-2.5 py-1 text-xs font-medium text-charcoal/80"
              >
                {cat}
              </span>
            ))}
          </div>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-charcoal sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
            {project.shortDescription}
          </p>

          {/* Optional External Links */}
          {(project.links?.github || project.links?.demo) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-mustard px-5 py-2.5 text-sm font-bold text-charcoal transition-all hover:bg-mustard-hover active:scale-[0.98]"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-charcoal"
                  />
                  <span>
                    {project.links.demoLabel ?? "Try Our Live Website"}
                  </span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-charcoal px-4 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-charcoal hover:text-offwhite"
                >
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                  <span>View Repository</span>
                </a>
              )}
            </div>
          )}
        </Reveal>

        {/* Scannable At-a-Glance Project Summary Strip */}
        <Reveal delay={0.04} className="mt-8">
          <dl className="grid grid-cols-1 gap-4 rounded-sm border border-charcoal/15 bg-surface p-5 sm:grid-cols-3">
            <div>
              <dt className="text-[11px] font-bold tracking-wider text-muted uppercase">
                Role
              </dt>
              <dd className="mt-1 text-sm font-bold text-charcoal">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold tracking-wider text-muted uppercase">
                Focus Areas
              </dt>
              <dd className="mt-1 text-sm font-semibold text-charcoal">
                {project.categories.join(" · ")}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold tracking-wider text-muted uppercase">
                Key Stack
              </dt>
              <dd className="mt-1 text-sm font-semibold text-charcoal">
                {project.technologies.slice(0, 3).join(", ")}
                {project.technologies.length > 3
                  ? ` +${project.technologies.length - 3}`
                  : ""}
              </dd>
            </div>
          </dl>
        </Reveal>

        {/* Achievements Banner */}
        {project.achievements && project.achievements.length > 0 && (
          <Reveal delay={0.05} className="mt-8">
            <div className="rounded-sm border border-mustard bg-mustard/15 p-5">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-charcoal uppercase">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Recognition &amp; Achievements</span>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-sm font-semibold text-charcoal">
                {project.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}

        {/* Primary Visual / Screenshot */}
        <Reveal delay={0.08} className="mt-8">
          <div
            className={`relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-charcoal/15 ${
              project.thumbnailFit === "contain" ? "bg-surface" : "bg-lightgray"
            }`}
          >
            <Image
              src={project.thumbnail}
              alt={`${project.title} showcase`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 960px"
              className={
                project.thumbnailFit === "contain"
                  ? "object-contain p-8"
                  : "object-cover"
              }
            />
          </div>
        </Reveal>

        {/* Project Overview */}
        <Reveal delay={0.1} className="mt-12">
          <h2 className="text-xs font-bold tracking-[0.2em] text-muted uppercase">
            Project Overview
          </h2>
          <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-charcoal/90">
            {project.overview}
          </p>
        </Reveal>

        {/* Problem & Solution */}
        {project.problem && project.solution && (
          <Reveal
            delay={0.12}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            <div className="rounded-sm border border-charcoal/15 bg-surface p-6">
              <h2 className="text-xs font-bold tracking-[0.2em] text-muted uppercase">
                Problem Addressed
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/90">
                {project.problem}
              </p>
            </div>
            <div className="rounded-sm border border-charcoal/15 bg-surface p-6">
              <h2 className="text-xs font-bold tracking-[0.2em] text-muted uppercase">
                Proposed Solution
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/90">
                {project.solution}
              </p>
            </div>
          </Reveal>
        )}

        {/* Role & Contributions */}
        <Reveal delay={0.14} className="mt-12">
          <h2 className="text-xs font-bold tracking-[0.2em] text-muted uppercase">
            My Role &amp; Contributions — {project.role}
          </h2>
          <ul className="mt-4 space-y-3 rounded-sm border border-charcoal/15 bg-surface p-6">
            {project.contributions.map((contribution) => (
              <li
                key={contribution}
                className="flex items-start gap-3 text-sm leading-relaxed text-charcoal/90"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-mustard-hover"
                  aria-hidden="true"
                />
                <span>{contribution}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Development Process */}
        <Reveal delay={0.16} className="mt-12">
          <h2 className="text-xs font-bold tracking-[0.2em] text-muted uppercase">
            Development &amp; Delivery Process
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {project.process.map((phase) => (
              <div
                key={phase.step}
                className="rounded-sm border border-charcoal/15 bg-surface p-5"
              >
                <h3 className="text-sm font-bold text-charcoal">{phase.step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {phase.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Technologies Used */}
        <Reveal delay={0.18} className="mt-12">
          <h2 className="text-xs font-bold tracking-[0.2em] text-muted uppercase">
            Technologies Used
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-sm border border-charcoal/15 bg-surface px-3.5 py-2 text-xs font-bold text-charcoal"
              >
                {tech}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Project Video */}
        {project.pitchVideo && (
          <Reveal delay={0.19} className="mt-12">
            {project.pitchVideo.label && (
              <h2 className="mb-4 text-xs font-bold tracking-[0.2em] text-muted uppercase">
                {project.pitchVideo.label}
              </h2>
            )}
            <div className="overflow-hidden rounded-sm border border-charcoal/15 bg-surface">
              {project.pitchVideo.type === "mp4" && project.pitchVideo.src ? (
                <video
                  controls
                  preload="metadata"
                  className="aspect-video w-full bg-charcoal"
                  src={project.pitchVideo.src}
                >
                  Your browser does not support embedded videos.
                </video>
              ) : project.pitchVideo.type === "embed" &&
                project.pitchVideo.src ? (
                <iframe
                  src={project.pitchVideo.src}
                  title={project.pitchVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="aspect-video w-full border-0"
                />
              ) : (
                <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 bg-lightgray/70 p-6 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mustard text-charcoal">
                    <PlayCircle className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <p className="text-base font-bold text-charcoal">
                    {project.pitchVideo.title}
                  </p>
                  <p className="max-w-md text-xs leading-relaxed text-muted">
                    {project.pitchVideo.caption}
                  </p>
                </div>
              )}
              {project.pitchVideo.type !== "placeholder" && (
                <p className="border-t border-charcoal/10 px-4 py-3 text-xs text-muted">
                  {project.pitchVideo.caption}
                </p>
              )}
            </div>
          </Reveal>
        )}

        {/* Competition Photos & Certificates */}
        {project.mediaHighlights && project.mediaHighlights.length > 0 && (
          <Reveal delay={0.2} className="mt-12">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xs font-bold tracking-[0.2em] text-muted uppercase">
                {project.mediaHighlights.some((m) => m.label === "Certificate")
                  ? "Certificates & Competition Photos"
                  : "Competition & Event Photos"}
              </h2>
              <span className="text-xs text-muted">Click any image to zoom</span>
            </div>
            <ProjectMediaGallery items={project.mediaHighlights} />
          </Reveal>
        )}

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Project navigation"
          className="mt-14 grid grid-cols-1 gap-4 border-t border-charcoal/12 pt-8 sm:grid-cols-2"
        >
          {previousProject ? (
            <Link
              href={`/projects/${previousProject.slug}`}
              className="group flex flex-col rounded-sm border border-charcoal/15 bg-surface p-5 transition-colors hover:border-charcoal"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-muted uppercase">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous Project
              </span>
              <span className="mt-1 text-base font-extrabold text-charcoal group-hover:text-mustard-hover">
                {previousProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col items-end rounded-sm border border-charcoal/15 bg-surface p-5 text-right transition-colors hover:border-charcoal"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-muted uppercase">
                Next Project
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-1 text-base font-extrabold text-charcoal group-hover:text-mustard-hover">
                {nextProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </article>
  );
}
