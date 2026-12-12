import Hero from "@/components/Hero";
import SkillsMarquee from "@/components/SkillsMarquee";
import About from "@/components/About";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <>
      <Hero />
      <SkillsMarquee />
      <section id="about" className="scroll-mt-16 py-24">
        <div className="mx-auto w-full max-w-6xl px-6">
          <About />
        </div>
      </section>
      <Projects />
    </>
  );
}
