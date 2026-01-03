import { useState, useMemo } from "react";
import { useStatistics } from "@/hooks/use-statistics";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, Legend, ComposedChart, Area, AreaChart
} from 'recharts';
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, TrendingUp, AlertTriangle, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";

const COLORS = ['#3b82f6', '#06b6d4', '#8b5cf6', '#ef4444', '#10b981', '#f59e0b', '#ec4899'];

export default function Statistics() {
  const { t } = useLanguage();
  const { data: stats, isLoading } = useStatistics();
  const [region, setRegion] = useState("global");

  const filteredStats = stats?.filter(s => s.region === region) || [];
  
  // Calculate region statistics for cards
  const regionStats = useMemo(() => {
    if (region === 'global') {
      return { growth: '535%', incidents: '7,856', year: '2024' };
    } else if (region === 'arab') {
      return { growth: '261%', incidents: '1,156', year: '2024' };
    } else {
      return { growth: '75%', incidents: '156', year: '2024' };
    }
  }, [region]);

  return (
    <div className="min-h-screen py-12 bg-gradient-to-b from-background via-background to-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            <BarChart3 className="h-4 w-4" />
            Visual Data & Threat Intelligence
          </div>
          <h1 className="text-4xl font-display font-bold text-white mb-4">{t("statistics.title")}</h1>
          <p className="text-muted-foreground text-lg max-w-3xl">{t("statistics.subtitle")}</p>
        </div>

        <Tabs defaultValue="global" className="w-full mb-12" onValueChange={setRegion}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <TabsList className="bg-secondary/50 border border-border">
              <TabsTrigger value="global" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">{t("statistics.global")}</TabsTrigger>
              <TabsTrigger value="arab" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Arab Region</TabsTrigger>
              <TabsTrigger value="jordan" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Jordan</TabsTrigger>
            </TabsList>
            <div className="text-sm text-muted-foreground">
              Data source: NCSC Reports & Threat Intelligence Databases
            </div>
          </div>

          {/* Region Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0 }}
              className="bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 rounded-xl p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium mb-1">Growth Rate (2020-2024)</p>
                  <p className="text-3xl font-bold text-primary">{regionStats.growth}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-primary/50" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 rounded-xl p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium mb-1">Total Incidents in {regionStats.year}</p>
                  <p className="text-3xl font-bold text-accent">{regionStats.incidents}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-accent/50" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-gradient-to-br from-destructive/20 to-destructive/5 border border-destructive/20 rounded-xl p-6"
            >
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-1">Threat Level</p>
                <p className="text-3xl font-bold text-destructive">CRITICAL</p>
                <p className="text-xs text-muted-foreground mt-2">Increasing attack sophistication</p>
              </div>
            </motion.div>
          </div>

          {isLoading ? (
            <div className="h-96 flex items-center justify-center">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredStats.map((stat, idx) => (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <Card className="bg-card/40 backdrop-blur-sm border-border/50 h-full hover:border-primary/30 transition-colors duration-300">
                    <CardHeader>
                      <CardTitle className="text-white text-lg">{stat.title}</CardTitle>
                      <CardDescription className="text-sm">{stat.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[320px] w-full">
                        <ChartRenderer type={stat.chartType} data={stat.data as any} />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
              
              {filteredStats.length === 0 && (
                <div className="col-span-full h-64 flex items-center justify-center text-muted-foreground border border-dashed border-border rounded-xl">
                  No statistics available for this region yet.
                </div>
              )}
            </div>
          )}
        </Tabs>

        {/* Insights & Context Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card/40 backdrop-blur-sm border border-border/50 rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Threat Trends Analysis</h3>
            <div className="space-y-4">
              {region === 'global' && (
                <>
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="text-lg font-semibold text-primary mb-2">Accelerating Threat Landscape</h4>
                    <p className="text-sm text-muted-foreground">Global cyberattacks have grown 535% from 2020 to 2024, with no signs of slowing down. Attackers are becoming more sophisticated.</p>
                  </div>
                  <div className="border-l-4 border-accent pl-4">
                    <h4 className="text-lg font-semibold text-accent mb-2">Phishing Dominates</h4>
                    <p className="text-sm text-muted-foreground">Phishing remains the top attack vector with 40% of all incidents, exploiting human psychology rather than technical vulnerabilities.</p>
                  </div>
                  <div className="border-l-4 border-destructive pl-4">
                    <h4 className="text-lg font-semibold text-destructive mb-2">Ransomware Crisis</h4>
                    <p className="text-sm text-muted-foreground">Ransomware attacks have increased 1,208% since 2020, targeting critical infrastructure, hospitals, and government agencies.</p>
                  </div>
                </>
              )}
              {region === 'arab' && (
                <>
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="text-lg font-semibold text-primary mb-2">Emerging Threat Region</h4>
                    <p className="text-sm text-muted-foreground">The Arab region has experienced 261% growth in cyberattacks, with organizations increasingly becoming targets for both cybercriminals and state-sponsored actors.</p>
                  </div>
                  <div className="border-l-4 border-accent pl-4">
                    <h4 className="text-lg font-semibold text-accent mb-2">Regional Vulnerabilities</h4>
                    <p className="text-sm text-muted-foreground">Limited cybersecurity infrastructure and awareness in some countries make the region attractive for threat actors seeking easier targets.</p>
                  </div>
                  <div className="border-l-4 border-destructive pl-4">
                    <h4 className="text-lg font-semibold text-destructive mb-2">State-Sponsored Activity</h4>
                    <p className="text-sm text-muted-foreground">APT attacks account for 15% of incidents in the region, reflecting geopolitical tensions and strategic targeting of critical sectors.</p>
                  </div>
                </>
              )}
              {region === 'jordan' && (
                <>
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="text-lg font-semibold text-primary mb-2">Growing Awareness</h4>
                    <p className="text-sm text-muted-foreground">Jordan's 75% growth in reported incidents reflects improved detection and increased awareness of cyber threats among organizations and citizens.</p>
                  </div>
                  <div className="border-l-4 border-accent pl-4">
                    <h4 className="text-lg font-semibold text-accent mb-2">Financial Sector Target</h4>
                    <p className="text-sm text-muted-foreground">Banking and telecommunications remain primary targets, accounting for 57% of all reported incidents in Jordan in 2024.</p>
                  </div>
                  <div className="border-l-4 border-destructive pl-4">
                    <h4 className="text-lg font-semibold text-destructive mb-2">NCSC Coordination</h4>
                    <p className="text-sm text-muted-foreground">Jordan's NCSC actively monitors and responds to threats, providing coordination and guidance to critical infrastructure sectors.</p>
                  </div>
                </>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Key Statistics</h3>
            <div className="space-y-6">
              <div className="p-4 bg-background/30 rounded-xl border border-primary/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground font-medium">Phishing Success Rate</span>
                  <span className="text-primary font-bold text-lg">3-12%</span>
                </div>
                <div className="w-full bg-secondary/30 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '7.5%' }} />
                </div>
                <p className="text-xs text-muted-foreground mt-2">Effective at scale - even low success rates yield results</p>
              </div>

              <div className="p-4 bg-background/30 rounded-xl border border-accent/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground font-medium">Average Breach Cost</span>
                  <span className="text-accent font-bold text-lg">$4.29M</span>
                </div>
                <p className="text-xs text-muted-foreground">Global average cost of a data breach in 2024</p>
              </div>

              <div className="p-4 bg-background/30 rounded-xl border border-destructive/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground font-medium">Detection Time</span>
                  <span className="text-destructive font-bold text-lg">200+ Days</span>
                </div>
                <p className="text-xs text-muted-foreground">Average time to detect a breach after occurrence</p>
              </div>

              <div className="p-4 bg-background/30 rounded-xl border border-orange-500/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground font-medium">Recovery Time</span>
                  <span className="text-orange-400 font-bold text-lg">280 Days</span>
                </div>
                <p className="text-xs text-muted-foreground">Average time to fully recover from an attack</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Recommendations Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card/40 backdrop-blur-sm border border-border/50 rounded-2xl p-8 mt-12"
        >
          <h3 className="text-2xl font-bold text-white mb-6">Recommendations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 bg-primary/5 border border-primary/20 rounded-xl">
              <h4 className="text-lg font-semibold text-primary mb-3">🔐 Security Training</h4>
              <p className="text-sm text-muted-foreground">Implement regular cybersecurity awareness training, especially focusing on phishing recognition and safe internet practices.</p>
            </div>
            <div className="p-6 bg-accent/5 border border-accent/20 rounded-xl">
              <h4 className="text-lg font-semibold text-accent mb-3">🔄 Incident Response</h4>
              <p className="text-sm text-muted-foreground">Develop and regularly test incident response plans to minimize damage and recovery time when attacks occur.</p>
            </div>
            <div className="p-6 bg-destructive/5 border border-destructive/20 rounded-xl">
              <h4 className="text-lg font-semibold text-destructive mb-3">💾 Backup Strategy</h4>
              <p className="text-sm text-muted-foreground">Maintain isolated, encrypted backups with regular testing to ensure quick recovery from ransomware attacks.</p>
            </div>
            <div className="p-6 bg-orange-500/5 border border-orange-500/20 rounded-xl">
              <h4 className="text-lg font-semibold text-orange-400 mb-3">🛡️ Access Control</h4>
              <p className="text-sm text-muted-foreground">Implement strong authentication (2FA/MFA), role-based access control, and principle of least privilege across systems.</p>
            </div>
            <div className="p-6 bg-green-500/5 border border-green-500/20 rounded-xl">
              <h4 className="text-lg font-semibold text-green-400 mb-3">🔍 Monitoring</h4>
              <p className="text-sm text-muted-foreground">Deploy continuous security monitoring, threat detection, and SIEM solutions to identify threats in real-time.</p>
            </div>
            <div className="p-6 bg-purple-500/5 border border-purple-500/20 rounded-xl">
              <h4 className="text-lg font-semibold text-purple-400 mb-3">📊 Threat Intel</h4>
              <p className="text-sm text-muted-foreground">Stay informed about emerging threats through threat intelligence sharing and active participation in cybersecurity communities.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function ChartRenderer({ type, data }: { type: string, data: any[] }) {
  const commonProps = {
    margin: { top: 20, right: 30, left: 0, bottom: 5 },
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const value = payload[0].value;
      const percentage = payload[0].payload?.percentage;
      
      return (
        <div className="bg-popover/95 backdrop-blur-sm border border-border p-3 rounded-lg shadow-xl">
          <p className="text-white font-semibold">{label}</p>
          <p className="text-primary font-bold">{value.toLocaleString()} incidents</p>
          {percentage && <p className="text-accent text-xs">{percentage}% of total</p>}
        </div>
      );
    }
    return null;
  };

  if (type === 'bar') {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} {...commonProps}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis 
            dataKey="name" 
            stroke="#94a3b8" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#3b82f6', opacity: 0.1 }} />
          <Bar 
            dataKey="value" 
            fill="#3b82f6" 
            radius={[8, 8, 0, 0]}
            animationDuration={1000}
            animationEasing="ease-in-out"
          />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  if (type === 'pie') {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={100}
            paddingAngle={3}
            dataKey="value"
            animationDuration={800}
            animationEasing="ease-out"
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={COLORS[index % COLORS.length]}
                opacity={0.9}
              />
            ))}
          </Pie>
          <Tooltip 
            content={<CustomTooltip />}
            contentStyle={{ borderRadius: '8px' }}
          />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            formatter={(value, entry: any) => {
              const percentage = entry?.payload?.percentage || 0;
              return `${value} (${percentage}%)`;
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  if (type === 'line') {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} {...commonProps}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis 
            dataKey="name" 
            stroke="#94a3b8" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
          />
          <YAxis 
            stroke="#94a3b8" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            wrapperStyle={{ paddingTop: '20px' }}
            formatter={() => "Incidents"}
          />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="#06b6d4" 
            strokeWidth={3}
            dot={{ r: 5, fill: '#06b6d4', strokeWidth: 2, stroke: '#0891b2' }}
            activeDot={{ r: 7, fill: '#06b6d4' }}
            animationDuration={1000}
            animationEasing="ease-in-out"
          />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  return null;
}
