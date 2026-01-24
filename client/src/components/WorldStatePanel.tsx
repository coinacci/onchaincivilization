import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { WorldState, GameEvent } from "@shared/schema";
import { EraBadge } from "./EraBadge";
import {
  Globe,
  Heart,
  Swords,
  Lightbulb,
  Building,
  Users,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface WorldStatePanelProps {
  worldState: WorldState;
}

interface GlobalTrendProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}

function GlobalTrend({ label, value, icon, color }: GlobalTrendProps) {
  const { t } = useTranslation();
  
  const getLevel = (val: number) => {
    if (val < 25) return t("trends.low");
    if (val < 50) return t("trends.moderate");
    if (val < 75) return t("trends.high");
    return t("trends.extreme");
  };

  return (
    <div className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
      <div className="flex items-center gap-2">
        <span className={color}>{icon}</span>
        <span className="text-sm font-medium">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-20 h-1.5 rounded-full bg-muted overflow-hidden">
          <div
            className={cn("h-full rounded-full transition-all", color.replace("text-", "bg-"))}
            style={{ width: `${value}%` }}
          />
        </div>
        <span className="text-xs text-muted-foreground w-16 text-right">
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

export function WorldStatePanel({ worldState }: WorldStatePanelProps) {
  const { t } = useTranslation();

  return (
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
          icon={<Heart className="w-4 h-4" />}
          color="text-emerald-500 dark:text-emerald-400"
        />
        <GlobalTrend
          label={t("trends.conflictLevel")}
          value={worldState.globalConflict}
          icon={<Swords className="w-4 h-4" />}
          color="text-red-500 dark:text-red-400"
        />
        <GlobalTrend
          label={t("trends.innovation")}
          value={worldState.globalInnovation}
          icon={<Lightbulb className="w-4 h-4" />}
          color="text-cyan-500 dark:text-cyan-400"
        />
        <GlobalTrend
          label={t("trends.centralization")}
          value={worldState.globalCentralization}
          icon={<Building className="w-4 h-4" />}
          color="text-purple-500 dark:text-purple-400"
        />
      </div>

      <div className="flex items-center gap-2 pt-2 border-t border-border/50">
        <Users className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">
          {worldState.totalCivilizations} {t("game.civilizations")}
        </span>
      </div>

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
  );
}
