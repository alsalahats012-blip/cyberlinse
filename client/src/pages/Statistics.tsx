import { useState } from "react";
import { useStatistics } from "@/hooks/use-statistics";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";

const COLORS = ['#3b82f6', '#06b6d4', '#8b5cf6', '#ef4444', '#10b981'];

export default function Statistics() {
  const { t } = useLanguage();
  const { data: stats, isLoading } = useStatistics();
  const [region, setRegion] = useState("global");

  const filteredStats = stats?.filter(s => s.region === region) || [];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-display font-bold text-white mb-4">{t("statistics.title")}</h1>
          <p className="text-muted-foreground text-lg">{t("statistics.subtitle")}</p>
        </div>

        <Tabs defaultValue="global" className="w-full mb-12" onValueChange={setRegion}>
          <div className="flex items-center justify-between mb-8">
            <TabsList className="bg-secondary/50 border border-border">
              <TabsTrigger value="global" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">{t("statistics.global")}</TabsTrigger>
              <TabsTrigger value="arab" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Arab Region</TabsTrigger>
              <TabsTrigger value="jordan" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Jordan</TabsTrigger>
            </TabsList>
            <div className="text-sm text-muted-foreground hidden sm:block">
              Data source: 2023-2024 Reports
            </div>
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
                  <Card className="bg-card border-border/50 h-full">
                    <CardHeader>
                      <CardTitle className="text-white">{stat.title}</CardTitle>
                      <CardDescription>{stat.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[300px] w-full">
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

        {/* Info Section */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 mt-12">
          <h3 className="text-2xl font-bold text-white mb-4">Key Takeaways</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-background/50 rounded-xl">
              <p className="text-4xl font-bold text-primary mb-2">95%</p>
              <p className="text-sm text-muted-foreground">Of cybersecurity breaches are caused by human error.</p>
            </div>
            <div className="p-4 bg-background/50 rounded-xl">
              <p className="text-4xl font-bold text-accent mb-2">300%</p>
              <p className="text-sm text-muted-foreground">Increase in ransomware attacks since 2020.</p>
            </div>
            <div className="p-4 bg-background/50 rounded-xl">
              <p className="text-4xl font-bold text-destructive mb-2">11s</p>
              <p className="text-sm text-muted-foreground">A business falls victim to a ransomware attack every 11 seconds.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChartRenderer({ type, data }: { type: string, data: any[] }) {
  const commonProps = {
    margin: { top: 20, right: 30, left: 20, bottom: 5 },
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-popover border border-border p-3 rounded-lg shadow-xl">
          <p className="text-white font-medium">{label}</p>
          <p className="text-primary">{`${payload[0].value} incidents`}</p>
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
          <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#334155', opacity: 0.2 }} />
          <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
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
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  if (type === 'line') {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} {...commonProps}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Line type="monotone" dataKey="value" stroke="#06b6d4" strokeWidth={3} dot={{ r: 4, fill: '#06b6d4' }} activeDot={{ r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  return null;
}
