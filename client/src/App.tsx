import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppHeader } from "@/components/AppHeader";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import Game from "@/pages/Game";
import type { GameState } from "@shared/schema";
import { sdk } from "@farcaster/miniapp-sdk";
import "./lib/i18n";

// Initialize Farcaster Mini App SDK and signal ready
// This dismisses the splash screen in Farcaster/Warpcast
if (typeof window !== "undefined") {
  try {
    sdk.actions.ready();
  } catch (e) {
    // Not in Mini App context - this is expected for browser
    console.log("Not in Farcaster Mini App context");
  }
}

function AutoRedirect() {
  const [location, setLocation] = useLocation();
  
  const { data: gameState } = useQuery<GameState>({
    queryKey: ["/api/game"],
    staleTime: 60000,
  });

  useEffect(() => {
    // If user has a civilization and is on the landing page, redirect to game
    if (gameState?.civilization && location === "/") {
      setLocation("/play");
    }
  }, [gameState, location, setLocation]);

  return null;
}

function Router() {
  return (
    <>
      <AutoRedirect />
      <Switch>
        <Route path="/" component={Landing} />
        <Route path="/play" component={Game} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen flex flex-col">
          <AppHeader />
          <main className="flex-1">
            <Router />
          </main>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
