import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useProject } from "@/hooks/use-projects";
import { Loader2, Github, ExternalLink, Activity, Target, Zap, Wrench } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ProjectDialogProps {
  id: number | null;
  onClose: () => void;
}

export function ProjectDialog({ id, onClose }: ProjectDialogProps) {
  const { data: project, isLoading } = useProject(id);

  return (
    <Dialog open={id !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl glass-panel border-primary/20 p-0 overflow-hidden bg-background/95">
        {isLoading || !project ? (
          <div className="h-[60vh] flex items-center justify-center flex-col gap-4 text-primary">
            <Loader2 className="w-8 h-8 animate-spin" />
            <p className="font-mono text-sm animate-pulse">Fetching execution logs...</p>
          </div>
        ) : (
          <ScrollArea className="h-[85vh] max-h-[800px]">
            <div className="p-6 sm:p-8">
              <DialogHeader className="mb-8">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <div className="font-mono text-sm text-secondary mb-2 uppercase tracking-widest">{project.technique}</div>
                    <DialogTitle className="text-3xl md:text-4xl font-bold neon-text-glow">{project.title}</DialogTitle>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    {project.linkGithub && (
                      <Button variant="outline" size="icon" className="border-white/10 hover:border-primary hover:text-primary transition-colors" asChild>
                        <a href={project.linkGithub} target="_blank" rel="noreferrer"><Github className="w-4 h-4" /></a>
                      </Button>
                    )}
                    {project.linkDemo && (
                      <Button className="bg-primary/20 text-primary hover:bg-primary hover:text-background transition-colors" asChild>
                        <a href={project.linkDemo} target="_blank" rel="noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" /> Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
                <DialogDescription className="text-lg mt-4 text-muted-foreground leading-relaxed">
                  {project.description}
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-8">
                  <section>
                    <h4 className="flex items-center gap-2 font-semibold text-lg mb-3 border-b border-white/5 pb-2">
                      <Target className="w-5 h-5 text-destructive" /> Problem Statement
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{project.problemStatement}</p>
                  </section>
                  
                  <section>
                    <h4 className="flex items-center gap-2 font-semibold text-lg mb-3 border-b border-white/5 pb-2">
                      <Activity className="w-5 h-5 text-accent" /> Methodology
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{project.methodology}</p>
                  </section>
                </div>

                <div className="space-y-8">
                  <section>
                    <h4 className="flex items-center gap-2 font-semibold text-lg mb-3 border-b border-white/5 pb-2">
                      <Zap className="w-5 h-5 text-primary" /> Impact & Results
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">{project.impact}</p>
                  </section>
                  
                  <section>
                    <h4 className="flex items-center gap-2 font-semibold text-lg mb-3 border-b border-white/5 pb-2">
                      <Wrench className="w-5 h-5 text-secondary" /> Technical Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.split(',').map(tech => (
                        <span key={tech.trim()} className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-md text-xs font-mono">
                          {tech.trim()}
                        </span>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-2">My Role</h4>
                    <p className="text-sm font-medium">{project.role}</p>
                  </section>
                </div>
              </div>
            </div>
          </ScrollArea>
        )}
      </DialogContent>
    </Dialog>
  );
}
