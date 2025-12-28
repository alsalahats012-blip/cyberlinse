import { Shield } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

export function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="border-t border-border/50 bg-secondary/20 py-12 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="h-6 w-6 text-primary" />
              <span className="font-display text-xl font-bold text-white">CyberLens</span>
            </div>
            <p className="text-muted-foreground max-w-sm">
              Empowering users with knowledge to identify, prevent, and report cyber threats. 
              Together we build a safer digital world.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">{t("nav.attacks")}</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="/attacks" className="hover:text-primary transition-colors">{t("nav.attacks")}</a></li>
              <li><a href="/statistics" className="hover:text-primary transition-colors">{t("nav.statistics")}</a></li>
              <li><a href="/scanner" className="hover:text-primary transition-colors">{t("nav.scanner")}</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Jordan NCSC</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cybercrime Unit</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Report Incident</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border/50 mt-12 pt-8 text-center text-sm text-muted-foreground">
          {t("footer.copyright")}
        </div>
      </div>
    </footer>
  );
}
