import Link from "next/link";

export default function CertificateNotFound() {
  return (
    <main className="pt-32 pb-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="rounded-lg border border-dashed border-border p-12 text-center">
          <p className="font-mono text-sm text-accent">404</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
            Certificate not found
          </h1>
          <p className="mx-auto mt-3 max-w-md text-muted">
            This certificate doesn&apos;t exist — it may have been renamed or
            removed.
          </p>
          <Link
            href="/certificates"
            className="mt-6 inline-block rounded-md border border-accent px-4 py-2 text-sm text-accent transition-colors hover:bg-accent hover:text-background"
          >
            ← Back to certificates
          </Link>
        </div>
      </div>
    </main>
  );
}
