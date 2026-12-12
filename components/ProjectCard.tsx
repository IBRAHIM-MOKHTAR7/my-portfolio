import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article className="group relative flex h-full flex-col rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent">
      {project.image && (
        <div className="relative mb-5 aspect-video overflow-hidden rounded-md border border-border">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      <div className="flex items-center justify-between">
        <span className="font-mono text-sm text-accent">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="relative z-10 flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              GitHub
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>

      <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
        <Link
          href={`/projects/${project.slug}`}
          className="transition-colors before:absolute before:inset-0 before:content-[''] group-hover:text-accent"
        >
          {project.title}
        </Link>
      </h3>

      <p className="mt-2 text-sm leading-6 text-muted">
        {project.shortDescription}
      </p>

      <div className="mt-4 space-y-3 text-sm">
        <p className="text-muted">
          <span className="text-foreground">Problem: </span>
          {project.problem}
        </p>
        <p className="text-muted">
          <span className="text-foreground">My role: </span>
          {project.role}
        </p>
      </div>

      <ul className="mt-5 flex flex-wrap gap-2 pt-4">
        {project.technologies.map((tech) => (
          <li
            key={tech}
            className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>

      <Link
        href={`/projects/${project.slug}`}
        className="relative z-10 mt-5 inline-flex items-center gap-1.5 text-sm text-accent transition-colors hover:text-foreground"
      >
        View case study
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
