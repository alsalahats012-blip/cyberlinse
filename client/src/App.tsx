import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/hooks/use-language";
import { useEffect } from "react";

// Pages
import Home from "@/pages/Home";
import Attacks from "@/pages/Attacks";
import AttackDetail from "@/pages/AttackDetail";
import Statistics from "@/pages/Statistics";
import VisualData from "@/pages/VisualData";
import Scanner from "@/pages/Scanner";
import NotFound from "@/pages/NotFound";

function ScrollToTop() {
  const [pathname] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Navigation />
      <main className="flex-grow">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/attacks" component={Attacks} />
          <Route path="/attacks/:slug" component={AttackDetail} />
          <Route path="/statistics" component={Statistics} />
          <Route path="/visual-data" component={VisualData} />
          <Route path="/scanner" component={Scanner} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
