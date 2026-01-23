import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";
import Background from "@/components/Background";
// import Feature108Demo from "@/components/Feature108Demo";

export default function Home() {
  return (
    <main className="bg-zinc-950 min-h-screen selection:bg-emerald-500/30">
      <Background />
      <Navbar />

      <div className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
        {/* Uncomment to add Feature108 component: */}
        {/* <Feature108Demo /> */}
      </div>
    </main>
  );
}
