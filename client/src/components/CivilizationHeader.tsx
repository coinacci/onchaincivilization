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
            <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
              Decision Available
            </Badge>
          ) : nextDecisionTime ? (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>
                Next decision{" "}
                {formatDistanceToNow(nextDecisionTime, { addSuffix: true })}
              </span>
            </div>
          ) : null}
          <p className="text-xs text-muted-foreground">
            Founded {formatDistanceToNow(civilization.createdAt, { addSuffix: true })}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatBar
          label="Stability"
          value={civilization.stats.stability}
          icon={<Shield className="w-4 h-4" />}
          color="blue"
        />
        <StatBar
          label="Influence"
          value={civilization.stats.influence}
          icon={<Sparkles className="w-4 h-4" />}
          color="purple"
        />
        <StatBar
          label="Knowledge"
          value={civilization.stats.knowledge}
          icon={<BookOpen className="w-4 h-4" />}
          color="gold"
        />
        <StatBar
          label="Prosperity"
          value={civilization.stats.prosperity}
          icon={<TrendingUp className="w-4 h-4" />}
          color="green"
        />
      </div>

      <div className="flex flex-wrap gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Traits
          </p>
          <div className="flex flex-wrap gap-1.5">
            {civilization.traits.length > 0 ? (
              civilization.traits.map((trait) => (
                <TraitBadge key={trait} trait={trait} />
              ))
            ) : (
              <span className="text-sm text-muted-foreground">
                No traits developed yet
              </span>
            )}
          </div>
        </div>

        {civilization.flags.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Hidden Aspects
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
