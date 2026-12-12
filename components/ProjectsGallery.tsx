"use client";

import { useMemo, useState } from "react";
import FadeIn from "@/components/FadeIn";
import ProjectCard from "@/components/ProjectCard";
import { PROJECTS, ALL_TECHNOLOGIES } from "@/lib/projects";

export default function ProjectsGallery() {
  const [query, setQuery] = useState("");
  const [activeTech, setActiveTech] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return PROJECTS.filter((project) => {
      const matchesQuery =
        normalizedQuery === "" ||
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.shortDescription.toLowerCase().includes(normalizedQuery);

      const matchesTech =
        activeTech === null || project.technologies.includes(activeTech);

      return matchesQuery && matchesTech;
    });
  }, [query, activeTech]);

  return (
    <div className="mt-10">
      <div className="max-w-xl">
        <label htmlFor="project-search" className="sr-only">
          Search projects
        </label>
        <input
          id="project-search"
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name or description..."
          className="w-full rounded-md border border-border bg-surface px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/30"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTech(null)}
          aria-pressed={activeTech === null}
          className={`rounded-md border px-3 py-1.5 text-sm transition-colors ${
            activeTech === null
              ? "border-accent text-accent"
              : "border-border text-muted hover:text-foreground"
          }`}
        >
          All
        </button>
        {ALL_TECHNOLOGIES.map((tech) => (
          <button
            key={tech}
            type="button"
            onClick={() => setActiveTech(tech)}
            aria-pressed={activeTech === tech}
            className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
              activeTech === tech
                ? "border-accent text-accent"
                : "border-border text-muted hover:text-foreground"
            }`}
          >
            {tech}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {filteredProjects.length}{" "}
        {filteredProjects.length === 1 ? "project" : "projects"} found
      </p>

      {filteredProjects.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <FadeIn key={project.slug} delay={index * 0.05}>
              <ProjectCard project={project} index={index} />
            </FadeIn>
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-lg border border-dashed border-border p-12 text-center">
          <p className="text-muted">No projects match your search.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveTech(null);
            }}
            className="mt-3 text-sm text-accent transition-colors hover:text-foreground"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
