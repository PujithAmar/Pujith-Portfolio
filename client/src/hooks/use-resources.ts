import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { Resource } from "@shared/schema";

export function useResources() {
  return useQuery<Resource[]>({
    queryKey: [api.resources.list.path],
    queryFn: async () => {
      const res = await fetch(api.resources.list.path);
      if (!res.ok) throw new Error("Failed to fetch resources");
      return await res.json();
    }
  });
}
