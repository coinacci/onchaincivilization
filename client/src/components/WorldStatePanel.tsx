import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { WorldState, GameEvent, EraType, TraitType } from "@shared/schema";
import { EraBadge } from "./EraBadge";
import { TraitBadge } from "./TraitBadge";
import {
  Globe,
  Heart,
  Swords,
  Lightbulb,
  Building,
  Users,
  Zap,
  Crown,
  ScrollText,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface PublicCivilization {
  id: string;
  name: string;
  motto?: string;
  era: EraType;
  traits: TraitType[];
  decisionsCount: number;
  createdAt: number;
}

interface WorldStatePanelProps {
  worldState: WorldState;
}

interface GlobalTrendProps {
  label: string;
  value: number;
  previousValue?: number;
  icon: React.ReactNode;
  iconColor: string;
  inverse?: boolean;
}

function GlobalTrend({ label, value, previousValue, icon, iconColor, inverse = false }: GlobalTrendProps) {
  const { t } = useTranslation();
  
  const getLevel = (val: number) => {
    if (val < 33) return t("trends.low");
    if (val < 67) return t("trends.moderate");
    return t("trends.high");
  };

  const getBarColor = (val: number, isInverse: boolean) => {
    const isLow = val < 33;
    const isMedium = val >= 33 && val < 67;
    
    if (isInverse) {
      if (isLow) return "bg-emerald-500";
      if (isMedium) return "bg-amber-500";
      return "bg-red-500";
    } else {
      if (isLow) return "bg-red-500";
      if (isMedium) return "bg-amber-500";
      return "bg-emerald-500";
    }
  };

  // Calculate delta from previous value
  const delta = previousValue !== undefined ? value - previousValue : 0;
  const showDelta = delta !== 0;

  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-2 py-2 border-b border-border/50 last:border-0">
      <div className="flex items-center gap-2 min-w-0">
        <span className={cn(iconColor, "shrink-0")}>{icon}</span>
        <span className="text-sm font-medium truncate">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden shrink-0">
          <div
            className={cn("h-full rounded-full transition-all", getBarColor(value, inverse))}
            style={{ width: `${value}%` }}
          />
        </div>
        <span className="text-xs font-mono text-muted-foreground w-6 text-right shrink-0">
          {value}
        </span>
        <span className={cn(
          "text-xs font-mono w-8 text-right shrink-0",
          showDelta ? (delta > 0 ? "text-emerald-500" : "text-red-500") : "text-transparent"
        )}>
          {showDelta ? (delta > 0 ? `+${delta}` : delta) : "—"}
        </span>
        <span className="text-xs text-muted-foreground w-10 text-right shrink-0">
          {getLevel(value)}
        </span>
      </div>
    </div>
  );
}

function GlobalEventCard({ event }: { event: GameEvent }) {
  return (
    <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30">
      <div className="flex items-start gap-2">
        <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
        <div className="space-y-1">
          <p className="text-sm font-medium text-amber-700 dark:text-amber-200">{event.title}</p>
          <p className="text-xs text-amber-600 dark:text-amber-200/70">{event.description}</p>
        </div>
      </div>
    </div>
  );
}

function CivilizationCard({ civ }: { civ: PublicCivilization }) {
  const { t } = useTranslation();
  
  return (
    <div className="p-4 rounded-lg bg-card border border-border hover-elevate">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <Crown className="w-5 h-5 text-amber-500" />
          <div>
            <h4 className="font-semibold text-foreground">{civ.name}</h4>
            {civ.motto && (
              <p className="text-xs text-muted-foreground italic">"{civ.motto}"</p>
            )}
          </div>
        </div>
        <EraBadge era={civ.era} size="sm" />
      </div>
      
      <div className="mt-3 flex items-center gap-2 flex-wrap">
        {civ.traits.length > 0 ? (
          civ.traits.map((trait) => (
            <TraitBadge key={trait} trait={trait} />
          ))
        ) : (
          <span className="text-xs text-muted-foreground">{t("game.noTraits")}</span>
        )}
      </div>
      
      <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <ScrollText className="w-3 h-3" />
          <span>{civ.decisionsCount} {t("game.decisionsCount")}</span>
        </div>
      </div>
    </div>
  );
}

export function WorldStatePanel({ worldState }: WorldStatePanelProps) {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { data: civilizations = [], isLoading } = useQuery<PublicCivilization[]>({
    queryKey: ["/api/civilizations"],
    enabled: isModalOpen,
  });

  return (
    <>
      <Card className="p-5 space-y-5" data-testid="card-world-state">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">{t("game.worldState")}</h3>
          </div>
          <EraBadge era={worldState.currentEra} size="sm" />
        </div>

        <div className="space-y-1">
          <GlobalTrend
            label={t("trends.globalTrust")}
            value={worldState.globalTrust}
            previousValue={worldState.previousTrust}
            icon={<Heart className="w-4 h-4" />}
            iconColor="text-emerald-500 dark:text-emerald-400"
          />
          <GlobalTrend
            label={t("trends.conflictLevel")}
            value={worldState.globalConflict}
            previousValue={worldState.previousConflict}
            icon={<Swords className="w-4 h-4" />}
            iconColor="text-red-500 dark:text-red-400"
            inverse
          />
          <GlobalTrend
            label={t("trends.innovation")}
            value={worldState.globalInnovation}
            previousValue={worldState.previousInnovation}
            icon={<Lightbulb className="w-4 h-4" />}
            iconColor="text-cyan-500 dark:text-cyan-400"
          />
          <GlobalTrend
            label={t("trends.centralization")}
            value={worldState.globalCentralization}
            previousValue={worldState.previousCentralization}
            icon={<Building className="w-4 h-4" />}
            iconColor="text-purple-500 dark:text-purple-400"
            inverse
          />
        </div>

        <Button
          variant="ghost"
          className="w-full justify-start gap-2 pt-2 border-t border-border/50 rounded-none hover-elevate"
          onClick={() => setIsModalOpen(true)}
          data-testid="button-view-civilizations"
        >
          <Users className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {worldState.totalCivilizations} {t("game.civilizations")}
          </span>
        </Button>

        {worldState.activeGlobalEvents.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-border/50">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-500/30 bg-amber-500/10">
                {t("game.activeGlobalEvents")}
              </Badge>
            </div>
            <div className="space-y-2">
              {worldState.activeGlobalEvents.map((event) => (
                <GlobalEventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        )}
      </Card>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              {t("game.viewAllCivilizations")}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-3 mt-4">
            {isLoading ? (
              <div className="text-center py-8 text-muted-foreground">
                Loading...
              </div>
            ) : civilizations.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                {t("game.noCivilizations")}
              </div>
            ) : (
              civilizations.map((civ) => (
                <CivilizationCard key={civ.id} civ={civ} />
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
