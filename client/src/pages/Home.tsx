import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Resources } from "@/components/Resources";
import { Contact } from "@/components/Contact";
import { Terminal } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden selection:bg-primary/30">
      {/* Background Matrix/Grid Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none matrix-bg opacity-[0.15]"></div>

      {/* Gradient Orbs for atmosphere */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[150px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[150px] pointer-events-none z-0"></div>

      {/* Navbar */}
      <Navbar />

      {/* Main Content with Section IDs for Scroll Navigation */}
      <main className="relative z-10">
        <section id="hero">
          <Hero />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="resources">
          <Resources />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5 relative z-10 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Terminal className="w-5 h-5" />
            <span className="font-mono text-sm">
              © {new Date().getFullYear()} PujithAmar // No Rights Recived.
            </span>
          </div>
          <div className="font-mono text-xs text-muted-foreground">
            Built with React, Tailwind, & Framer Motion
          </div>
        </div>
      </footer>
    </div>
  );
}
