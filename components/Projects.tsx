import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import FadeIn from "@/components/FadeIn";
import ProjectCard from "@/components/ProjectCard";
import { FEATURED_PROJECTS } from "@/lib/projects";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionHeading num="01" title="Featured Projects" />
          <Link
            href="/projects"
            className="text-sm text-accent transition-colors hover:text-foreground"
          >
            View all projects →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project, index) => (
            <FadeIn key={project.slug} delay={index * 0.1}>
              <ProjectCard project={project} index={index} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
