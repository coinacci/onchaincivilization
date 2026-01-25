import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppHeader } from "@/components/AppHeader";
import { InfoMenuProvider } from "@/contexts/InfoMenuContext";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import Game from "@/pages/Game";
import "./lib/i18n";

// Farcaster FID initialization happens in main.tsx before App renders
// This ensures FID is available for all API calls

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/play" component={Game} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <InfoMenuProvider>
          <div className="h-screen flex flex-col overflow-hidden">
            <AppHeader />
            <main className="flex-1 overflow-hidden">
              <Router />
            </main>
          </div>
        </InfoMenuProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
