import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { Project } from "@shared/schema";

export function useProjects() {
  return useQuery<Project[]>({
    queryKey: [api.projects.list.path],
    queryFn: async () => {
      const res = await fetch(api.projects.list.path);
      if (!res.ok) throw new Error("Failed to fetch projects");
      return await res.json();
    }
  });
}

export function useProject(id: number | null) {
  return useQuery<Project>({
    queryKey: [api.projects.get.path, id],
    queryFn: async () => {
      if (id === null) throw new Error("No ID provided");
      const url = buildUrl(api.projects.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) throw new Error("Project not found");
      if (!res.ok) throw new Error("Failed to fetch project");
      return await res.json();
    },
    enabled: id !== null,
  });
}
