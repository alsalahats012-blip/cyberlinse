import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShieldAlert, Mail, Globe, Wifi, Key, Server, FileCode, Users } from "lucide-react";
import { useAttacks } from "@/hooks/use-attacks";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

// Map icons string to components
const iconMap: Record<string, any> = {
  "phishing": Mail,
  "ddos": Globe,
  "mitm": Wifi,
  "ransomware": Key,
  "sql": Server,
  "malware": FileCode,
  "social": Users,
  "default": ShieldAlert,
};

export default function Attacks() {
  const { data: attacks, isLoading } = useAttacks();
  const [search, setSearch] = useState("");

  const filteredAttacks = attacks?.filter(attack => 
    attack.title.toLowerCase().includes(search.toLowerCase()) ||
    attack.shortDescription.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Cyber Attack Library
          </h1>
          <p className="text-muted-foreground text-lg mb-8">
            Explore the most common cyber threats. Understand how they work, recognize the signs, and learn how to defend yourself.
          </p>
          
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search attacks (e.g. Phishing, Malware)..." 
              className="pl-10 h-12 bg-secondary/50 border-border focus:border-primary/50 text-lg rounded-xl"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <Skeleton key={i} className="h-80 w-full rounded-2xl bg-secondary/30" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredAttacks?.map((attack, idx) => {
                const Icon = iconMap[attack.icon] || iconMap.default;
                return (
                  <motion.div
                    key={attack.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                  >
                    <Link href={`/attacks/${attack.slug}`}>
                      <div className="group h-full bg-card border border-border rounded-2xl p-6 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 cursor-pointer flex flex-col">
                        <div className="flex items-start justify-between mb-6">
                          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                            <Icon className="h-6 w-6" />
                          </div>
                          <div className="px-3 py-1 rounded-full bg-secondary text-xs font-mono text-muted-foreground">
                            THREAT
                          </div>
                        </div>
                        
                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                          {attack.title}
                        </h3>
                        
                        <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                          {attack.shortDescription}
                        </p>
                        
                        <div className="mt-auto pt-6 border-t border-border/50 flex items-center justify-between text-sm">
                          <span className="text-muted-foreground group-hover:text-foreground transition-colors">Read detailed analysis</span>
                          <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
        
        {!isLoading && filteredAttacks?.length === 0 && (
          <div className="text-center py-24">
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-secondary/50 mb-6">
              <Search className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No attacks found</h3>
            <p className="text-muted-foreground">Try adjusting your search query.</p>
          </div>
        )}
      </div>
    </div>
  );
}
