"use client";

import { Code2, GraduationCap, KanbanSquare, LayoutTemplate, Palette } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import {
  confirmedTechGroups,
  educationInfo,
  skillCards,
  skillsSectionCopy,
  type SkillIconName,
} from "@/data/skills";

const iconMap: Record<SkillIconName, typeof KanbanSquare> = {
  kanban: KanbanSquare,
  code: Code2,
  palette: Palette,
  layout: LayoutTemplate,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-charcoal/10 bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-3">
            <span className="h-[2.5px] w-7 bg-mustard" aria-hidden="true" />
            <span className="text-xs font-bold tracking-[0.22em] text-muted uppercase">
              {skillsSectionCopy.label}
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
            {skillsSectionCopy.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {skillsSectionCopy.description}
          </p>
        </Reveal>

        {/* Four Core Skill Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillCards.map((skill, index) => {
            const Icon = iconMap[skill.icon];
            return (
              <Reveal key={skill.id} delay={index * 0.06} className="h-full">
                <article className="group flex h-full flex-col rounded-sm border border-charcoal/20 bg-offwhite p-6 transition-colors duration-200 hover:border-charcoal/50">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-lightgray/80 text-charcoal transition-colors group-hover:bg-mustard">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold tracking-tight text-charcoal">
                    {skill.title}
                  </h3>

                  <p className="mt-2.5 min-h-[2.85rem] text-sm leading-relaxed text-muted">
                    {skill.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-charcoal/15 pt-4 text-sm text-charcoal/90">
                    {skill.capabilities.map((cap) => (
                      <li key={cap} className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-mustard"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Compact Confirmed Technologies & Tools Showcase */}
        <Reveal delay={0.18} className="mt-14">
          <div className="rounded-sm border border-charcoal/12 bg-offwhite p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-2 border-b border-charcoal/10 pb-4 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-sm font-bold tracking-[0.18em] text-charcoal uppercase">
                  Technologies &amp; Tools Used Across Projects
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Confirmed languages, frameworks, and platforms applied in academic and competition work.
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {confirmedTechGroups.map((group) => (
                <div key={group.category}>
                  <p className="text-xs font-bold tracking-wider text-muted uppercase">
                    {group.category}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-sm border border-charcoal/15 bg-surface px-3 py-1.5 text-xs font-semibold text-charcoal"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Compact Education & Academic Credentials Strip */}
        <Reveal delay={0.22} className="mt-6">
          <div className="rounded-sm border border-charcoal/15 bg-offwhite p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-mustard text-charcoal">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-bold tracking-[0.2em] text-muted uppercase">
                    Education &middot; {educationInfo.period}
                  </p>
                  <h3 className="mt-1 text-base font-extrabold text-charcoal sm:text-lg">
                    {educationInfo.degree}
                  </h3>
                  <p className="text-sm text-muted">
                    {educationInfo.school} &middot; {educationInfo.organization}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-charcoal/10 pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-muted uppercase">
                    GPA
                  </p>
                  <p className="text-lg font-extrabold text-charcoal">
                    {educationInfo.gpa}
                  </p>
                </div>
                <div className="h-8 w-px bg-charcoal/12" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-muted uppercase">
                    Languages
                  </p>
                  <p className="text-sm font-semibold text-charcoal">
                    {educationInfo.languages.join(", ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
