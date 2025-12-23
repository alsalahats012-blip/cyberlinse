import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useStatistics() {
  return useQuery({
    queryKey: [api.statistics.list.path],
    queryFn: async () => {
      const res = await fetch(api.statistics.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch statistics");
      return api.statistics.list.responses[200].parse(await res.json());
    },
  });
}
