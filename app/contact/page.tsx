import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch — I am open to junior full stack opportunities and interesting projects.",
};

export default function ContactPage() {
  return (
    <main className="pt-32 pb-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <PageHeader
          title="Get In Touch"
          description="Have a question or an opportunity? Send a message — I will get back to you as soon as I can."
        />
        <div className="mt-12">
          <Contact />
        </div>
      </div>
    </main>
  );
}
