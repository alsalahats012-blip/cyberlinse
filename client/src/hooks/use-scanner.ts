import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { type ScanLinkRequest } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useScanLink() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: ScanLinkRequest) => {
      // Validate input using Zod before sending
      const validated = api.scanner.scan.input.parse(data);
      
      const res = await fetch(api.scanner.scan.path, {
        method: api.scanner.scan.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.scanner.scan.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Scan failed. Please try again.");
      }

      return api.scanner.scan.responses[200].parse(await res.json());
    },
    onError: (error: Error) => {
      toast({
        title: "Scan Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
