import FadeIn from "@/components/FadeIn";
import { SITE } from "@/lib/site";

export default function Contact() {
  return (
    <FadeIn>
      <div className="max-w-2xl">
        <p className="text-lg leading-8 text-muted">
          I&apos;m open to junior full stack opportunities and interesting
          projects. The fastest way to reach me is WhatsApp — or use whichever
          channel you prefer.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-accent-strong"
          >
            WhatsApp
          </a>

          <a
            href={SITE.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Telegram
          </a>

          <a
            href={SITE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            LinkedIn
          </a>

          <a
            href={SITE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            GitHub
          </a>
        </div>

        <p className="mt-8 font-mono text-sm text-muted">{SITE.email}</p>
      </div>
    </FadeIn>
  );
}
