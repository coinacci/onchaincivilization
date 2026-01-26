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
import { RefreshCw, Clock, AlertCircle, Zap, Loader2, Crown, Scale, ScrollText, Globe, Bell } from "lucide-react";
import { isWalletConnected, sendSpeedUpTransaction, SPEED_UP_COST } from "@/lib/wallet";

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
  walletConnected,
  onSpeedUp,
  isSpeedingUp,
}: {
  nextDecisionTime: number | null;
  walletConnected: boolean;
  onSpeedUp: () => void;
  isSpeedingUp: boolean;
}) {
  const { t } = useTranslation();
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number } | null>(null);
  
  useEffect(() => {
    if (!nextDecisionTime) return;
    
    const updateCountdown = () => {
      const now = Date.now();
      const diff = nextDecisionTime - now;
      
      if (diff <= 0) {
        setTimeLeft(null);
        return;
      }
      
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      setTimeLeft({ hours, minutes, seconds });
    };
    
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    
    return () => clearInterval(interval);
  }, [nextDecisionTime]);
  
  const formatTime = (num: number) => num.toString().padStart(2, '0');
  
  return (
    <Card className="p-8 text-center space-y-4 bg-muted/30" data-testid="card-waiting">
      <Clock className="w-12 h-12 mx-auto text-muted-foreground" />
      <h3 className="text-xl font-semibold">{t("game.waitingTitle")}</h3>
      <p className="text-muted-foreground max-w-md mx-auto">
        {t("game.waitingText")}
      </p>
      {timeLeft && (
        <div className="space-y-2">
          <div className="text-3xl font-mono font-bold text-gradient-gold" data-testid="text-countdown">
            {formatTime(timeLeft.hours)}:{formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
          </div>
          <p className="text-sm text-primary font-medium">
            {t("game.waitingPatience")}
          </p>
        </div>
      )}
      
      {walletConnected && (
        <div className="pt-4 border-t border-border">
          <Button
            onClick={onSpeedUp}
            disabled={isSpeedingUp}
            variant="outline"
            className="gap-2"
            data-testid="button-speedup"
          >
            {isSpeedingUp ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {t("game.speedingUp")}
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" />
                {t("game.speedUp")} ({SPEED_UP_COST} ETH)
              </>
            )}
          </Button>
          <p className="text-xs text-muted-foreground mt-2">
            {t("game.speedUpHint")}
          </p>
        </div>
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
  
  // Tab state for bottom navigation - must be before any early returns
  const [activeTab, setActiveTab] = useState<'civilization' | 'decision' | 'history' | 'world' | 'events'>('decision');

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
      // Use apiRequest to include Farcaster FID header
      apiRequest("DELETE", "/api/game")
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
      // Server now returns full game state (includes first decision)
      return response.json() as Promise<GameState>;
    },
    onSuccess: (newGameState: GameState) => {
      toast({
        title: t("errors.civilizationFounded"),
        description: t("errors.journeyBegins"),
      });
      
      // Set local state immediately for instant UI update
      setLocalGameState(newGameState);
      // Also update the query cache for consistency
      queryClient.setQueryData(["/api/game"], newGameState);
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
    mutationFn: async ({ optionId, txHash }: { optionId: string; txHash?: string }) => {
      const response = await apiRequest("POST", "/api/decision", { optionId, txHash });
      return response.json() as Promise<GameState>;
    },
    onSuccess: (updatedGameState: GameState) => {
      setLocalGameState(updatedGameState);
      queryClient.setQueryData(["/api/game"], updatedGameState);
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

  const [walletConnected, setWalletConnected] = useState(false);
  const [isSpeedingUp, setIsSpeedingUp] = useState(false);

  useEffect(() => {
    isWalletConnected().then(setWalletConnected);
  }, []);

  const handleSpeedUp = async () => {
    setIsSpeedingUp(true);
    try {
      const result = await sendSpeedUpTransaction();
      const response = await apiRequest("POST", "/api/speedup", { txHash: result.hash });
      const updatedGameState = await response.json() as GameState;
      setLocalGameState(updatedGameState);
      queryClient.setQueryData(["/api/game"], updatedGameState);
      toast({
        title: t("game.speedUpSuccess"),
        description: t("game.newDecisionReady"),
      });
    } catch (error: any) {
      if (error.message?.includes("rejected") || error.code === 4001) {
        toast({
          title: t("wallet.txRejected"),
          variant: "destructive",
        });
      } else {
        toast({
          title: t("errors.speedUpFailed"),
          description: error.message,
          variant: "destructive",
        });
      }
    } finally {
      setIsSpeedingUp(false);
    }
  };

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

  const menuItems = [
    { id: 'civilization' as const, icon: Crown, label: t("game.menu.civilization") },
    { id: 'decision' as const, icon: Scale, label: t("game.menu.decision") },
    { id: 'history' as const, icon: ScrollText, label: t("game.menu.history") },
    { id: 'world' as const, icon: Globe, label: t("game.menu.world") },
    { id: 'events' as const, icon: Bell, label: t("game.menu.events") },
  ];

  // Render mobile tab content
  const renderMobileContent = () => {
    switch (activeTab) {
      case 'civilization':
        return (
          <CivilizationHeader
            civilization={civilization}
            canMakeDecision={canMakeDecision}
          />
        );
      case 'decision':
        return canMakeDecision && currentDecision ? (
          <DecisionCard
            decision={currentDecision}
            civilizationId={civilization.id}
            onChoose={(optionId, txHash) => makeDecision.mutate({ optionId, txHash })}
            disabled={makeDecision.isPending}
            walletConnected={walletConnected}
            onWalletError={(message) => toast({ title: message, variant: "destructive" })}
          />
        ) : (
          <WaitingForDecision 
            nextDecisionTime={nextDecisionTime}
            walletConnected={walletConnected}
            onSpeedUp={handleSpeedUp}
            isSpeedingUp={isSpeedingUp}
          />
        );
      case 'history':
        return <HistoryTimeline history={civilization.decisionHistory} />;
      case 'world':
        return <WorldStatePanel worldState={worldState} />;
      case 'events':
        return <EventFeed events={recentEvents} />;
      default:
        return null;
    }
  };

  return (
    <>
      {/* Desktop Layout - Full Grid */}
      <div className="hidden lg:block container mx-auto px-4 py-8 space-y-6">
        <CivilizationHeader
          civilization={civilization}
          canMakeDecision={canMakeDecision}
        />
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {canMakeDecision && currentDecision ? (
              <DecisionCard
                decision={currentDecision}
                civilizationId={civilization.id}
                onChoose={(optionId, txHash) => makeDecision.mutate({ optionId, txHash })}
                disabled={makeDecision.isPending}
                walletConnected={walletConnected}
                onWalletError={(message) => toast({ title: message, variant: "destructive" })}
              />
            ) : (
              <WaitingForDecision 
                nextDecisionTime={nextDecisionTime}
                walletConnected={walletConnected}
                onSpeedUp={handleSpeedUp}
                isSpeedingUp={isSpeedingUp}
              />
            )}
            <HistoryTimeline history={civilization.decisionHistory} />
          </div>
          <div className="space-y-6">
            <WorldStatePanel worldState={worldState} />
            <EventFeed events={recentEvents} />
          </div>
        </div>
      </div>

      {/* Mobile Layout - Tab Based */}
      <div className="lg:hidden flex flex-col h-[calc(100vh-64px)]">
        <div className="flex-1 overflow-y-auto">
          <div className="container mx-auto px-4 py-6">
            {renderMobileContent()}
          </div>
        </div>

        <nav className="sticky bottom-0 z-50 bg-background/95 backdrop-blur-sm border-t border-border" data-testid="nav-bottom-menu">
          <div className="container mx-auto px-2">
            <div className="flex justify-around items-center py-2 gap-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <Button
                    key={item.id}
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 ${
                      isActive ? 'text-primary' : 'text-muted-foreground'
                    }`}
                    data-testid={`button-menu-${item.id}`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[10px] font-medium truncate max-w-[60px]">{item.label}</span>
                  </Button>
                );
              })}
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
