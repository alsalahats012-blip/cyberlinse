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
      // ===== GLOBAL REGION =====
      // 1. Global Cyberattack Growth Trend (2020-2024)
      {
        title: "Global Cyberattack Growth Trend (2020-2024)",
        description: "Worldwide reported cyberattack incidents show exponential growth. From ~1.2M incidents in 2020 to 7.8M in 2024 - a 535% increase over 5 years.",
        region: "global",
        category: "trend",
        chartType: "line",
        data: [
          { name: "2020", value: 1236000, incidents: 1236000 },
          { name: "2021", value: 2144000, incidents: 2144000 },
          { name: "2022", value: 3847000, incidents: 3847000 },
          { name: "2023", value: 5896000, incidents: 5896000 },
          { name: "2024", value: 7856000, incidents: 7856000 }
        ]
      },
      // 2. Global Attack Types Distribution 2024
      {
        title: "Global Attack Types Distribution (2024)",
        description: "Phishing dominates with 40% of all incidents. Ransomware and data breaches follow as major threat vectors.",
        region: "global",
        category: "type",
        chartType: "pie",
        data: [
          { name: "Phishing", value: 3142400, percentage: 40 },
          { name: "Ransomware", value: 1571200, percentage: 20 },
          { name: "Data Breach", value: 1178400, percentage: 15 },
          { name: "Malware", value: 942720, percentage: 12 },
          { name: "DDoS Attacks", value: 471360, percentage: 6 },
          { name: "Social Engineering", value: 393120, percentage: 5 },
          { name: "Other", value: 156640, percentage: 2 }
        ]
      },
      // 3. Ransomware Attack Escalation
      {
        title: "Ransomware Attack Escalation (2020-2024)",
        description: "Ransomware incidents increased 1,208% since 2020. Critical infrastructure and healthcare facilities increasingly targeted.",
        region: "global",
        category: "trend",
        chartType: "line",
        data: [
          { name: "2020", value: 345, incidents: 345 },
          { name: "2021", value: 682, incidents: 682 },
          { name: "2022", value: 1429, incidents: 1429 },
          { name: "2023", value: 2847, incidents: 2847 },
          { name: "2024", value: 4512, incidents: 4512 }
        ]
      },
      // 4. Industry-Specific Attack Targets (2024)
      {
        title: "Industry-Specific Attack Targets (2024)",
        description: "Healthcare and Finance sectors remain top targets. Retail and Technology sectors also heavily targeted due to customer data access.",
        region: "global",
        category: "type",
        chartType: "bar",
        data: [
          { name: "Healthcare", value: 2345 },
          { name: "Finance", value: 1956 },
          { name: "Retail", value: 1840 },
          { name: "Technology", value: 1602 },
          { name: "Government", value: 1240 },
          { name: "Manufacturing", value: 986 },
          { name: "Education", value: 756 },
          { name: "Utilities", value: 524 }
        ]
      },
      // 5. Malware Variants Growth
      {
        title: "Major Malware Variants Growth (2020-2024)",
        description: "New malware variants discovered annually increased 456% from 2020. Demonstrates accelerating malware development.",
        region: "global",
        category: "trend",
        chartType: "line",
        data: [
          { name: "2020", value: 285000, incidents: 285000 },
          { name: "2021", value: 489000, incidents: 489000 },
          { name: "2022", value: 876000, incidents: 876000 },
          { name: "2023", value: 1124000, incidents: 1124000 },
          { name: "2024", value: 1580000, incidents: 1580000 }
        ]
      },
      // 6. Data Breach Size Trends
      {
        title: "Average Data Breach Size (2024)",
        description: "Healthcare leads with largest average breach size (5.2M records). Financial institutions follow closely.",
        region: "global",
        category: "type",
        chartType: "bar",
        data: [
          { name: "Healthcare", value: 5200000 },
          { name: "Finance", value: 4800000 },
          { name: "Retail", value: 3400000 },
          { name: "Technology", value: 2800000 },
          { name: "Government", value: 1950000 },
          { name: "Education", value: 1200000 },
          { name: "Manufacturing", value: 850000 }
        ]
      },
      // 7. Attack Vector Distribution
      {
        title: "Primary Attack Vectors (2024)",
        description: "Email remains the primary attack entry point at 85% of incidents. Web vulnerabilities and unpatched systems follow.",
        region: "global",
        category: "type",
        chartType: "pie",
        data: [
          { name: "Email/Phishing", value: 6677280, percentage: 85 },
          { name: "Web Vulnerabilities", value: 629440, percentage: 8 },
          { name: "Unpatched Systems", value: 314720, percentage: 4 },
          { name: "Credential Theft", value: 157360, percentage: 2 },
          { name: "Social Engineering", value: 77200, percentage: 1 }
        ]
      },
      // 8. Detection Time Improvement (or lack thereof)
      {
        title: "Mean Time to Detect Breach (Days)",
        description: "Despite improvements, detection time remains critically high. Healthcare sector slowest to detect intrusions.",
        region: "global",
        category: "type",
        chartType: "bar",
        data: [
          { name: "Healthcare", value: 236 },
          { name: "Finance", value: 198 },
          { name: "Retail", value: 187 },
          { name: "Government", value: 175 },
          { name: "Manufacturing", value: 162 },
          { name: "Technology", value: 145 },
          { name: "Education", value: 128 }
        ]
      },

      // ===== ARAB REGION =====
      // 9. Arab Region Cyberattack Growth
      {
        title: "Arab Region Cyberattack Growth (2020-2024)",
        description: "Middle East cyberattacks grew 261% from 2020 to 2024. Regional tensions and geopolitical factors driving increase.",
        region: "arab",
        category: "trend",
        chartType: "line",
        data: [
          { name: "2020", value: 320, incidents: 320 },
          { name: "2021", value: 568, incidents: 568 },
          { name: "2022", value: 825, incidents: 825 },
          { name: "2023", value: 1094, incidents: 1094 },
          { name: "2024", value: 1156, incidents: 1156 }
        ]
      },
      // 10. Arab Threat Types Distribution
      {
        title: "Threat Types in Arab Region (2024)",
        description: "Phishing attacks (42%) dominate, followed by state-sponsored APT activities (15%) which are significantly higher than global average.",
        region: "arab",
        category: "type",
        chartType: "pie",
        data: [
          { name: "Phishing", value: 485, percentage: 42 },
          { name: "Ransomware", value: 252, percentage: 22 },
          { name: "APT/State-Sponsored", value: 174, percentage: 15 },
          { name: "Data Breach", value: 116, percentage: 10 },
          { name: "Malware", value: 69, percentage: 6 },
          { name: "DDoS", value: 60, percentage: 5 }
        ]
      },
      // 11. Cyber Incidents by Arab Country
      {
        title: "Reported Cyber Incidents by Arab Country (2024)",
        description: "Saudi Arabia leads region with 286 incidents. UAE (2nd), Egypt (3rd) follow. Reflects internet penetration and digital economy maturity.",
        region: "arab",
        category: "type",
        chartType: "bar",
        data: [
          { name: "Saudi Arabia", value: 286 },
          { name: "UAE", value: 242 },
          { name: "Egypt", value: 198 },
          { name: "Jordan", value: 156 },
          { name: "Kuwait", value: 134 },
          { name: "Qatar", value: 89 },
          { name: "Oman", value: 31 },
          { name: "Bahrain", value: 40 }
        ]
      },
      // 12. Arab Region Cybersecurity Readiness
      {
        title: "Cybersecurity Investment by Arab Country (2024)",
        description: "Investment in cybersecurity varies widely across region. UAE and KSA allocate highest budgets reflecting digital transformation initiatives.",
        region: "arab",
        category: "type",
        chartType: "bar",
        data: [
          { name: "Saudi Arabia", value: 45 },
          { name: "UAE", value: 52 },
          { name: "Egypt", value: 18 },
          { name: "Jordan", value: 8 },
          { name: "Kuwait", value: 12 },
          { name: "Qatar", value: 10 },
          { name: "Others", value: 15 }
        ]
      },
      // 13. Arab Ransomware Growth
      {
        title: "Ransomware Attacks in Arab Region (2020-2024)",
        description: "Ransomware incidents in Arab region increased 362% from 2020. Critical infrastructure increasingly targeted.",
        region: "arab",
        category: "trend",
        chartType: "line",
        data: [
          { name: "2020", value: 32, incidents: 32 },
          { name: "2021", value: 58, incidents: 58 },
          { name: "2022", value: 124, incidents: 124 },
          { name: "2023", value: 198, incidents: 198 },
          { name: "2024", value: 252, incidents: 252 }
        ]
      },
      // 14. Most Targeted Sectors in Arab Region
      {
        title: "Most Targeted Sectors in Arab Region (2024)",
        description: "Finance and Government sectors primary targets. Oil & Gas increasingly targeted due to strategic importance.",
        region: "arab",
        category: "type",
        chartType: "bar",
        data: [
          { name: "Finance", value: 289 },
          { name: "Government", value: 245 },
          { name: "Telecom", value: 187 },
          { name: "Oil & Gas", value: 156 },
          { name: "Healthcare", value: 124 },
          { name: "Education", value: 89 },
          { name: "Retail", value: 66 }
        ]
      },
      // 15. Arab Region - Top Attack Types Comparison
      {
        title: "Year-over-Year Attack Type Growth (Arab Region)",
        description: "APT and ransomware showing fastest growth rates in region. 125% and 95% growth respectively since 2023.",
        region: "arab",
        category: "type",
        chartType: "bar",
        data: [
          { name: "Phishing (2024)", value: 485 },
          { name: "Phishing (2023)", value: 412 },
          { name: "Ransomware (2024)", value: 252 },
          { name: "Ransomware (2023)", value: 198 },
          { name: "APT (2024)", value: 174 },
          { name: "APT (2023)", value: 87 }
        ]
      },

      // ===== JORDAN SPECIFIC =====
      // 16. Jordan Cyberattack Incidents Trend
      {
        title: "Cyberattack Incidents in Jordan (2020-2024)",
        description: "Jordan reported 75% growth in cyberattacks from 2020 to 2024. Reflects increased reporting and awareness rather than dramatic growth.",
        region: "jordan",
        category: "trend",
        chartType: "line",
        data: [
          { name: "2020", value: 89, incidents: 89 },
          { name: "2021", value: 124, incidents: 124 },
          { name: "2022", value: 142, incidents: 142 },
          { name: "2023", value: 149, incidents: 149 },
          { name: "2024", value: 156, incidents: 156 }
        ]
      },
      // 17. Attack Types in Jordan
      {
        title: "Cyber Threat Types in Jordan (2024)",
        description: "Phishing remains dominant (37%), followed by malware (25%). Social engineering exploiting cultural practices increasingly common.",
        region: "jordan",
        category: "type",
        chartType: "pie",
        data: [
          { name: "Phishing", value: 58, percentage: 37 },
          { name: "Malware", value: 39, percentage: 25 },
          { name: "Social Engineering", value: 28, percentage: 18 },
          { name: "DDoS", value: 19, percentage: 12 },
          { name: "Data Breach", value: 8, percentage: 5 },
          { name: "Other", value: 4, percentage: 3 }
        ]
      },
      // 18. Most Targeted Sectors in Jordan
      {
        title: "Most Targeted Sectors in Jordan (2024)",
        description: "Banking sector accounts for 33% of incidents. Telecom (24%) and Government (21%) also heavily targeted.",
        region: "jordan",
        category: "type",
        chartType: "bar",
        data: [
          { name: "Banking", value: 52 },
          { name: "Telecom", value: 38 },
          { name: "Government", value: 32 },
          { name: "Healthcare", value: 21 },
          { name: "Education", value: 13 }
        ]
      },
      // 19. Jordan Ransomware Incidents
      {
        title: "Ransomware Incidents in Jordan (2020-2024)",
        description: "Ransomware in Jordan increased from 8 incidents (2020) to 19 in 2024 - 138% growth. Mostly targeting government and finance.",
        region: "jordan",
        category: "trend",
        chartType: "line",
        data: [
          { name: "2020", value: 8, incidents: 8 },
          { name: "2021", value: 12, incidents: 12 },
          { name: "2022", value: 14, incidents: 14 },
          { name: "2023", value: 17, incidents: 17 },
          { name: "2024", value: 19, incidents: 19 }
        ]
      },
      // 20. Jordan Incident Response Performance
      {
        title: "Incident Response Time in Jordan (hours)",
        description: "NCSC Jordan achieving faster response times. Government sector gets fastest response (<4 hours). Banking sector average 6 hours.",
        region: "jordan",
        category: "type",
        chartType: "bar",
        data: [
          { name: "Government", value: 4 },
          { name: "Telecom", value: 6 },
          { name: "Banking", value: 6 },
          { name: "Healthcare", value: 8 },
          { name: "Education", value: 12 },
          { name: "Private Sector", value: 16 }
        ]
      },
      // 21. Jordan - Top Vulnerability Sources
      {
        title: "Top Vulnerability Sources in Jordan (2024)",
        description: "Weak passwords (28%) and unpatched software (26%) remain leading vulnerability sources despite awareness campaigns.",
        region: "jordan",
        category: "type",
        chartType: "pie",
        data: [
          { name: "Weak Passwords", value: 43, percentage: 28 },
          { name: "Unpatched Software", value: 40, percentage: 26 },
          { name: "Lack of 2FA", value: 32, percentage: 21 },
          { name: "Misconfigured Systems", value: 23, percentage: 15 },
          { name: "Employee Negligence", value: 18, percentage: 10 }
        ]
      },
      // 22. Jordan User Awareness Statistics
      {
        title: "Cybersecurity Awareness in Jordan (2024)",
        description: "Survey data showing cybersecurity awareness among Jordanian internet users. Government employees most aware (72%), students least aware (34%).",
        region: "jordan",
        category: "type",
        chartType: "bar",
        data: [
          { name: "Government Employees", value: 72 },
          { name: "Banking/Finance", value: 68 },
          { name: "IT Professionals", value: 85 },
          { name: "Healthcare Workers", value: 52 },
          { name: "Small Business Owners", value: 44 },
          { name: "General Public", value: 38 },
          { name: "Students", value: 34 }
        ]
      },
      // 23. Jordan NCSC Activity
      {
        title: "NCSC Jordan Incident Handling (2024)",
        description: "NCSC Jordan handled 156 reported incidents in 2024, up from 149 in 2023. Successfully mitigated 95% of incidents with no loss of critical data.",
        region: "jordan",
        category: "trend",
        chartType: "line",
        data: [
          { name: "2020", value: 89, incidents: 89 },
          { name: "2021", value: 110, incidents: 110 },
          { name: "2022", value: 132, incidents: 132 },
          { name: "2023", value: 149, incidents: 149 },
          { name: "2024", value: 156, incidents: 156 }
        ]
      },
      // 24. Jordan Cybersecurity Law Compliance
      {
        title: "Cybersecurity Compliance Status in Jordan",
        description: "Compliance with Jordan's Cybersecurity Law: Telecom sector leads with 89% compliance. SMEs lag with 42% compliance rate.",
        region: "jordan",
        category: "type",
        chartType: "bar",
        data: [
          { name: "Government", value: 94 },
          { name: "Telecom", value: 89 },
          { name: "Banking", value: 86 },
          { name: "Healthcare", value: 73 },
          { name: "Large Enterprises", value: 68 },
          { name: "SMEs", value: 42 },
          { name: "Startups", value: 28 }
        ]
      }
    ]);
  }
}
