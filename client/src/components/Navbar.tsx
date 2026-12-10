import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 w-full z-50 glass-panel border-x-0 border-t-0 py-4"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <a href="#hero" className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors group">
          <Terminal className="w-6 h-6 group-hover:rotate-12 transition-transform" />
          <span className="font-display font-bold text-xl tracking-widest">
            PUJITH<span className="text-foreground">.DEV</span>
          </span>
        </a>
        
        <div className="hidden md:flex gap-8 text-sm font-mono text-muted-foreground">
          <a href="#about" className="hover:text-primary transition-colors hover:neon-text-glow">// about</a>
          <a href="#projects" className="hover:text-primary transition-colors hover:neon-text-glow">// projects</a>
          <a href="#resources" className="hover:text-primary transition-colors hover:neon-text-glow">// resources</a>
          <a href="#contact" className="hover:text-primary transition-colors hover:neon-text-glow">// contact</a>
        </div>
      </div>
    </motion.nav>
  );
}
