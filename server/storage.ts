import { asc } from "drizzle-orm";
import { db } from "./db";
import { projects, resources } from "@shared/schema";

export const storage = {
  async getProjects() {
    return await db.select().from(projects).orderBy(asc(projects.id));
  },

  async getProject(id: number) {
    const result = await db.select().from(projects);
    return result.find((p) => p.id === id);
  },

  async getResources() {
    return await db.select().from(resources).orderBy(asc(resources.id));
  },

  async createMessage(data: any) {
    // If you have messages table
    return data;
  },
};