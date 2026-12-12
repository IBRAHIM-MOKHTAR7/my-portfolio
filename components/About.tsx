import FadeIn from "@/components/FadeIn";
import { ABOUT } from "@/lib/site";

export default function About() {
  return (
    <>
      <FadeIn>
        <div className="max-w-3xl space-y-4">
          {ABOUT.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="leading-7 text-muted">
              {paragraph}
            </p>
          ))}
        </div>

        <dl className="mt-12 grid max-w-3xl grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
          {ABOUT.facts.map((fact) => (
            <div key={fact.label} className="flex items-baseline gap-3">
              <dt className="font-mono text-sm text-accent">{fact.label}</dt>
              <dd className="text-sm text-muted">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </FadeIn>
    </>
  );
}
