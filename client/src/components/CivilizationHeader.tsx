import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Civilization } from "@shared/schema";
import { EraBadge } from "./EraBadge";
import { TraitBadge, FlagBadge } from "./TraitBadge";
import { StatBar } from "./StatBar";
import {
  Shield,
  Sparkles,
  BookOpen,
  TrendingUp,
  Clock,
  Quote,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface CivilizationHeaderProps {
  civilization: Civilization;
  canMakeDecision: boolean;
  nextDecisionTime: number | null;
}

export function CivilizationHeader({
  civilization,
  canMakeDecision,
  nextDecisionTime,
}: CivilizationHeaderProps) {
  const { t } = useTranslation();

  return (
    <Card className="p-6 space-y-6" data-testid="card-civilization-header">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="space-y-2">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-3xl font-serif font-bold text-gradient-gold">
              {civilization.name}
            </h1>
            <EraBadge era={civilization.era} />
          </div>
          {civilization.motto && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Quote className="w-4 h-4 shrink-0" />
              <p className="italic">"{civilization.motto}"</p>
            </div>
          )}
        </div>

        <div className="text-right space-y-1">
          {canMakeDecision ? (
            <Badge className="bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
              {t("game.decisionAvailable")}
            </Badge>
          ) : nextDecisionTime ? (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>
                {t("game.nextDecision")}{" "}
                {formatDistanceToNow(nextDecisionTime, { addSuffix: true })}
              </span>
            </div>
          ) : null}
          <p className="text-xs text-muted-foreground">
            {t("game.founded")} {formatDistanceToNow(civilization.createdAt, { addSuffix: true })}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatBar
          label={t("stats.stability.name")}
          value={civilization.stats.stability}
          icon={<Shield className="w-4 h-4" />}
          color="blue"
        />
        <StatBar
          label={t("stats.influence.name")}
          value={civilization.stats.influence}
          icon={<Sparkles className="w-4 h-4" />}
          color="purple"
        />
        <StatBar
          label={t("stats.knowledge.name")}
          value={civilization.stats.knowledge}
          icon={<BookOpen className="w-4 h-4" />}
          color="gold"
        />
        <StatBar
          label={t("stats.prosperity.name")}
          value={civilization.stats.prosperity}
          icon={<TrendingUp className="w-4 h-4" />}
          color="green"
        />
      </div>

      <div className="flex flex-wrap gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            {t("game.traits")}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {civilization.traits.length > 0 ? (
              civilization.traits.map((trait) => (
                <TraitBadge key={trait} trait={trait} />
              ))
            ) : (
              <span className="text-sm text-muted-foreground">
                {t("game.noTraits")}
              </span>
            )}
          </div>
        </div>

        {civilization.flags.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              {t("game.hiddenAspects")}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {civilization.flags.map((flag, index) => (
                <FlagBadge key={flag} flag={flag} hidden={index > 0} />
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
