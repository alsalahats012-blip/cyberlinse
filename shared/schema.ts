import { pgTable, text, serial, jsonb, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Cyber Attacks Section
export const attacks = pgTable("attacks", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  shortDescription: text("short_description").notNull(),
  fullDescription: text("full_description").notNull(),
  mechanism: text("mechanism").notNull(), // How it works
  signs: text("signs").array().notNull(), // Signs of attack
  prevention: text("prevention").array().notNull(), // Practical steps
  authorities: text("authorities").notNull(), // Who to contact (e.g. Jordan NCSC)
  icon: text("icon").notNull(), // Icon name
});

// Statistics Section
export const statistics = pgTable("statistics", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  region: text("region").notNull(), // 'global', 'arab', 'jordan'
  category: text("category").notNull(), // 'trend', 'type'
  chartType: text("chart_type").notNull(), // 'bar', 'pie', 'line'
  data: jsonb("data").notNull(), // JSON data for charts
});

// Link Checker Section (History/Logs)
export const linkScans = pgTable("link_scans", {
  id: serial("id").primaryKey(),
  url: text("url").notNull(),
  isSuspicious: boolean("is_suspicious").notNull(),
  threatType: text("threat_type"), // 'phishing', 'malware', etc. or null
  scannedAt: timestamp("scanned_at").defaultNow(),
});

// Schemas
export const insertAttackSchema = createInsertSchema(attacks).omit({ id: true });
export const insertStatisticSchema = createInsertSchema(statistics).omit({ id: true });
export const insertLinkScanSchema = createInsertSchema(linkScans).omit({ id: true, scannedAt: true });

// Types
export type Attack = typeof attacks.$inferSelect;
export type Statistic = typeof statistics.$inferSelect;
export type LinkScan = typeof linkScans.$inferSelect;

export type InsertLinkScan = z.infer<typeof insertLinkScanSchema>;

// API Types
export type ScanLinkRequest = { url: string };
export type ScanLinkResponse = {
  url: string;
  isSuspicious: boolean;
  threatType?: string;
  riskScore: number; // 0-100
  tips: string[];
};
