"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const sectionIds = siteConfig.navigation.map((item) => item.id);

    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 140;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (nearBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    window.addEventListener("hashchange", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
    };
  }, [isHome]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const currentActive = isHome
    ? activeSection
    : pathname.startsWith("/projects")
      ? "portfolio"
      : "";

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-charcoal/10 bg-offwhite/95 backdrop-blur-sm"
          : "border-b border-transparent bg-offwhite/85"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 lg:px-8">
        {/* Monogram Logo */}
        <Link
          href="/#home"
          className="group flex items-center gap-3 focus-visible:rounded-sm"
          aria-label={`${siteConfig.displayName} — Back to Home`}
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-sm bg-charcoal text-sm font-extrabold tracking-tight text-offwhite transition-transform duration-200 group-hover:-translate-y-0.5">
            {siteConfig.monogram}
            <span
              aria-hidden="true"
              className="absolute -right-1 -bottom-1 h-2.5 w-2.5 rounded-[2px] bg-mustard"
            />
          </span>
          <span className="hidden text-sm font-bold tracking-tight text-charcoal sm:inline">
            Vein Pangilinan
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex md:items-center md:gap-1">
          {siteConfig.navigation.map((item) => {
            const isActive = currentActive === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setActiveSection(item.id)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-charcoal font-semibold"
                    : "text-muted hover:text-charcoal"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute right-4 bottom-0.5 left-4 h-[2.5px] bg-mustard"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={siteConfig.resumePath}
            download={siteConfig.resumeFileName}
            className="hidden items-center gap-2 rounded-sm bg-mustard px-4 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-mustard-hover md:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-charcoal/15 text-charcoal transition-colors hover:bg-lightgray/60 md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-charcoal/10 bg-offwhite md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
              {siteConfig.navigation.map((item) => {
                const isActive = currentActive === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-sm px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-mustard/20 font-semibold text-charcoal"
                        : "text-muted hover:bg-lightgray/50 hover:text-charcoal"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-mustard"
                      />
                    )}
                  </Link>
                );
              })}
              <a
                href={siteConfig.resumePath}
                download={siteConfig.resumeFileName}
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-sm bg-mustard px-4 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-mustard-hover"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
