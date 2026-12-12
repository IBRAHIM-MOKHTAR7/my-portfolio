import Link from "next/link";
import { NAV_LINKS } from "@/lib/navigation";
import { SITE } from "@/lib/site";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-lg font-semibold tracking-tight">
            IM<span className="text-accent">.</span>
          </p>
          <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
            {SITE.title} — building maintainable web applications.
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-3 inline-block text-sm text-muted transition-colors hover:text-accent"
          >
            {SITE.email}
          </a>
        </div>

        <nav aria-label="Footer">
          <p className="font-mono text-xs text-accent">Pages</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-xs text-accent">Elsewhere</p>
          <ul className="mt-3 space-y-2">
            <li>
              <a
                href={SITE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={SITE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto w-full max-w-6xl px-6 py-5 text-xs text-muted">
          © {YEAR} {SITE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
