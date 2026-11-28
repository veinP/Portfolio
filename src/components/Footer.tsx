import Link from "next/link";
import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { siteConfig } from "@/data/site";

const iconMap = {
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
  Email: Mail,
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-offwhite/10 bg-charcoal text-offwhite">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div className="flex items-center gap-3.5">
            <Link
              href="/#home"
              className="relative flex h-10 w-10 items-center justify-center rounded-sm bg-offwhite text-sm font-extrabold tracking-tight text-charcoal"
              aria-label="Back to top"
            >
              {siteConfig.monogram}
              <span
                aria-hidden="true"
                className="absolute -right-1 -bottom-1 h-2.5 w-2.5 rounded-[2px] bg-mustard"
              />
            </Link>
            <div>
              <p className="text-sm font-bold text-offwhite">
                {siteConfig.fullName}
              </p>
              <p className="text-xs text-offwhite/60">
                {siteConfig.role} &middot; {siteConfig.location}
              </p>
            </div>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="text-xs font-medium text-offwhite/70 transition-colors hover:text-mustard"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-2.5">
            {siteConfig.socials.map((social) => {
              const Icon = iconMap[social.name];
              const isExternal = social.href.startsWith("http");
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-sm border border-offwhite/15 text-offwhite/80 transition-colors hover:border-mustard hover:bg-mustard hover:text-charcoal"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 border-t border-offwhite/10 pt-6 text-xs text-offwhite/50">
          <p>
            &copy; {currentYear} {siteConfig.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
