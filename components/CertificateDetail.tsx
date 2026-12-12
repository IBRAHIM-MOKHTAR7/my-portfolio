import Link from "next/link";
import Image from "next/image";
import type { Certificate } from "@/lib/certificates";

export default function CertificateDetail({
  certificate,
  index,
}: {
  certificate: Certificate;

  index: number;
}) {
  return (
    <article>
      <Link
        href="/certificates"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
      >
        <span aria-hidden="true">←</span> All certificates
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-sm text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            {certificate.verificationUrl && (
              <a
                href={certificate.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-accent px-3 py-1.5 text-sm text-accent transition-colors hover:bg-accent hover:text-background"
              >
                Verify credential ↗
              </a>
            )}
            {certificate.credentialId && certificate.verificationUrl && (
              <span className="rounded-md border border-border px-3 py-1.5 font-mono text-sm text-muted">
                ID: {certificate.credentialId}
              </span>
            )}
            {certificate.credentialId && !certificate.verificationUrl && (
              <span className="font-mono text-sm text-muted">
                ID: {certificate.credentialId}
              </span>
            )}
          </div>
        </div>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {certificate.title}
        </h1>

        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
          Issued by{" "}
          <span className="text-foreground">{certificate.issuer}</span> in{" "}
          <span className="text-foreground">{certificate.issuedAt}</span>.
        </p>
      </header>

      {certificate.image && (
        <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-lg border border-border bg-white p-3">
          <Image
            src={certificate.image}
            alt={`${certificate.title} certificate`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1152px"
            className="object-contain"
          />
        </div>
      )}

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Issuer
          </p>
          <p className="mt-3 text-sm leading-6 text-muted">
            {certificate.issuer}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Issued At
          </p>
          <p className="mt-3 text-sm leading-6 text-muted">
            {certificate.issuedAt}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Skills
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {certificate.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-muted"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
