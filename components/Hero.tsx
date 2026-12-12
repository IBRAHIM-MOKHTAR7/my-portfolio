"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import Scene3D from "@/components/Scene3D";
import { SITE } from "@/lib/site";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const entrance = (delay: number) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center scroll-mt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-full md:block md:w-[55%]"
      >
        <Scene3D />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <motion.div {...entrance(0.1)}>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-1.5 text-xs text-muted backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {SITE.availability}
          </span>
        </motion.div>

        <motion.h1
          {...entrance(0.22)}
          className="mt-6 text-5xl font-semibold tracking-tight text-foreground sm:text-7xl"
        >
          {SITE.name}
        </motion.h1>

        <motion.h2
          {...entrance(0.34)}
          className="mt-3 text-2xl font-medium tracking-tight text-accent sm:text-3xl"
        >
          {SITE.title}
        </motion.h2>

        <motion.p
          {...entrance(0.46)}
          className="mt-5 max-w-xl text-lg leading-8 text-muted"
        >
          {SITE.tagline}
        </motion.p>

        <motion.ul
          {...entrance(0.55)}
          className="mt-4 flex flex-wrap items-center font-mono text-xs text-muted"
        >
          {SITE.stack.map((tech, index) => (
            <li key={tech} className="flex items-center gap-3">
              {index > 0 && (
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
              )}
              {tech}
            </li>
          ))}
        </motion.ul>

        <motion.div
          {...entrance(0.64)}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/projects"
            className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-accent-strong"
          >
            View my work
          </Link>
          <Link
            href="/contact"
            className="rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Get in touch
          </Link>

          <span
            aria-hidden="true"
            className="mx-2 hidden h-6 w-px bg-border sm:block"
          />

          <div className="flex items-center gap-4">
            <a
              href={SITE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              GitHub
            </a>
            <a
              href={SITE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
