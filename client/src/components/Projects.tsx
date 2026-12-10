import { useState } from "react";
import { motion } from "framer-motion";
import { useProjects } from "@/hooks/use-projects";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ProjectDialog } from "./ProjectDialog";
import { Cpu, Loader2 } from "lucide-react";

export function Projects() {
  const { data: projects, isLoading } = useProjects();
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-secondary font-mono text-xl md:text-2xl mr-4">02.</span>
            Deployed Models
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-secondary to-transparent rounded-full" />
        </motion.div>

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 text-secondary animate-spin" />
          </div>
        ) : projects && projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card 
                  className="glass-card hover-glow cursor-pointer overflow-hidden group h-full flex flex-col" 
                  onClick={() => setSelectedId(project.id)}
                >
                  <div className="h-48 w-full bg-gradient-to-br from-card via-background to-secondary/10 relative border-b border-white/5">
                    <div className="absolute inset-0 bg-secondary/5 group-hover:bg-transparent transition-colors duration-500 matrix-bg opacity-30" />
                    <Cpu className="w-16 h-16 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/10 group-hover:text-secondary/80 group-hover:scale-110 transition-all duration-500" />
                    <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-sm px-2 py-1 border border-white/10 rounded font-mono text-[10px] text-secondary">
                      {project.technique}
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="font-display group-hover:text-secondary transition-colors">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">{project.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-xl bg-black/20">
            <Cpu className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground font-mono">No models currently deployed in this environment.</p>
          </div>
        )}
      </div>

      <ProjectDialog id={selectedId} onClose={() => setSelectedId(null)} />
    </section>
  );
}
