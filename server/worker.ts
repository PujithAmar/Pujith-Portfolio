import { asc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import { z } from "zod";
import { api } from "@shared/routes";
import { messages, projects, resources } from "@shared/schema";
import { sendContactNotification } from "./email";

const { Client } = pg;

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

async function withDb<T>(
  connectionString: string,
  fn: (db: ReturnType<typeof drizzle>) => Promise<T>,
): Promise<T> {
  const client = new Client({ connectionString });
  await client.connect();
  try {
    return await fn(drizzle(client));
  } finally {
    await client.end().catch(() => {});
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (!url.pathname.startsWith("/api")) {
      return env.ASSETS.fetch(request);
    }

    try {
      if (request.method === "GET" && url.pathname === api.projects.list.path) {
        const data = await withDb(env.HYPERDRIVE.connectionString, (db) =>
          db.select().from(projects).orderBy(asc(projects.id)),
        );
        return json(data);
      }

      if (request.method === "GET" && url.pathname.startsWith("/api/projects/")) {
        const idSegment = url.pathname.slice("/api/projects/".length);
        const id = Number(idSegment);
        if (!Number.isInteger(id) || id <= 0) {
          return json({ message: "Project not found" }, 404);
        }

        const [project] = await withDb(env.HYPERDRIVE.connectionString, (db) =>
          db.select().from(projects).where(eq(projects.id, id)),
        );
        if (!project) {
          return json({ message: "Project not found" }, 404);
        }
        return json(project);
      }

      if (request.method === "GET" && url.pathname === api.resources.list.path) {
        const data = await withDb(env.HYPERDRIVE.connectionString, (db) =>
          db.select().from(resources).orderBy(asc(resources.id)),
        );
        return json(data);
      }

      if (request.method === "POST" && url.pathname === api.messages.create.path) {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return json({ message: "Invalid JSON body" }, 400);
        }

        const input = api.messages.create.input.parse(body);
        const [created] = await withDb(env.HYPERDRIVE.connectionString, (db) =>
          db.insert(messages).values(input).returning(),
        );
        await sendContactNotification(input, {
          apiKey: env.RESEND_API_KEY,
          toEmail: env.CONTACT_NOTIFY_EMAIL,
        });
        return json(created, 201);
      }

      return json({ message: "Not Found" }, 404);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return json(
          {
            message: err.errors[0].message,
            field: err.errors[0].path.join("."),
          },
          400,
        );
      }

      console.error(
        JSON.stringify({
          message: "API request failed",
          method: request.method,
          path: url.pathname,
          error: err instanceof Error ? err.message : String(err),
        }),
      );
      return json({ message: "Internal Server Error" }, 500);
    }
  },
} satisfies ExportedHandler<Env>;
