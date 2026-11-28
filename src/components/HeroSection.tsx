"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { siteConfig } from "@/data/site";

const socialIconMap = {
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
  Email: Mail,
};

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-charcoal/10 bg-offwhite pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Introductory Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-3">
              <span className="h-[2.5px] w-8 bg-mustard" aria-hidden="true" />
              <span className="text-xs font-bold tracking-[0.22em] text-muted uppercase">
                {siteConfig.hero.greeting}
              </span>
            </div>

            <h1 className="text-4xl leading-[1.08] font-extrabold tracking-tight text-charcoal sm:text-5xl lg:text-6xl">
              {siteConfig.hero.heading}
            </h1>

            <p className="mt-4 inline-block text-lg font-semibold text-charcoal sm:text-xl">
              <span className="relative z-10">{siteConfig.hero.subtitle}</span>
              <span
                aria-hidden="true"
                className="mt-1 block h-1.5 w-28 bg-mustard"
              />
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={siteConfig.hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-sm bg-mustard px-6 py-3.5 text-sm font-bold text-charcoal transition-colors hover:bg-mustard-hover"
              >
                <span>{siteConfig.hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.hero.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-sm border border-charcoal px-6 py-3.5 text-sm font-semibold text-charcoal transition-colors hover:bg-charcoal hover:text-offwhite"
              >
                <span>{siteConfig.hero.secondaryCta.label}</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-10 flex items-center gap-3">
              <span className="text-xs font-semibold tracking-wider text-muted uppercase">
                Connect
              </span>
              <span className="h-px w-6 bg-charcoal/20" aria-hidden="true" />
              <div className="flex items-center gap-2.5">
                {siteConfig.socials.map((social) => {
                  const Icon = socialIconMap[social.name];
                  const isExternal = social.href.startsWith("http");
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      aria-label={social.label}
                      title={social.name}
                      className="flex h-10 w-10 items-center justify-center rounded-sm border border-charcoal/15 bg-surface text-charcoal transition-colors hover:border-mustard hover:bg-mustard"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column — Portrait & Abstract Geometric Shapes */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px]">
              {/* Subtle light gray background square */}
              <motion.div
                aria-hidden="true"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 left-0 h-48 w-48 rounded-sm bg-lightgray"
              />

              {/* Subtle dot grid accent */}
              <div
                aria-hidden="true"
                className="editorial-dot-grid absolute top-10 right-0 h-28 w-28"
              />

              {/* Mustard yellow geometric square behind portrait */}
              <div
                aria-hidden="true"
                className="absolute right-4 bottom-0 h-[66%] w-[80%] rounded-sm bg-mustard"
              />

              {/* Small charcoal geometric accent bar */}
              <div
                aria-hidden="true"
                className="absolute bottom-8 left-2 z-20 h-14 w-3 bg-charcoal"
              />

              {/* Full-color cutout portrait flush with the bottom of the yellow square */}
              <div className="relative z-10 h-full w-full overflow-visible">
                <Image
                  src={siteConfig.hero.portrait.src}
                  alt={siteConfig.hero.portrait.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 95vw, 520px"
                  className="-translate-x-20 scale-[1.53] origin-bottom object-contain object-bottom transition-transform duration-500 hover:scale-[1.56]"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll-down indicator */}
        <div className="mt-14 flex justify-center lg:mt-16">
          <a
            href="#skills"
            className="group inline-flex flex-col items-center gap-2 text-xs font-semibold tracking-widest text-muted uppercase transition-colors hover:text-charcoal"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-charcoal/20 transition-colors group-hover:border-mustard group-hover:bg-mustard group-hover:text-charcoal"
            >
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
