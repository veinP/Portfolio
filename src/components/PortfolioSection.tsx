"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Award, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import {
  portfolioFilters,
  portfolioSectionCopy,
  projects,
  type PortfolioFilter,
} from "@/data/projects";

export function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>("All Works");

  const filteredProjects =
    activeFilter === "All Works"
      ? projects
      : projects.filter((project) =>
          project.filterMatches.includes(activeFilter)
        );

  return (
    <section
      id="portfolio"
      className="border-b border-charcoal/10 bg-offwhite py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="h-[2.5px] w-7 bg-mustard" aria-hidden="true" />
              <span className="text-xs font-bold tracking-[0.22em] text-muted uppercase">
                {portfolioSectionCopy.label}
              </span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
              {portfolioSectionCopy.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {portfolioSectionCopy.description}
            </p>
          </Reveal>

          {/* Category Filter Tabs */}
          <Reveal delay={0.08}>
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {portfolioFilters.map((filter) => {
                const isSelected = activeFilter === filter;
                const count =
                  filter === "All Works"
                    ? projects.length
                    : projects.filter((p) => p.filterMatches.includes(filter))
                        .length;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(filter)}
                    className={`inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-semibold transition-all active:scale-[0.98] sm:text-sm ${
                      isSelected
                        ? "bg-charcoal text-offwhite"
                        : "border border-charcoal/15 bg-surface text-charcoal/80 hover:border-charcoal/45 hover:text-charcoal"
                    }`}
                  >
                    <span>{filter}</span>
                    <span
                      className={`text-[11px] font-bold ${
                        isSelected ? "text-mustard" : "text-muted"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="group flex h-full flex-col overflow-hidden rounded-sm border border-charcoal/20 bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-charcoal/50 hover:shadow-[0_12px_28px_-16px_rgba(41,41,41,0.22)]"
              >
                {/* Thumbnail */}
                <Link
                  href={`/projects/${project.slug}`}
                  className={`relative block aspect-[16/10] w-full overflow-hidden border-b border-charcoal/10 ${
                    project.thumbnailFit === "contain"
                      ? "bg-surface"
                      : "bg-lightgray"
                  }`}
                >
                  <Image
                    src={project.thumbnail}
                    alt={`${project.title} project preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={
                      project.thumbnailFit === "contain"
                        ? "object-contain p-6 transition-transform duration-500 group-hover:scale-[1.03]"
                        : "object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    }
                  />
                  {(project.achievementBadge || project.achievement) && (
                    <span className="absolute top-3 left-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-sm bg-charcoal px-2.5 py-1 text-[10px] font-bold tracking-wider text-mustard uppercase">
                      <Award className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span className="truncate">
                        {project.achievementBadge ?? project.achievement}
                      </span>
                    </span>
                  )}
                </Link>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold tracking-wider text-muted uppercase">
                    {project.role}
                  </p>

                  <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-charcoal">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-charcoal/75"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 min-h-[4.125rem] text-sm leading-relaxed text-muted">
                    {project.shortDescription}
                  </p>

                  {/* Category Tags & Action aligned cleanly at bottom */}
                  <div className="mt-auto pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.categories.map((cat) => (
                        <span
                          key={cat}
                          className="rounded-sm border border-charcoal/15 bg-offwhite px-2 py-0.5 text-[11px] font-medium text-charcoal/80"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-charcoal/15 pt-4">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-charcoal transition-colors hover:text-mustard-hover"
                      >
                        <span>View Project</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                      {project.links?.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-sm bg-mustard px-3 py-1.5 text-xs font-bold text-charcoal transition-all hover:bg-mustard-hover active:scale-[0.98]"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-charcoal"
                          />
                          <span>
                            {project.links.demoCardLabel ?? "Try Live Website"}
                          </span>
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
