import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProjectsGallery from "@/components/ProjectsGallery";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A collection of full stack projects built with modern JavaScript and TypeScript.",
};

export default function ProjectsPage() {
  return (
    <main className="pt-32 pb-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <PageHeader
          title="Projects"
          description="Things I have built while learning full stack development — filter by technology or search by name."
        />
        <ProjectsGallery />
      </div>
    </main>
  );
}
