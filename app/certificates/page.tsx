import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Certificates from "@/components/Certificates";

export const metadata: Metadata = {
  title: "Certificates",
  description: "Courses and certifications I have completed along the way.",
};

export default function CertificatesPage() {
  return (
    <main className="pt-32 pb-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <PageHeader
          title="Certificates"
          description="Courses and certifications I have earned — with verification links where available."
        />
        <div className="mt-12">
          <Certificates />
        </div>
      </div>
    </main>
  );
}
