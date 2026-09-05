import Hero from "@/components/landing/Hero";
import About from "@/components/landing/About";
import Experience from "@/components/landing/Experience";
import Projects from "@/components/landing/Projects";
import Skills from "@/components/landing/Skills";
import Activity from "@/components/landing/Activity";
import Contact from "@/components/landing/Contact";
import { projects } from "@/config/Projects";

/** a full-bleed interruption between the dense sections */
function Interruption({ text, note }: { text: string; note: string }) {
  return (
    <div className="relative border-y border-ink bg-ink py-2.5 text-paper">
      <div className="mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-2 px-5 sm:px-8">
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.3em]">
          {text}
        </span>
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-paper/60">
          {note}
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Interruption text="built · broken · fixed" note="scroll for the receipts" />
      <About />
      <Experience />
      <Interruption
        text="archive follows"
        note={`${String(projects.length).padStart(3, "0")} items on file`}
      />
      <Projects />
      <Skills />
      <Activity />
      <Contact />
    </>
  );
}
