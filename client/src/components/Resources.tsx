import { motion } from "framer-motion";
import { useResources } from "@/hooks/use-resources";
import { ExternalLink, BookOpen, Loader2 } from "lucide-react";
import type { Resource } from "@shared/schema";

export function Resources() {
  const { data: resources, isLoading } = useResources();

  const grouped = resources?.reduce((acc, resource) => {
    acc[resource.category] = acc[resource.category] || [];
    acc[resource.category].push(resource);
    return acc;
  }, {} as Record<string, Resource[]>);

  return (
    <section id="resources" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-accent font-mono text-xl md:text-2xl mr-4">03.</span>
            Knowledge Base
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent to-transparent rounded-full" />
        </motion.div>

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 text-accent animate-spin" />
          </div>
        ) : grouped && Object.keys(grouped).length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {Object.entries(grouped).map(([category, items], idx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-semibold flex items-center gap-3 border-b border-white/5 pb-4">
                  <BookOpen className="w-6 h-6 text-accent" />
                  {category}
                </h3>
                <ul className="space-y-4">
                  {items.map(item => (
                    <li key={item.id} className="group">
                      <a href={item.url} target="_blank" rel="noreferrer" className="block p-4 rounded-lg bg-white/5 border border-transparent hover:bg-white/10 hover:border-accent/30 transition-all">
                        <div className="flex justify-between items-center mb-1">
                          <h4 className="font-medium group-hover:text-accent transition-colors">{item.title}</h4>
                          <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                        </div>
                        {item.description && (
                          <p className="text-sm text-muted-foreground mt-2">{item.description}</p>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-xl bg-black/20">
            <p className="text-muted-foreground font-mono">Knowledge base is currently empty.</p>
          </div>
        )}
      </div>
    </section>
  );
}
