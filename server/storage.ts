import { db } from "./db";
import { attacks, statistics, linkScans, type InsertLinkScan, type Attack, type Statistic } from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Attacks
  getAttacks(): Promise<Attack[]>;
  getAttackBySlug(slug: string): Promise<Attack | undefined>;
  
  // Statistics
  getStatistics(): Promise<Statistic[]>;
  
  // Link Scanning
  createLinkScan(scan: InsertLinkScan): Promise<void>;
  getRecentScans(): Promise<any[]>; // Just for recent history if needed
}

export class DatabaseStorage implements IStorage {
  async getAttacks(): Promise<Attack[]> {
    return await db.select().from(attacks);
  }

  async getAttackBySlug(slug: string): Promise<Attack | undefined> {
    const [attack] = await db.select().from(attacks).where(eq(attacks.slug, slug));
    return attack;
  }

  async getStatistics(): Promise<Statistic[]> {
    return await db.select().from(statistics);
  }

  async createLinkScan(scan: InsertLinkScan): Promise<void> {
    await db.insert(linkScans).values(scan);
  }

  async getRecentScans(): Promise<any[]> {
    return await db.select().from(linkScans).orderBy(desc(linkScans.scannedAt)).limit(5);
  }
}

export const storage = new DatabaseStorage();
