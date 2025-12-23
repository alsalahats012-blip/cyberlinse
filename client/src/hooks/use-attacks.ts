import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useAttacks() {
  return useQuery({
    queryKey: [api.attacks.list.path],
    queryFn: async () => {
      const res = await fetch(api.attacks.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch attacks");
      return api.attacks.list.responses[200].parse(await res.json());
    },
  });
}

export function useAttack(slug: string) {
  return useQuery({
    queryKey: [api.attacks.get.path, slug],
    queryFn: async () => {
      const url = buildUrl(api.attacks.get.path, { slug });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch attack details");
      return api.attacks.get.responses[200].parse(await res.json());
    },
    enabled: !!slug,
  });
}
