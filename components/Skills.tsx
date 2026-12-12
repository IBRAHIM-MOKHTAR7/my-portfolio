import FadeIn from "@/components/FadeIn";
import Icon from "@/components/Icon";
import { SKILL_CATEGORIES } from "@/lib/skills";

export default function Skills() {
  return (
    <div className="mt-10 space-y-16">
      {SKILL_CATEGORIES.map((cat, catIndex) => (
        <FadeIn key={cat.category}>
          <section>
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm text-accent">
                {String(catIndex + 1).padStart(2, "0")}
              </span>
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                {cat.category}
              </h2>
              <span aria-hidden="true" className="h-px flex-1 bg-border" />
              <span className="font-mono text-xs text-muted">
                {cat.skills.length} skills
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cat.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="group rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent"
                >
                  <div className="flex items-center gap-3">
                    {skill.icon ? (
                      <Icon
                        src={skill.icon}
                        size={28}
                        invert={skill.iconInvert}
                        className="transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border font-mono text-xs text-muted transition-colors group-hover:border-accent group-hover:text-accent">
                        {skill.name.charAt(0)}
                      </span>
                    )}
                    <h3 className="font-medium text-foreground">
                      {skill.name}
                    </h3>
                  </div>
                  {skill.description && (
                    <p className="mt-3 text-sm leading-6 text-muted">
                      {skill.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </FadeIn>
      ))}
    </div>
  );
}
