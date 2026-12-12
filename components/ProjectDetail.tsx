import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectDetail({
  project,
  index,
}: {
  project: Project;

  index: number;
}) {
  return (
    <article>
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
      >
        <span aria-hidden="true">←</span> All projects
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-sm text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
              >
                GitHub ↗
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-accent px-3 py-1.5 text-sm text-accent transition-colors hover:bg-accent hover:text-background"
              >
                Live Demo ↗
              </a>
            )}
          </div>
        </div>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
          {project.summary}
        </p>
      </header>

      {project.image && (
        <div className="relative mt-10 aspect-video overflow-hidden rounded-lg border border-border bg-surface">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 896px"
            className="object-cover"
          />
        </div>
      )}

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Problem
          </p>
          <p className="mt-3 text-sm leading-6 text-muted">{project.problem}</p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            My role
          </p>
          <p className="mt-3 text-sm leading-6 text-muted">{project.role}</p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Stack
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {project.highlights.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Highlights
          </h2>
          <ul className="mt-6 space-y-3">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-3 text-base leading-7 text-muted"
              >
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                {highlight}
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.features.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            How it works
          </h2>
          <div className="mt-6 space-y-5">
            {project.features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-lg border border-border bg-surface p-6"
              >
                <h3 className="text-lg font-medium text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-muted">
                  {feature.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mt-16 rounded-lg border border-accent/40 bg-accent-glow p-6">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">
          Outcome
        </p>
        <p className="mt-3 text-base leading-7 text-foreground">
          {project.outcome}
        </p>
      </section>
    </article>
  );
}
