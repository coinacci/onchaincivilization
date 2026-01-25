import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { DecisionRecord, DecisionAxis } from "@shared/schema";
import { History, Lightbulb, Coins, Sword, Palette, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

interface HistoryTimelineProps {
  history: DecisionRecord[];
  maxItems?: number;
}

const axisIcons: Record<DecisionAxis, React.ReactNode> = {
  knowledge: <Lightbulb className="w-4 h-4" />,
  trade: <Coins className="w-4 h-4" />,
  power: <Sword className="w-4 h-4" />,
  culture: <Palette className="w-4 h-4" />,
};

const axisColors: Record<DecisionAxis, string> = {
  knowledge: "text-cyan-500 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
  trade: "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/30",
  power: "text-red-500 dark:text-red-400 bg-red-500/10 border-red-500/30",
  culture: "text-purple-500 dark:text-purple-400 bg-purple-500/10 border-purple-500/30",
};

export function HistoryTimeline({
  history,
  maxItems = 10,
}: HistoryTimelineProps) {
  const { t } = useTranslation();
  const displayHistory = history.slice(-maxItems).reverse();

  if (displayHistory.length === 0) {
    return (
      <Card className="p-5" data-testid="card-history">
        <div className="flex items-center gap-2 mb-4">
          <History className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">{t("game.decisionHistory")}</h3>
        </div>
        <div className="text-center py-8 text-muted-foreground">
          <History className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p>{t("game.noDecisions")}</p>
          <p className="text-sm">{t("game.historyRecorded")}</p>
        </div>
      </Card>
    );
  }

  // Helper to translate or return original text if not a translation key
  const translateText = (text: string): string => {
    const translated = t(text);
    // If translation returns the same key, it means no translation exists
    return translated === text && !text.startsWith("decisions.") ? text : translated;
  };

  return (
    <Card className="p-5" data-testid="card-history">
      <div className="flex items-center gap-2 mb-4">
        <History className="w-5 h-5 text-primary" />
        <h3 className="font-semibold">{t("game.decisionHistory")}</h3>
        <Badge variant="secondary" className="ml-auto">
          {history.length} {t("game.total")}
        </Badge>
      </div>

      <div className="relative space-y-0 max-h-[240px] overflow-y-auto pr-2">
        <div className="absolute left-[11px] top-3 bottom-3 w-0.5 bg-border" />

        {displayHistory.map((record, index) => (
          <div
            key={`${record.decisionId}-${record.timestamp}`}
            className="relative pl-8 pb-4 last:pb-0"
            data-testid={`history-item-${index}`}
          >
            <div
              className={cn(
                "absolute left-0 w-6 h-6 rounded-full flex items-center justify-center border-2 bg-background",
                axisColors[record.axis]
              )}
            >
              {axisIcons[record.axis]}
            </div>

            <div className="space-y-1">
              <div className="flex items-start justify-between gap-2">
                <p className="font-medium text-sm">{translateText(record.title)}</p>
                <span className="text-xs text-muted-foreground shrink-0">
                  {formatDistanceToNow(record.timestamp, { addSuffix: true })}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{translateText(record.optionText)}</p>
              {record.txHash && (
                <a
                  href={`https://basescan.org/tx/${record.txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-primary/80 hover:text-primary transition-colors"
                  data-testid={`link-tx-${record.decisionId}`}
                >
                  <ExternalLink className="w-3 h-3" />
                  {t("game.viewOnChain")}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
