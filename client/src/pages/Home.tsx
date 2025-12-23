import { Link } from "wouter";
import { Shield, Lock, Eye, ArrowRight, Activity, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Cyber Awareness Platform
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
                See the unseen <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  Cyber Threats
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
                Understand the mechanics of cybercrime, visualize real-time threats, 
                and learn how to protect your digital identity. Knowledge is your best firewall.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/attacks">
                  <Button size="lg" className="h-12 px-8 text-base bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all">
                    Explore Attacks
                  </Button>
                </Link>
                <Link href="/scanner">
                  <Button variant="outline" size="lg" className="h-12 px-8 text-base bg-transparent border-primary/30 hover:bg-primary/5 text-primary">
                    <Eye className="mr-2 h-4 w-4" />
                    Scan a Link
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-secondary/20 border-t border-border/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Lock}
              title="Attack Library"
              description="Comprehensive database of cyber threats including Phishing, DDoS, and Malware. Learn how they work."
              link="/attacks"
              delay={0.1}
            />
            <FeatureCard 
              icon={Activity}
              title="Visual Analytics"
              description="Interactive charts showing global and regional cybercrime trends. Understand the scale of the threat."
              link="/statistics"
              delay={0.2}
            />
            <FeatureCard 
              icon={Shield}
              title="Threat Scanner"
              description="Analyze suspicious links instantly. Get AI-powered safety tips and risk assessments."
              link="/scanner"
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Why it matters */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
                  Why Cyber Awareness Matters?
                </h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 text-accent">
                      <Globe className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">Global Impact</h3>
                      <p className="text-muted-foreground">Cybercrime cost the global economy over $6 trillion in 2021. It's not just an IT problem, it's a societal one.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="h-12 w-12 rounded-xl bg-destructive/10 flex items-center justify-center flex-shrink-0 text-destructive">
                      <Lock className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">Personal Security</h3>
                      <p className="text-muted-foreground">Identity theft and financial fraud can devastate individuals. 95% of cybersecurity breaches are caused by human error.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            <div className="lg:w-1/2 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-3xl blur-3xl -z-10" />
              {/* Unsplash image: cyber security digital lock */}
              {/* <img 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070" 
                alt="Cyber Security Concept" 
                className="rounded-3xl border border-border/50 shadow-2xl shadow-black/50"
              /> */}
              <div className="aspect-video bg-card/80 backdrop-blur-sm rounded-3xl border border-border/50 p-8 flex flex-col justify-center shadow-2xl">
                 <div className="space-y-4">
                   <div className="h-2 w-2/3 bg-white/10 rounded-full animate-pulse" />
                   <div className="h-2 w-full bg-white/5 rounded-full" />
                   <div className="h-2 w-5/6 bg-white/5 rounded-full" />
                   <div className="mt-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-4">
                      <div className="h-3 w-3 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-red-400 font-mono text-sm">THREAT DETECTED: Phishing Attempt</span>
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description, link, delay }: { icon: any, title: string, description: string, link: string, delay: number }) {
  return (
    <Link href={link}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="group relative h-full bg-card hover:bg-card/80 border border-border hover:border-primary/50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 cursor-pointer"
      >
        <div className="h-14 w-14 bg-secondary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 group-hover:text-primary transition-all duration-300 text-muted-foreground">
          <Icon className="h-7 w-7" />
        </div>
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-muted-foreground mb-6 line-clamp-3">{description}</p>
        <div className="flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0 duration-300">
          Learn more <ArrowRight className="ml-2 h-4 w-4" />
        </div>
      </motion.div>
    </Link>
  );
}
