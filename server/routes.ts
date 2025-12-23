import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { db } from "./db";
import { attacks, statistics } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Attacks
  app.get(api.attacks.list.path, async (req, res) => {
    const data = await storage.getAttacks();
    res.json(data);
  });

  app.get(api.attacks.get.path, async (req, res) => {
    const data = await storage.getAttackBySlug(req.params.slug);
    if (!data) return res.status(404).json({ message: "Attack not found" });
    res.json(data);
  });

  // Statistics
  app.get(api.statistics.list.path, async (req, res) => {
    const data = await storage.getStatistics();
    res.json(data);
  });

  // Scanner
  app.post(api.scanner.scan.path, async (req, res) => {
    try {
      const { url } = api.scanner.scan.input.parse(req.body);
      
      // Simple Heuristic Simulation for Education
      let isSuspicious = false;
      let threatType = undefined;
      let riskScore = 10;
      let tips = ["Always verify the sender.", "Check for HTTPS."];

      const suspiciousPatterns = ["http:", "login", "bank", "verify", "account", "update", "free"];
      
      if (url.length > 50) {
        riskScore += 20;
        tips.push("Long URLs can hide malicious redirects.");
      }

      if (suspiciousPatterns.some(p => url.toLowerCase().includes(p))) {
        riskScore += 30;
        if (url.includes("bank") || url.includes("login")) {
           isSuspicious = true;
           threatType = "Phishing";
           riskScore = 85;
           tips.push("This URL mimics banking or login pages. Be extremely cautious.");
        }
      }

      if (!url.startsWith("https")) {
        riskScore += 20;
        tips.push("Connection is not secure (HTTP). Do not enter personal data.");
      }

      // Save scan result
      await storage.createLinkScan({
        url,
        isSuspicious,
        threatType,
      });

      res.json({
        url,
        isSuspicious,
        threatType,
        riskScore: Math.min(riskScore, 99),
        tips
      });
      
    } catch (err) {
       res.status(400).json({ message: "Invalid URL" });
    }
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

// Seed Data Function
export async function seedDatabase() {
  const existingAttacks = await storage.getAttacks();
  if (existingAttacks.length === 0) {
    await db.insert(attacks).values([
      {
        slug: "phishing",
        title: "Phishing",
        shortDescription: "Deceptive emails or messages to steal data.",
        fullDescription: "Phishing is a type of social engineering where an attacker sends a fraudulent message designed to trick a person into revealing sensitive information to the attacker or to deploy malicious software on the victim's infrastructure like ransomware.",
        mechanism: "Attackers masquerade as a trusted entity (bank, Google, boss) and send links to fake login pages.",
        signs: ["Urgent language", "Mismatched URLs", "Request for sensitive info", "Generic greetings"],
        prevention: ["Verify sender email", "Don't click suspicious links", "Enable 2FA"],
        authorities: "Jordan National Cyber Security Center (NCSC) - Report to 911 or ncsc.jo",
        icon: "MailWarning"
      },
      {
        slug: "ddos",
        title: "DDoS",
        shortDescription: "Overwhelming a system to make it unavailable.",
        fullDescription: "A Distributed Denial-of-Service (DDoS) attack involves multiple compromised computer systems attacking a target, such as a server, website, or other network resource, and causing a denial of service for users of the targeted resource.",
        mechanism: "Botnets flood the target server with traffic, exhausting its bandwidth or processing power.",
        signs: ["Website unavailable", "Slow performance", "Specific services unreachable"],
        prevention: ["Traffic monitoring", "CDN usage", "Firewalls"],
        authorities: "Jordan NCSC",
        icon: "ServerCrash"
      },
      {
        slug: "mitm",
        title: "Man-in-the-Middle (MITM)",
        shortDescription: "Intercepting communication between two parties.",
        fullDescription: "A Man-in-the-Middle attack is a general term for when a perpetrator positions themself in a conversation between a user and an application—either to eavesdrop or to impersonate one of the parties, making it appear as if a normal exchange of information is underway.",
        mechanism: "Attacker intercepts public Wi-Fi or uses ARP spoofing to relay messages.",
        signs: ["Certificate errors", "Slow connection", "Unexpected disconnections"],
        prevention: ["Use HTTPS", "Avoid public Wi-Fi", "Use VPN"],
        authorities: "Jordan NCSC",
        icon: "Network"
      },
       {
        slug: "malware",
        title: "Malware",
        shortDescription: "Malicious software designed to harm devices.",
        fullDescription: "Malware, or malicious software, is any program or file that is intentionally harmful to a computer, network, or server. Types include computer viruses, worms, Trojan horses, ransomware, and spyware.",
        mechanism: "Installed via malicious attachments, infected USBs, or software vulnerabilities.",
        signs: ["System slowdown", "Pop-ups", "New icons on desktop", "Battery draining fast"],
        prevention: ["Antivirus software", "Update OS regularly", "Don't download unknown files"],
        authorities: "Jordan NCSC",
        icon: "Bug"
      }
    ]);

    await db.insert(statistics).values([
      {
        title: "Global Phishing Trends",
        description: "Phishing remains the most common attack vector globally.",
        region: "Global",
        category: "trend",
        chartType: "pie",
        data: { "Phishing": 45, "Ransomware": 25, "Breaches": 15, "Other": 15 }
      },
      {
        title: "Regional Threat Landscape (Arab World)",
        description: "Increase in cyber attacks in the Middle East region (2024).",
        region: "Arab World",
        category: "trend",
        chartType: "bar",
        data: { "Saudi Arabia": 30, "UAE": 25, "Jordan": 15, "Egypt": 20, "Other": 10 }
      },
       {
        title: "Top Attack Types in Jordan",
        description: "Based on NCSC reports for the last quarter.",
        region: "Jordan",
        category: "type",
        chartType: "bar",
        data: { "Phishing": 40, "Malware": 30, "Social Eng": 20, "DDoS": 10 }
      }
    ]);
  }
}
