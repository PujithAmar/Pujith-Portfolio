import { motion } from "framer-motion";
import { BrainCircuit, Server, AppWindow, Database } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const SKILL_CATEGORIES = [
  {
    title: "AI & Machine Learning",
    icon: <BrainCircuit className="h-6 w-6 text-primary" />,
    skills: ["PyTorch", "TensorFlow", "Transformers", "Computer Vision", "NLP"]
  },
  {
    title: "Backend Systems",
    icon: <Database className="h-6 w-6 text-primary" />,
    skills: ["Python", "FastAPI", "Node.js", "Supabase", "SQL"]
  },
  {
    title: "Frontend Engineering",
    icon: <AppWindow className="h-6 w-6 text-accent" />,
    skills: ["React", "TypeScript", "CSS", "Framer Motion", "Figma"]
  },
  {
    title: "Data Science",
    icon: <Server className="h-6 w-6 text-secondary" />,
    skills: ["PostgreSQL", "Preprocessors", "Seaborn", "Redis", "NLTK"]
  }
];

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-primary font-mono text-xl md:text-2xl mr-4">01.</span>
            System Architecture
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Hi, I'm Pujith Amar Sunkavalli — a Machine Learning Engineer passionate about AI and human-computer interaction. I craft intuitive, high-performance interfaces that make complex models accessible and delightful. With expertise in adaptive neural systems and full-stack development, I transform sophisticated ML algorithms into seamless applications—bridging cutting-edge research with practical, human-centered design.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When I'm not training models or optimizing database queries, you can find me exploring the latest research papers, contributing to open-source tools, and searching for the perfect terminal theme.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {SKILL_CATEGORIES.map((category, idx) => (
              <Card key={idx} className="glass-card hover-glow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    {category.icon}
                    <h3 className="font-semibold">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map(skill => (
                      <span key={skill} className="px-2 py-1 text-xs font-mono bg-white/5 rounded border border-white/10 text-muted-foreground hover:text-white hover:border-primary/50 transition-colors cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
