import Link from "next/link";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import { CERTIFICATES } from "@/lib/certificates";

export default function Certificates() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {CERTIFICATES.map((certificate, index) => (
        <FadeIn key={certificate.slug} delay={index * 0.1}>
          <Link href={`/certificates/${certificate.slug}`} className="block">
            <article className="flex h-full flex-col rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent group">
              {certificate.image && (
                <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-md border border-border bg-white p-2">
                  <Image
                    src={certificate.image}
                    alt={certificate.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-contain"
                  />
                </div>
              )}

              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs text-accent">
                  {certificate.issuer}
                </p>
                <p className="font-mono text-xs text-muted">
                  {certificate.issuedAt}
                </p>
              </div>

              <h3 className="mt-3 text-base font-semibold leading-6 tracking-tight text-foreground">
                {certificate.title}
              </h3>

              <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                {certificate.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          </Link>
        </FadeIn>
      ))}
    </div>
  );
}
