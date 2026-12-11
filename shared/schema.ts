import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  technique: text("technique").notNull(),
  description: text("description").notNull(),
  problemStatement: text("problem_statement").notNull(),
  methodology: text("methodology").notNull(),
  techStack: text("tech_stack").notNull(),
  role: text("role").notNull(),
  impact: text("impact").notNull(),
  linkDemo: text("link_demo"),
  linkGithub: text("link_github"),
  imageUrl: text("image_url"),
});

export const resources = pgTable("resources",{
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  url: text("url").notNull(),
  description: text("description"),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertProjectSchema = createInsertSchema(projects).omit({ id: true });
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Project = typeof projects.$inferSelect;

export const insertResourceSchema = createInsertSchema(resources).omit({ id: true });
export type InsertResource = z.infer<typeof insertResourceSchema>;
export type Resource = typeof resources.$inferSelect;

export const insertMessageSchema = createInsertSchema(messages, {
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().email("Please enter a valid email address"),
  message: z.string().trim().min(1, "Message is required"),
}).omit({ id: true, createdAt: true });
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type Message = typeof messages.$inferSelect;
