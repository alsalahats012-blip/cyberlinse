import { useState } from "react";
import { useScanLink } from "@/hooks/use-scanner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, ShieldCheck, AlertTriangle, Search, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/use-language";

export default function Scanner() {
  const { t } = useLanguage();
  const [url, setUrl] = useState("");
  const { mutate, isPending, data, error, reset } = useScanLink();

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    mutate({ url });
  };

  const handleReset = () => {
    reset();
    setUrl("");
  };

  return (
    <div className="min-h-screen py-16 flex flex-col items-center justify-start bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background">
      <div className="container max-w-3xl px-4 sm:px-6">
        
        <div className="text-center mb-12">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent mb-6 shadow-lg shadow-primary/25">
            <Search className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">{t("scanner.title")}</h1>
          <p className="text-muted-foreground text-lg">
            {t("scanner.subtitle")}
          </p>
        </div>

        {/* Input Card */}
        <div className="bg-card border border-border p-2 rounded-2xl shadow-2xl mb-12">
          <form onSubmit={handleScan} className="flex flex-col sm:flex-row gap-2">
            <Input
              type="url"
              placeholder={t("scanner.input")}
              className="flex-grow h-14 bg-background border-none focus-visible:ring-0 px-6 text-lg font-mono"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              disabled={isPending}
              required
            />
            <Button 
              type="submit" 
              size="lg" 
              className="h-14 px-8 rounded-xl font-bold text-base"
              disabled={isPending}
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" /> {t("scanner.button")}...
                </>
              ) : (
                t("scanner.button")
              )}
            </Button>
          </form>
        </div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {data && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={cn(
                "rounded-3xl border p-8 shadow-2xl overflow-hidden relative",
                data.isSuspicious ? "bg-destructive/5 border-destructive/50" : "bg-green-500/5 border-green-500/30"
              )}
            >
              {/* Background Status Icon */}
              <div className="absolute -right-10 -top-10 opacity-5 pointer-events-none">
                {data.isSuspicious ? (
                  <AlertTriangle className="h-64 w-64 text-destructive" />
                ) : (
                  <ShieldCheck className="h-64 w-64 text-green-500" />
                )}
              </div>

              <div className="flex items-start gap-6 relative z-10">
                <div className={cn(
                  "h-16 w-16 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg",
                  data.isSuspicious ? "bg-destructive text-white" : "bg-green-500 text-white"
                )}>
                  {data.isSuspicious ? <AlertTriangle className="h-8 w-8" /> : <ShieldCheck className="h-8 w-8" />}
                </div>

                <div className="flex-grow">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-2xl font-bold text-white">
                      {data.isSuspicious ? "Potential Threat Detected" : "Likely Safe"}
                    </h2>
                    <span className={cn(
                      "px-3 py-1 rounded-full text-sm font-mono font-bold border",
                      data.isSuspicious 
                        ? "bg-destructive/20 text-destructive border-destructive/30" 
                        : "bg-green-500/20 text-green-500 border-green-500/30"
                    )}>
                      RISK SCORE: {data.riskScore}/100
                    </span>
                  </div>
                  
                  <p className="text-muted-foreground font-mono text-sm break-all mb-6">
                    {data.url}
                  </p>

                  {data.isSuspicious && data.threatType && (
                     <div className="mb-6 inline-flex items-center px-4 py-2 rounded-lg bg-destructive/10 text-destructive border border-destructive/20 font-bold">
                       TYPE: {data.threatType.toUpperCase()}
                     </div>
                  )}

                  <div className="space-y-4">
                    <h3 className="font-semibold text-white">Analysis Report & Tips:</h3>
                    <ul className="space-y-2">
                      {data.tips.map((tip, i) => (
                        <li key={i} className="flex gap-3 text-sm text-muted-foreground items-start">
                          <Info className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border/50">
                     <Button variant="outline" onClick={handleReset}>Scan another link</Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            <Info className="h-4 w-4" />
            Disclaimer: This tool is for educational simulation purposes only. 
          </p>
          <p className="mt-1">Always verify links with official sources regardless of these results.</p>
        </div>

      </div>
    </div>
  );
}
