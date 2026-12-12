import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Skills from "@/components/Skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technologies I work with: React, Next.js, TypeScript, Node.js, NestJS, PostgreSQL, and more.",
};

export default function SkillsPage() {
  return (
    <main className="pt-32 pb-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <PageHeader
          title="Skills"
          description="The technologies I use to build modern web applications — grouped by where they live in the stack."
        />
        <div className="mt-12">
          <Skills />
        </div>
      </div>
    </main>
  );
}
