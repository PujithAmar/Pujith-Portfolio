import { motion } from "framer-motion";
import { ChevronDown, Code2, Network } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative pt-20">
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '6s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            SYSTEM.STATUS === "ONLINE"
          </div>
          
          <h1 className="font-black mb-6 leading-[1.1] tracking-tight">
            <span className="text-5xl sm:text-6xl lg:text-8xl">
              Pujith Amar
            </span>
            <br />
            <span className="neon-text text-5xl sm:text-6xl lg:text-8xl">
              Sunkavalli
            </span>
            <br />
            <br />
            <span className="text-2xl sm:text-3xl lg:text-4xl opacity-80">
              An AI Engineer & ML Innovator
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl font-light leading-relaxed">
            Ai & Machine Learning Expert & Prompt Engineer creating adaptive systems, neural networks, and beautiful interfaces. Bridging the gap between complex algorithms and human experience.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all" asChild>
              <a href="#projects">
                <Network className="mr-2 h-5 w-5" />
                View Neural Nets
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-white/10 hover:border-secondary/50 hover:bg-secondary/10 font-mono transition-all" asChild>
              <a href="#contact">
                <Code2 className="mr-2 h-5 w-5" />
                Init.Connection()
              </a>
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce"
      >
        <a href="#about" aria-label="Scroll down">
          <ChevronDown className="h-8 w-8 opacity-50" />
        </a>
      </motion.div>
    </section>
  );
}
