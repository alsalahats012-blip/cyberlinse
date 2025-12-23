import { z } from "zod";
import { insertLinkScanSchema, attacks, statistics } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  attacks: {
    list: {
      method: "GET" as const,
      path: "/api/attacks",
      responses: {
        200: z.array(z.custom<typeof attacks.$inferSelect>()),
      },
    },
    get: {
      method: "GET" as const,
      path: "/api/attacks/:slug",
      responses: {
        200: z.custom<typeof attacks.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
  statistics: {
    list: {
      method: "GET" as const,
      path: "/api/statistics",
      responses: {
        200: z.array(z.custom<typeof statistics.$inferSelect>()),
      },
    },
  },
  scanner: {
    scan: {
      method: "POST" as const,
      path: "/api/scan",
      input: z.object({ url: z.string().url() }),
      responses: {
        200: z.object({
          url: z.string(),
          isSuspicious: z.boolean(),
          threatType: z.string().optional(),
          riskScore: z.number(),
          tips: z.array(z.string()),
        }),
        400: errorSchemas.validation,
      },
    },
    history: {
      method: "GET" as const,
      path: "/api/scans/recent",
      responses: {
        200: z.array(z.custom<typeof statistics.$inferSelect>()), // Reusing generic select type for simplicity or custom
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
