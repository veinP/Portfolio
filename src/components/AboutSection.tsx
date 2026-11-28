"use client";

import Image from "next/image";
import { Download } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { siteConfig } from "@/data/site";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-charcoal/10 bg-offwhite py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column — Grayscale Photo & Mustard Geometric Shape */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[390px]">
              {/* Mustard yellow decorative geometric block */}
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-5 h-[72%] w-[78%] rounded-sm bg-mustard"
              />
              {/* Subtle light gray accent block */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -right-4 h-28 w-28 rounded-sm bg-lightgray"
              />

              {/* Photo container */}
              <div className="relative z-10 aspect-[6/7] w-full overflow-hidden rounded-sm border border-charcoal/15 bg-lightgray">
                <Image
                  src={siteConfig.about.portrait.src}
                  alt={siteConfig.about.portrait.alt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 390px"
                  className="object-cover grayscale"
                />
              </div>

              {/* Handwritten creative annotation */}
              <div className="relative z-20 mt-4 flex items-center justify-end gap-2 pr-1">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 24"
                  fill="none"
                  className="h-5 w-7 text-charcoal/70"
                >
                  <path
                    d="M32 18C20 18 12 13 7 4M7 4L4 11M7 4L14 7"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="font-hand text-xl font-semibold text-charcoal/85">
                  {siteConfig.about.annotation}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right Column — About Text, Factual Highlights & Resume CTA */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="h-[2.5px] w-7 bg-mustard" aria-hidden="true" />
              <span className="text-xs font-bold tracking-[0.22em] text-muted uppercase">
                {siteConfig.about.label}
              </span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
              {siteConfig.about.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              {siteConfig.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Three Factual Highlight Indicators */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-y border-charcoal/12 py-6 sm:grid-cols-3">
              {siteConfig.about.highlights.map((item) => (
                <div key={item.label} className="flex flex-col">
                  <span className="text-3xl font-extrabold tracking-tight text-charcoal">
                    {item.value}
                    <span className="text-mustard">.</span>
                  </span>
                  <span className="mt-1 text-xs font-semibold tracking-wide text-muted uppercase">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href={siteConfig.resumePath}
                download={siteConfig.resumeFileName}
                className="inline-flex items-center gap-2.5 rounded-sm bg-charcoal px-6 py-3.5 text-sm font-semibold text-offwhite transition-colors hover:bg-mustard hover:text-charcoal"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
