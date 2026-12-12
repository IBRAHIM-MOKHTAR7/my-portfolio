import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/ProjectDetail";
import {
  ALL_PROJECT_SLUGS,
  getOtherProjects,
  getProjectBySlug,
} from "@/lib/projects";

export function generateStaticParams() {
  return ALL_PROJECT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
      ...(project.image ? { images: [project.image] } : {}),
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const index = ALL_PROJECT_SLUGS.indexOf(project.slug);
  const others = getOtherProjects(project.slug);

  return (
    <main className="pt-32 pb-24">
      <div className="mx-auto w-full max-w-4xl px-6">
        <ProjectDetail project={project} index={index} />

        {others.length > 0 && (
          <section className="mt-20 border-t border-border pt-12">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Other projects
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-4">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  href={`/projects/${other.slug}`}
                  className="group rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent"
                >
                  <p className="font-mono text-xs text-accent">
                    {String(ALL_PROJECT_SLUGS.indexOf(other.slug) + 1).padStart(
                      2,
                      "0",
                    )}
                  </p>
                  <h3 className="mt-2 font-medium text-foreground transition-colors group-hover:text-accent">
                    {other.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {other.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
