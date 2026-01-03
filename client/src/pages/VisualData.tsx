import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, Download, Code2 } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";
import {
  GlobalAttackGrowthChart,
  GlobalAttackTypesChart,
  GlobalRansomwareChart,
  GlobalIndustryTargetsChart,
  ArabAttackGrowthChart,
  ArabThreatTypesChart,
  ArabCountriesIncidentsChart,
  JordanAttackGrowthChart,
  JordanThreatTypesChart,
  JordanSectorTargetsChart,
  JordanRansomwareChart,
  JordanIncidentResponseChart,
  JordanVulnerabilitySourcesChart,
  JordanAwarenessChart,
} from "@/components/ChartComponents";

export default function VisualData() {
  const { t } = useLanguage();
  const [region, setRegion] = useState("global");
  const [showTechnicalReference, setShowTechnicalReference] = useState(false);

  const regionData = {
    global: {
      title: "Global Cybersecurity Landscape",
      subtitle: "Worldwide cyberattack trends and statistics",
      emoji: "🌍",
      techTitle: "Global Charts - Technical Reference",
      techSubtitle: "Chart.js implementation documentation and code examples",
      charts: [
        { name: "GlobalAttackGrowthChart", type: "Line Chart", description: "5-year cyberattack growth trend visualization" },
        { name: "GlobalAttackTypesChart", type: "Doughnut Chart", description: "Distribution of attack types by percentage" },
        { name: "GlobalRansomwareChart", type: "Bar Chart", description: "Ransomware incident escalation timeline" },
        { name: "GlobalIndustryTargetsChart", type: "Bar Chart", description: "Industry-specific attack targets and incident counts" },
      ]
    },
    arab: {
      title: "Arab Region Threat Intelligence",
      subtitle: "Middle East and North Africa cyber incidents",
      emoji: "🌐",
      techTitle: "Arab World Charts - Technical Reference",
      techSubtitle: "Chart.js implementation for Middle East and North Africa regional data",
      charts: [
        { name: "ArabAttackGrowthChart", type: "Line Chart", description: "Regional cyberattack growth over 5 years" },
        { name: "ArabThreatTypesChart", type: "Pie Chart", description: "Threat type distribution in Arab countries" },
        { name: "ArabCountriesIncidentsChart", type: "Bar Chart", description: "Incidents by individual Arab countries" },
      ]
    },
    jordan: {
      title: "Jordan Cyber Threat Report",
      subtitle: "National cybersecurity statistics",
      emoji: "🇯🇴",
      techTitle: "Jordan Charts - Technical Reference",
      techSubtitle: "Chart.js implementation for national cybersecurity data",
      charts: [
        { name: "JordanAttackGrowthChart", type: "Line Chart", description: "National cyberattack incidents timeline" },
        { name: "JordanThreatTypesChart", type: "Doughnut Chart", description: "Threat type distribution in Jordan" },
        { name: "JordanSectorTargetsChart", type: "Bar Chart", description: "Most targeted sectors in Jordan" },
        { name: "JordanRansomwareChart", type: "Line Chart", description: "Ransomware incident growth in Jordan" },
        { name: "JordanIncidentResponseChart", type: "Bar Chart", description: "Incident response time by sector" },
        { name: "JordanVulnerabilitySourcesChart", type: "Pie Chart", description: "Top vulnerability sources" },
        { name: "JordanAwarenessChart", type: "Bar Chart", description: "Cybersecurity awareness levels by demographic" },
      ]
    }
  };

  const info = regionData[region as keyof typeof regionData];

  const downloadChart = (chartTitle: string) => {
    alert(`Chart "${chartTitle}" download feature will be available in production.`);
  };

  return (
    <div className="min-h-screen py-12 bg-gradient-to-b from-background via-background to-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            <BarChart3 className="h-4 w-4" />
            Cybersecurity Visual Analytics
          </div>
          <h1 className="text-4xl font-display font-bold text-white mb-4">
            {info.emoji} {info.title}
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl">{info.subtitle}</p>
        </div>

        {/* Region Selection */}
        <div className="mb-12">
          <Tabs defaultValue="global" onValueChange={setRegion} className="w-full">
            <TabsList className="bg-secondary/50 border border-border mb-8">
              <TabsTrigger value="global" className="data-[state=active]:bg-primary">🌍 Global</TabsTrigger>
              <TabsTrigger value="arab" className="data-[state=active]:bg-primary">🌐 Arab World</TabsTrigger>
              <TabsTrigger value="jordan" className="data-[state=active]:bg-primary">🇯🇴 Jordan</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* STUDIES & INSIGHTS SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <Card className="bg-card/40 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="text-white text-lg">📊 Chart Types Used</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="border-l-4 border-accent pl-4">
                <p className="font-semibold text-accent">Line Charts</p>
                <p className="text-muted-foreground text-xs mt-1">Show attack growth trends over 5 years (2020-2024)</p>
              </div>
              <div className="border-l-4 border-primary pl-4">
                <p className="font-semibold text-primary">Pie & Doughnut Charts</p>
                <p className="text-muted-foreground text-xs mt-1">Display attack type distribution and proportions</p>
              </div>
              <div className="border-l-4 border-warning pl-4">
                <p className="font-semibold text-warning">Bar Charts</p>
                <p className="text-muted-foreground text-xs mt-1">Compare incidents across sectors and countries</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
            <CardHeader>
              <CardTitle className="text-white text-lg">🔍 Data Accuracy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="font-semibold text-primary mb-1">Educational Dataset</p>
                <p className="text-muted-foreground text-xs">Compiled from official NCSC reports and public threat intelligence</p>
              </div>
              <div>
                <p className="font-semibold text-primary mb-1">Real Metrics</p>
                <p className="text-muted-foreground text-xs">Represents actual cybersecurity incidents reported in 2024</p>
              </div>
              <div>
                <p className="font-semibold text-primary mb-1">University Project</p>
                <p className="text-muted-foreground text-xs">Data suitable for academic analysis and research</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* TECHNICAL REFERENCE SECTION - Collapsible */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center justify-between mb-6 cursor-pointer" onClick={() => setShowTechnicalReference(!showTechnicalReference)}>
            <div className="flex items-center gap-3">
              <Code2 className="h-6 w-6 text-amber-400" />
              <div>
                <h2 className="text-2xl font-bold text-white">Technical Reference - For Developers</h2>
                <p className="text-muted-foreground text-sm mt-1">Chart.js component library documentation</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              className="ml-4"
            >
              {showTechnicalReference ? "Hide" : "Show"} Reference
            </Button>
          </div>

          {showTechnicalReference && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Notice */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-2 border-blue-500/30 rounded-xl"
              >
                <div className="flex items-start gap-4">
                  <Code2 className="h-6 w-6 text-blue-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-white font-semibold mb-2">📍 Component Library Reference</h3>
                    <p className="text-muted-foreground text-sm">
                      This section documents all Chart.js components and their implementation. Scroll down to view interactive charts with actual live data.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Chart Components List */}
              <motion.div
                key={region}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-white mb-2">{info.techTitle}</h3>
                  <p className="text-muted-foreground">{info.techSubtitle}</p>
                </div>

                <div className="space-y-4">
                  {info.charts.map((chart, index) => (
                    <Card key={index} className="bg-card/40 backdrop-blur-sm border-border/50 overflow-hidden hover:border-primary/50 transition-all duration-300">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <CardTitle className="text-white text-lg flex items-center gap-2">
                              <Code2 className="h-5 w-5 text-primary" />
                              {chart.name}
                            </CardTitle>
                            <CardDescription className="mt-2">
                              <span className="inline-block bg-primary/20 text-primary px-2 py-1 rounded text-xs font-medium mr-2">
                                {chart.type}
                              </span>
                              {chart.description}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-2">Component Usage</p>
                            <pre className="bg-background/50 border border-border/30 rounded p-3 text-xs overflow-x-auto">
                              <code className="text-cyan-400">
{`import { ${chart.name} } from '@/components/ChartComponents';

<${chart.name} />`}
                              </code>
                            </pre>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">
                              📁 Location: <span className="text-primary font-mono">/client/src/components/ChartComponents.tsx</span>
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </motion.div>

        {/* INTERACTIVE CHARTS SECTION */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">📊 Interactive Visualizations</h2>
          <p className="text-muted-foreground">Live data charts and analytics</p>
        </div>

        {/* GLOBAL REGION CHARTS */}
        {region === "global" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Chart 1: Attack Growth Trend */}
            <Card className="bg-card/40 backdrop-blur-sm border-border/50 overflow-hidden">
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-white text-lg flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-accent" />
                    Global Cyberattack Growth (2020-2024)
                  </CardTitle>
                  <CardDescription>
                    Line chart showing 535% growth in reported cyberattack incidents over 5 years. From 1.2M incidents in 2020 to 7.8M in 2024.
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline" onClick={() => downloadChart("Global Attack Growth")}>
                  <Download className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="bg-background/30 rounded-lg p-6 min-h-[450px]">
                  <GlobalAttackGrowthChart />
                </div>
              </CardContent>
            </Card>

            {/* Chart 2: Attack Types Distribution */}
            <Card className="bg-card/40 backdrop-blur-sm border-border/50 overflow-hidden">
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-white text-lg flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    Global Attack Types Distribution (2024)
                  </CardTitle>
                  <CardDescription>
                    Doughnut chart displaying the proportion of different attack types. Phishing leads with 40% of all incidents (3.1M).
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline" onClick={() => downloadChart("Attack Types")}>
                  <Download className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="bg-background/30 rounded-lg p-6 min-h-[450px]">
                  <GlobalAttackTypesChart />
                </div>
              </CardContent>
            </Card>

            {/* Chart 3: Ransomware Escalation */}
            <Card className="bg-card/40 backdrop-blur-sm border-border/50 overflow-hidden">
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-white text-lg flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-destructive" />
                    Ransomware Attack Escalation (1,208% Growth)
                  </CardTitle>
                  <CardDescription>
                    Bar chart showing alarming increase in ransomware incidents from 345 in 2020 to 4,512 in 2024. Critical infrastructure heavily targeted.
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline" onClick={() => downloadChart("Ransomware")}>
                  <Download className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="bg-background/30 rounded-lg p-6 min-h-[450px]">
                  <GlobalRansomwareChart />
                </div>
              </CardContent>
            </Card>

            {/* Chart 4: Industry Targets */}
            <Card className="bg-card/40 backdrop-blur-sm border-border/50 overflow-hidden">
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-white text-lg">Industry-Specific Attack Targets (2024)</CardTitle>
                  <CardDescription>
                    Horizontal bar chart showing healthcare (2,345 incidents) and finance (1,956 incidents) as top targets due to sensitive data value.
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline" onClick={() => downloadChart("Industry Targets")}>
                  <Download className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="bg-background/30 rounded-lg p-6 min-h-[450px]">
                  <GlobalIndustryTargetsChart />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* ARAB REGION CHARTS */}
        {region === "arab" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Chart 1: Arab Growth Trend */}
            <Card className="bg-card/40 backdrop-blur-sm border-border/50 overflow-hidden">
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-white text-lg flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-accent" />
                    Arab Region Cyberattack Growth (261% Growth)
                  </CardTitle>
                  <CardDescription>
                    Line chart showing rapid increase in reported incidents across Arab countries from 320 in 2020 to 1,156 in 2024. Reflects geopolitical tensions and digital transformation.
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline" onClick={() => downloadChart("Arab Growth")}>
                  <Download className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="bg-background/30 rounded-lg p-6 min-h-[450px]">
                  <ArabAttackGrowthChart />
                </div>
              </CardContent>
            </Card>

            {/* Chart 2: Arab Threat Types */}
            <Card className="bg-card/40 backdrop-blur-sm border-border/50 overflow-hidden">
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-white text-lg flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    Threat Types in Arab Region (2024)
                  </CardTitle>
                  <CardDescription>
                    Pie chart showing phishing (42%) dominates, but state-sponsored APT activities (15%) are significantly higher than global average (2%), reflecting geopolitical activity.
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline" onClick={() => downloadChart("Arab Threats")}>
                  <Download className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="bg-background/30 rounded-lg p-6 min-h-[450px]">
                  <ArabThreatTypesChart />
                </div>
              </CardContent>
            </Card>

            {/* Chart 3: Incidents by Country */}
            <Card className="bg-card/40 backdrop-blur-sm border-border/50 overflow-hidden">
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-white text-lg">Cyber Incidents by Arab Country (2024)</CardTitle>
                  <CardDescription>
                    Horizontal bar chart showing Saudi Arabia leads with 286 incidents, followed by UAE (242) and Egypt (198). Reflects internet penetration and digital economy maturity.
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline" onClick={() => downloadChart("Arab Countries")}>
                  <Download className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="bg-background/30 rounded-lg p-6 min-h-[450px]">
                  <ArabCountriesIncidentsChart />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* JORDAN REGION CHARTS */}
        {region === "jordan" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Chart 1: Jordan Attack Growth */}
            <Card className="bg-card/40 backdrop-blur-sm border-border/50 overflow-hidden">
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-white text-lg flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-accent" />
                    Cyberattack Incidents in Jordan (75% Growth)
                  </CardTitle>
                  <CardDescription>
                    Line chart showing reported incidents growing from 89 in 2020 to 156 in 2024. Growth reflects improved reporting and increased awareness rather than dramatic increase.
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline" onClick={() => downloadChart("Jordan Growth")}>
                  <Download className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="bg-background/30 rounded-lg p-6 min-h-[450px]">
                  <JordanAttackGrowthChart />
                </div>
              </CardContent>
            </Card>

            {/* Chart 2: Jordan Threat Types */}
            <Card className="bg-card/40 backdrop-blur-sm border-border/50 overflow-hidden">
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-white text-lg flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    Cyber Threat Types in Jordan (2024)
                  </CardTitle>
                  <CardDescription>
                    Doughnut chart showing phishing (37%) and malware (25%) remain dominant. Social engineering (18%) exploiting cultural practices increasingly common.
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline" onClick={() => downloadChart("Jordan Threats")}>
                  <Download className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="bg-background/30 rounded-lg p-6 min-h-[450px]">
                  <JordanThreatTypesChart />
                </div>
              </CardContent>
            </Card>

            {/* Chart 3: Sector Targets */}
            <Card className="bg-card/40 backdrop-blur-sm border-border/50 overflow-hidden">
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-white text-lg">Most Targeted Sectors in Jordan (2024)</CardTitle>
                  <CardDescription>
                    Bar chart showing banking sector accounts for 33% of incidents (52), with telecom (24%) and government (21%) as secondary targets.
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline" onClick={() => downloadChart("Jordan Sectors")}>
                  <Download className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="bg-background/30 rounded-lg p-6 min-h-[450px]">
                  <JordanSectorTargetsChart />
                </div>
              </CardContent>
            </Card>

            {/* Chart 4: Ransomware */}
            <Card className="bg-card/40 backdrop-blur-sm border-border/50 overflow-hidden">
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-white text-lg flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-destructive" />
                    Ransomware Incidents in Jordan (138% Growth)
                  </CardTitle>
                  <CardDescription>
                    Line chart showing ransomware growth from 8 incidents (2020) to 19 in 2024. Mostly targeting government and finance sectors.
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline" onClick={() => downloadChart("Jordan Ransomware")}>
                  <Download className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="bg-background/30 rounded-lg p-6 min-h-[450px]">
                  <JordanRansomwareChart />
                </div>
              </CardContent>
            </Card>

            {/* Chart 5: Response Time */}
            <Card className="bg-card/40 backdrop-blur-sm border-border/50 overflow-hidden">
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-white text-lg">Incident Response Time in Jordan</CardTitle>
                  <CardDescription>
                    Horizontal bar chart showing NCSC Jordan achieving faster response times. Government sector gets fastest response (&lt;4 hours), while private sector averages 16 hours.
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline" onClick={() => downloadChart("Jordan Response Time")}>
                  <Download className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="bg-background/30 rounded-lg p-6 min-h-[450px]">
                  <JordanIncidentResponseChart />
                </div>
              </CardContent>
            </Card>

            {/* Chart 6: Vulnerability Sources */}
            <Card className="bg-card/40 backdrop-blur-sm border-border/50 overflow-hidden">
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-white text-lg">Top Vulnerability Sources in Jordan (2024)</CardTitle>
                  <CardDescription>
                    Pie chart showing weak passwords (28%) and unpatched software (26%) remain leading vulnerability sources despite awareness campaigns.
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline" onClick={() => downloadChart("Jordan Vulnerabilities")}>
                  <Download className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="bg-background/30 rounded-lg p-6 min-h-[450px]">
                  <JordanVulnerabilitySourcesChart />
                </div>
              </CardContent>
            </Card>

            {/* Chart 7: Awareness */}
            <Card className="bg-card/40 backdrop-blur-sm border-border/50 overflow-hidden">
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-white text-lg">Cybersecurity Awareness in Jordan (2024)</CardTitle>
                  <CardDescription>
                    Bar chart showing survey data on cybersecurity awareness. IT Professionals most aware (85%), students least aware (34%). Indicates need for education initiatives.
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline" onClick={() => downloadChart("Jordan Awareness")}>
                  <Download className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="bg-background/30 rounded-lg p-6 min-h-[450px]">
                  <JordanAwarenessChart />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Information Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
        </motion.div>
      </div>
    </div>
  );
}
