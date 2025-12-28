import { useRoute, Link } from "wouter";
import { useAttack } from "@/hooks/use-attacks";
import { ArrowLeft, ShieldCheck, AlertTriangle, Phone, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";
import { getTranslatedAttack } from "@/lib/attack-translations";

export default function AttackDetail() {
  const { t, language } = useLanguage();
  const [match, params] = useRoute("/attacks/:slug");
  const slug = params?.slug || "";
  const { data: attack, isLoading } = useAttack(slug);
  const translated = getTranslatedAttack(slug, language as "en" | "ar");

  if (isLoading) return <DetailSkeleton />;
  if (!attack) return <NotFound />;

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/attacks">
          <Button variant="ghost" className="mb-8 pl-0 hover:pl-2 transition-all text-muted-foreground hover:text-white">
            <ArrowLeft className="mr-2 h-4 w-4" /> {t("nav.attacks")}
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
                {translated?.title || attack?.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed border-l-4 border-primary pl-6 py-2">
                {translated?.fullDescription || attack?.fullDescription}
              </p>
            </motion.div>

            <Section title={translated?.mechanism ? t("attack.mechanism") : "Mechanism: How it Works"} icon={Activity}>
              <div className="prose prose-invert max-w-none text-muted-foreground">
                <p className="whitespace-pre-line">{translated?.mechanism || attack?.mechanism}</p>
              </div>
            </Section>

            <Section title={translated?.signs ? t("attack.signs") : "Warning Signs"} icon={AlertTriangle}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(translated?.signs || attack?.signs || []).map((sign, i) => (
                  <div key={i} className="bg-secondary/30 p-4 rounded-xl border border-border/50 flex gap-3">
                    <div className="h-2 w-2 mt-2 rounded-full bg-accent flex-shrink-0" />
                    <p className="text-sm">{sign}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section title={translated?.prevention ? t("attack.prevention") : "Prevention & Defense"} icon={ShieldCheck}>
              <div className="space-y-4">
                {(translated?.prevention || attack?.prevention || []).map((step, i) => (
                  <div key={i} className="flex gap-4 items-start bg-green-900/10 border border-green-900/30 p-4 rounded-xl">
                    <div className="h-6 w-6 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {i + 1}
                    </div>
                    <p className="text-foreground">{step}</p>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-card border border-border rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-destructive/10 text-destructive rounded-lg">
                    <Phone className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Emergency Contact</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  If you suspect you are a victim of this attack, contact authorities immediately.
                </p>
                <div className="space-y-3">
                  <div className="bg-secondary p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Authority</p>
                    <p className="font-mono text-white">{attack.authorities}</p>
                  </div>
                  <div className="bg-secondary p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Hotline</p>
                    <p className="font-mono text-white text-lg">911 / Cyber Unit</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-2">Check a Suspicious Link?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {t("attack.check.title")} {attack.title}? Scan it now to be safe.
                </p>
                <Link href="/scanner">
                  <Button className="w-full">Go to Scanner</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, icon: Icon, children }: { title: string, icon: any, children: React.ReactNode }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-6"
    >
      <div className="flex items-center gap-3 border-b border-border/50 pb-4">
        <Icon className="h-6 w-6 text-primary" />
        <h2 className="text-2xl font-bold text-white">{title}</h2>
      </div>
      {children}
    </motion.div>
  );
}

function DetailSkeleton() {
  return (
    <div className="container mx-auto px-4 py-12 space-y-8">
      <Skeleton className="h-10 w-32" />
      <Skeleton className="h-20 w-3/4" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
        <div className="lg:col-span-1">
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center flex-col">
      <h1 className="text-4xl font-bold text-white mb-4">Attack Not Found</h1>
      <Link href="/attacks"><Button>Back to Library</Button></Link>
    </div>
  );
}
