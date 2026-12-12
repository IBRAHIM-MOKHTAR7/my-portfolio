import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CertificateDetail from "@/components/CertificateDetail";
import {
  ALL_CERTIFICATE_SLUGS,
  getCertificateBySlug,
  getOtherCertificates,
} from "@/lib/certificates";

export function generateStaticParams() {
  return ALL_CERTIFICATE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const certificate = getCertificateBySlug(slug);

  if (!certificate) {
    return { title: "Certificate not found" };
  }

  return {
    title: `${certificate.title} — ${certificate.issuer}`,
    description: `Certificate issued by ${certificate.issuer} in ${certificate.issuedAt}.`,
    openGraph: {
      title: `${certificate.title} — ${certificate.issuer}`,
      description: `Certificate issued by ${certificate.issuer} in ${certificate.issuedAt}.`,
      type: "article",
      ...(certificate.image ? { images: [certificate.image] } : {}),
    },
  };
}

export default function CertificatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="pt-32 pb-24">
      <div className="mx-auto w-full max-w-4xl px-6">
        <Suspense fallback={<CertificatePageSkeleton />}>
          <CertificateContent params={params} />
        </Suspense>
      </div>
    </main>
  );
}

async function CertificateContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const certificate = getCertificateBySlug(slug);

  if (!certificate) {
    notFound();
  }

  const index = ALL_CERTIFICATE_SLUGS.indexOf(certificate.slug);
  const others = getOtherCertificates(certificate.slug);

  return (
    <>
      <CertificateDetail certificate={certificate} index={index} />

      {others.length > 0 && (
        <section className="mt-20 border-t border-border pt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Other certificates
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-4">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/certificates/${other.slug}`}
                className="group rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent"
              >
                <p className="font-mono text-xs text-accent">
                  {String(
                    ALL_CERTIFICATE_SLUGS.indexOf(other.slug) + 1,
                  ).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-medium text-foreground transition-colors group-hover:text-accent">
                  {other.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {other.issuer} — {other.issuedAt}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function CertificatePageSkeleton() {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Loading certificate details</span>
      <div aria-hidden="true">
        <div className="h-5 w-36 animate-pulse rounded bg-surface" />
        <div className="mt-8 h-12 max-w-xl animate-pulse rounded bg-surface" />
        <div className="mt-5 h-8 max-w-sm animate-pulse rounded bg-surface" />
        <div className="mt-10 aspect-[4/3] animate-pulse rounded-lg border border-border bg-surface" />
      </div>
    </div>
  );
}
