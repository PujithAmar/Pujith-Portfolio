import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMessageSchema, type InsertMessage } from "@shared/schema";
import { useCreateMessage } from "@/hooks/use-messages";
import { useToast } from "@/hooks/use-toast";

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Send, Loader2, Mail, MapPin, TerminalSquare, PaperclipIcon } from "lucide-react";
import { Document } from "postcss";

export function Contact() {
  const { toast } = useToast();
  const createMessage = useCreateMessage();
  
  const form = useForm<InsertMessage>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (data: InsertMessage) => {
    createMessage.mutate(data, {
      onSuccess: () => {
        toast({
          title: "Transmission Successful",
          description: "Your message has been received. I will respond shortly.",
          className: "bg-primary/20 border-primary text-primary-foreground",
        });
        form.reset();
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "Transmission Failed",
          description: error.message,
        });
      }
    });
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-primary font-mono text-xl md:text-2xl mr-4">04.</span>
            Establish Connection
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg text-muted-foreground mb-8">
              Whether you're looking to build an intelligent system, need technical consultation, or just want to discuss the future of AI, my inbox is always open.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 text-primary">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Email Address</h4>
                  <p className="font-mono text-sm">pujithamar@gmail.com</p>
                  <p className="font-mono text-sm">pujithamar@outlook.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center border border-secondary/20 text-secondary">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Location Respo </h4>
                  <p className="font-mono text-sm">Amaravathi, A.P / Remote</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center border border-accent/20 text-accent">
                  <TerminalSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Social Graph</h4>
                  <div className="flex gap-4 mt-1">
                    <a href="https://github.com/PujithAmar" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors font-mono text-sm">GitHub</a>
                    <a href="https://www.linkedin.com/in/pujithamar" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors font-mono text-sm">LinkedIn</a>
                    <a href="https://www.instagram.com/pujith2u" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors font-mono text-sm">Insta</a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <PaperclipIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold">Resume Node</div>
                    <a
                      href="/resume.pdf"
                      download
                      className="inline-block mt-1 px-3 py-1 text-xs font-mono border border-primary/40 rounded-md hover:bg-primary/10 hover:border-primary transition-all"
                    >
                      Download Resume
                    </a>
                  </div>
                </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-panel p-8 rounded-xl border-primary/20">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-mono text-primary">Identity</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your name" className="bg-black/50 border-white/10 focus-visible:ring-primary focus-visible:border-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-mono text-primary">Return Address</FormLabel>
                        <FormControl>
                          <Input placeholder="kungfupanda007@example.com" type="email" className="bg-black/50 border-white/10 focus-visible:ring-primary focus-visible:border-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-mono text-primary">Payload</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Describe your project or inquiry..." className="min-h-[120px] bg-black/50 border-white/10 focus-visible:ring-primary focus-visible:border-primary resize-none" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                    disabled={createMessage.isPending}
                  >
                    {createMessage.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Transmitting...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Execute Send
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
