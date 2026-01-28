import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { GameEvent } from "@shared/schema";
import { Bell, User, Globe, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import { tr, es } from "date-fns/locale";
import i18n from "@/lib/i18n";

interface EventFeedProps {
  events: GameEvent[];
}

// Map English event titles to i18n keys
const eventTitleToKey: Record<string, string> = {
  "Bountiful Harvest": "bountifulHarvest",
  "Plague Outbreak": "plagueOutbreak",
  "Scholar's Breakthrough": "scholarsBreakthrough",
  "Political Intrigue": "politicalIntrigue",
  "Cultural Renaissance": "culturalRenaissance",
  "Age of Discovery": "ageOfDiscovery",
  "Great Conflict": "greatConflict",
  "Golden Age of Trade": "goldenAgeOfTrade",
};

// Get date-fns locale based on current language
function getDateLocale() {
  const lang = i18n.language;
  if (lang === "tr") return { locale: tr };
  if (lang === "es") return { locale: es };
  return {};
}

export function EventFeed({ events }: EventFeedProps) {
  const { t } = useTranslation();

  // Helper to get translated event title
  const getEventTitle = (event: GameEvent) => {
    // Check if it's a cross-civ impact event (format: crossCiv.{axis}.title)
    if (event.title.startsWith("crossCiv.") && event.i18nParams) {
      const translatedStat = t(`statNames.${event.i18nParams.stat}`, { defaultValue: event.i18nParams.stat });
      return t(event.title, { 
        actorName: event.i18nParams.actorName,
        impact: event.i18nParams.impact,
        stat: translatedStat,
        defaultValue: event.title 
      });
    }
    // Check if it's an era change event (format: eraChange.{advance|decline}.title)
    if (event.title.startsWith("eraChange.") && event.i18nParams) {
      const translatedEra = t(`eras.${event.i18nParams.stat}`, { defaultValue: event.i18nParams.stat });
      return t(event.title, { 
        stat: translatedEra,
        defaultValue: event.title 
      });
    }
    // Standard event with mapped key
    const key = eventTitleToKey[event.title];
    if (key) {
      return t(`events.${key}.title`, { defaultValue: event.title });
    }
    return event.title;
  };

  // Helper to get translated event description
  const getEventDescription = (event: GameEvent) => {
    // Check if it's a cross-civ impact event (format: crossCiv.{axis}.description)
    if (event.description.startsWith("crossCiv.") && event.i18nParams) {
      const translatedStat = t(`statNames.${event.i18nParams.stat}`, { defaultValue: event.i18nParams.stat });
      return t(event.description, { 
        actorName: event.i18nParams.actorName,
        impact: event.i18nParams.impact,
        stat: translatedStat,
        defaultValue: event.description 
      });
    }
    // Check if it's an era change event (format: eraChange.{advance|decline}.description)
    if (event.description.startsWith("eraChange.") && event.i18nParams) {
      const translatedEra = t(`eras.${event.i18nParams.stat}`, { defaultValue: event.i18nParams.stat });
      return t(event.description, { 
        stat: translatedEra,
        defaultValue: event.description 
      });
    }
    // Standard event with mapped key
    const key = eventTitleToKey[event.title];
    if (key) {
      return t(`events.${key}.description`, { defaultValue: event.description });
    }
    return event.description;
  };

  // Helper to get translated stat name
  const getStatName = (stat: string) => {
    return t(`statNames.${stat}`, { defaultValue: stat });
  };

  if (events.length === 0) {
    return (
      <Card className="p-5" data-testid="card-events">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">{t("game.recentEvents")}</h3>
        </div>
        <div className="text-center py-8 text-muted-foreground">
          <Bell className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p>{t("game.noEvents")}</p>
          <p className="text-sm">{t("game.eventsAppear")}</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-5" data-testid="card-events">
      <div className="flex items-center gap-2 mb-4">
        <Bell className="w-5 h-5 text-primary" />
        <h3 className="font-semibold">{t("game.recentEvents")}</h3>
      </div>

      <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
        {events.map((event) => (
          <div
            key={event.id}
            className={cn(
              "p-3 rounded-lg border transition-colors",
              event.type === "global"
                ? "bg-amber-500/5 border-amber-500/20"
                : "bg-card border-border"
            )}
            data-testid={`event-${event.id}`}
          >
            <div className="flex items-start gap-3">
              <div
                className={cn(
                  "p-1.5 rounded-md shrink-0",
                  event.type === "global"
                    ? "bg-amber-500/20 text-amber-600 dark:text-amber-400"
                    : "bg-primary/20 text-primary"
                )}
              >
                {event.type === "global" ? (
                  <Globe className="w-4 h-4" />
                ) : (
                  <User className="w-4 h-4" />
                )}
              </div>

              <div className="flex-1 space-y-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-medium text-sm truncate">{getEventTitle(event)}</p>
                  <Badge
                    variant="outline"
                    className={cn(
                      "shrink-0 text-xs",
                      event.type === "global"
                        ? "text-amber-600 dark:text-amber-400 border-amber-500/30"
                        : "text-muted-foreground"
                    )}
                  >
                    {event.type === "global" ? t("game.global") : t("game.personal")}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {getEventDescription(event)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatDistanceToNow(event.timestamp, { addSuffix: true, ...getDateLocale() })}
                </p>
              </div>
            </div>

            {Object.keys(event.effects).length > 0 && (
              <div className="flex items-center gap-2 mt-2 pt-2 border-t border-border/50">
                <Zap className="w-3 h-3 text-muted-foreground" />
                <div className="flex gap-2 flex-wrap">
                  {Object.entries(event.effects).map(([stat, change]) => (
                    <span
                      key={stat}
                      className={cn(
                        "text-xs font-mono",
                        (change as number) > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-500 dark:text-red-400"
                      )}
                    >
                      {getStatName(stat)}: {(change as number) > 0 ? "+" : ""}
                      {change}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
