import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useLocation, useSearch } from "wouter";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { GameState, InsertCivilization } from "@shared/schema";
import { CreateCivilization } from "@/components/CreateCivilization";
import { CivilizationHeader } from "@/components/CivilizationHeader";
import { DecisionCard } from "@/components/DecisionCard";
import { WorldStatePanel } from "@/components/WorldStatePanel";
import { HistoryTimeline } from "@/components/HistoryTimeline";
import { EventFeed } from "@/components/EventFeed";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { RefreshCw, Clock, AlertCircle } from "lucide-react";

function LoadingSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <Card className="p-6 space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-4 w-96" />
        <div className="grid grid-cols-4 gap-4">
          <Skeleton className="h-16" />
          <Skeleton className="h-16" />
          <Skeleton className="h-16" />
          <Skeleton className="h-16" />
        </div>
      </Card>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Skeleton className="h-64" />
        </div>
        <div className="space-y-6">
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
        </div>
      </div>
    </div>
  );
}

function ErrorState({ error, onRetry }: { error: Error; onRetry: () => void }) {
  const { t } = useTranslation();
  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="p-8 text-center space-y-4">
        <AlertCircle className="w-12 h-12 mx-auto text-destructive" />
        <h2 className="text-xl font-semibold">{t("errors.loadFailed")}</h2>
        <p className="text-muted-foreground">{error.message}</p>
        <Button onClick={onRetry} data-testid="button-retry">
          <RefreshCw className="w-4 h-4 mr-2" />
          {t("errors.tryAgain")}
        </Button>
      </Card>
    </div>
  );
}

function WaitingForDecision({
  nextDecisionTime,
}: {
  nextDecisionTime: number | null;
}) {
  const { t } = useTranslation();
  return (
    <Card className="p-8 text-center space-y-4 bg-muted/30" data-testid="card-waiting">
      <Clock className="w-12 h-12 mx-auto text-muted-foreground" />
      <h3 className="text-xl font-semibold">{t("game.waitingTitle")}</h3>
      <p className="text-muted-foreground max-w-md mx-auto">
        {t("game.waitingText")}
      </p>
      {nextDecisionTime && (
        <p className="text-sm text-primary font-medium">
          {t("game.waitingPatience")}
        </p>
      )}
    </Card>
  );
}

export default function Game() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const searchString = useSearch();
  
  // Check if user wants to start a new game
  const searchParams = new URLSearchParams(searchString);
  const wantsNewGame = searchParams.get("new") === "true";
  
  // Local state to hold game state after civilization creation
  // This ensures immediate UI update in Farcaster Mini App context
  const [localGameState, setLocalGameState] = useState<GameState | null>(null);
  const [isResetting, setIsResetting] = useState(false);

  const {
    data: queryGameState,
    isLoading,
    error,
    refetch,
  } = useQuery<GameState>({
    queryKey: ["/api/game"],
    refetchInterval: 30000, // Refetch every 30 seconds
  });
  
  // Use local state if available (just created), otherwise use query data
  const gameState = localGameState || queryGameState;
  
  // Handle new game request - reset existing civilization
  useEffect(() => {
    if (wantsNewGame && gameState?.civilization && !isResetting) {
      setIsResetting(true);
      fetch("/api/game", { method: "DELETE", credentials: "include" })
        .then(() => {
          setLocalGameState(null);
          queryClient.invalidateQueries({ queryKey: ["/api/game"] });
          // Remove the ?new=true from URL
          setLocation("/play", { replace: true });
        })
        .finally(() => setIsResetting(false));
    }
  }, [wantsNewGame, gameState?.civilization, isResetting, setLocation]);

  const createCivilization = useMutation({
    mutationFn: async (data: InsertCivilization) => {
      const response = await apiRequest("POST", "/api/civilization", data);
      // Return the civilization from the response
      return response.json();
    },
    onSuccess: (civilization: any) => {
      toast({
        title: t("errors.civilizationFounded"),
        description: t("errors.journeyBegins"),
      });
      
      // Construct game state with the new civilization
      const newGameState: GameState = {
        civilization: civilization,
        currentDecision: null,
        recentEvents: [],
        worldState: queryGameState?.worldState || {
          globalTrust: 50,
          globalConflict: 30,
          globalInnovation: 40,
          globalCentralization: 45,
          currentEra: "nomadic",
          activeGlobalEvents: [],
          totalCivilizations: 1,
          lastUpdate: Date.now(),
        },
        canMakeDecision: true,
        nextDecisionTime: Date.now() + 6 * 60 * 60 * 1000,
      };
      
      // Set local state immediately for instant UI update
      setLocalGameState(newGameState);
      // Also update the query cache for consistency
      queryClient.setQueryData(["/api/game"], newGameState);
      
      // Force refetch to get actual decision from server
      setTimeout(() => refetch(), 500);
    },
    onError: (error: Error) => {
      toast({
        title: t("errors.foundFailed"),
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const makeDecision = useMutation({
    mutationFn: async (optionId: string) => {
      return apiRequest("POST", "/api/decision", { optionId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/game"] });
      toast({
        title: t("errors.decisionMade"),
        description: t("errors.historyAltered"),
      });
    },
    onError: (error: Error) => {
      toast({
        title: t("errors.decisionFailed"),
        description: error.message,
        variant: "destructive",
      });
    },
  });

  if (isLoading || isResetting) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return <ErrorState error={error as Error} onRetry={() => refetch()} />;
  }

  // No civilization - show creation
  if (!gameState?.civilization) {
    return (
      <CreateCivilization
        onSubmit={(data) => createCivilization.mutate(data)}
        isLoading={createCivilization.isPending}
      />
    );
  }

  const { civilization, currentDecision, recentEvents, worldState, canMakeDecision, nextDecisionTime } =
    gameState;

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Civilization Header with Stats */}
      <CivilizationHeader
        civilization={civilization}
        canMakeDecision={canMakeDecision}
        nextDecisionTime={nextDecisionTime}
      />

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Decision & History */}
        <div className="lg:col-span-2 space-y-6">
          {/* Current Decision or Waiting State */}
          {canMakeDecision && currentDecision ? (
            <DecisionCard
              decision={currentDecision}
              onChoose={(optionId) => makeDecision.mutate(optionId)}
              disabled={makeDecision.isPending}
            />
          ) : (
            <WaitingForDecision nextDecisionTime={nextDecisionTime} />
          )}

          {/* Decision History */}
          <HistoryTimeline history={civilization.decisionHistory} />
        </div>

        {/* Right Column - World State & Events */}
        <div className="space-y-6">
          <WorldStatePanel worldState={worldState} />
          <EventFeed events={recentEvents} />
        </div>
      </div>
    </div>
  );
}
