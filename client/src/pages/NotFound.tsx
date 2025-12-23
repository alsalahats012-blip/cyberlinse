import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <div className="text-center space-y-6">
        <div className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-destructive/10 text-destructive mb-4">
          <AlertTriangle className="h-12 w-12" />
        </div>
        <h1 className="text-5xl font-display font-bold text-white">404</h1>
        <p className="text-xl text-muted-foreground max-w-md mx-auto">
          The page you are looking for has been moved, deleted, or possibly abducted by aliens (or hackers).
        </p>
        <Link href="/">
          <Button size="lg" className="mt-4">Return Home</Button>
        </Link>
      </div>
    </div>
  );
}
