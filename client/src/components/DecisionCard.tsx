import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Decision, DecisionAxis } from "@shared/schema";
import {
  Lightbulb,
  Coins,
  Sword,
  Palette,
  ChevronRight,
  AlertTriangle,
  Loader2,
  Link as LinkIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface DecisionCardProps {
  decision: Decision;
  civilizationId: string;
  onChoose: (optionId: string, txHash?: string) => void;
  disabled?: boolean;
  walletConnected?: boolean;
  onWalletError?: (message: string) => void;
}

const axisConfig: Record<
  DecisionAxis,
  { icon: React.ReactNode; color: string; bgColor: string }
> = {
  knowledge: {
    icon: <Lightbulb className="w-5 h-5" />,
    color: "text-cyan-500 dark:text-cyan-400",
    bgColor: "bg-cyan-500/10 border-cyan-500/30",
  },
  trade: {
    icon: <Coins className="w-5 h-5" />,
    color: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-500/10 border-amber-500/30",
  },
  power: {
    icon: <Sword className="w-5 h-5" />,
    color: "text-red-500 dark:text-red-400",
    bgColor: "bg-red-500/10 border-red-500/30",
  },
  culture: {
    icon: <Palette className="w-5 h-5" />,
    color: "text-purple-500 dark:text-purple-400",
    bgColor: "bg-purple-500/10 border-purple-500/30",
  },
};

export function DecisionCard({
  decision,
  civilizationId,
  onChoose,
  disabled = false,
  walletConnected = false,
  onWalletError,
}: DecisionCardProps) {
  const { t } = useTranslation();
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const config = axisConfig[decision.axis];

  const handleSelect = (optionId: string) => {
    if (disabled || isSubmitting) return;
    setSelectedOption(optionId);
    setConfirming(true);
  };

  const handleConfirm = async () => {
    if (!selectedOption || isSubmitting) return;

    setIsSubmitting(true);

    try {
      if (walletConnected) {
        const { sendDecisionTransaction } = await import("@/lib/wallet");
        try {
          const result = await sendDecisionTransaction(
            decision.id,
            selectedOption,
            civilizationId
          );
          onChoose(selectedOption, result.hash);
        } catch (walletError: any) {
          if (walletError.message?.includes("rejected") || walletError.code === 4001) {
            onWalletError?.(t("wallet.txRejected") || "Transaction rejected");
          } else if (walletError.message?.includes("Base network")) {
            onWalletError?.(t("wallet.switchToBase") || "Please switch to Base network");
          } else {
            // For other wallet errors, still proceed with off-chain decision
            // This handles cases where wallet is "connected" but unavailable
            onChoose(selectedOption);
          }
          // Reset state on wallet errors - don't proceed if user rejected
          setIsSubmitting(false);
          setConfirming(false);
          setSelectedOption(null);
          return;
        }
      } else {
        // No wallet - proceed with off-chain decision
        onChoose(selectedOption);
      }
    } catch (error) {
      // Unexpected error - still allow off-chain decision
      onChoose(selectedOption);
    } finally {
      setIsSubmitting(false);
      setConfirming(false);
      setSelectedOption(null);
    }
  };

  const handleCancel = () => {
    if (isSubmitting) return;
    setConfirming(false);
    setSelectedOption(null);
  };

  return (
    <Card
      className={cn(
        "p-6 space-y-6 border-2 transition-all duration-300",
        config.bgColor
      )}
      data-testid="card-decision"
    >
      <div className="space-y-3">
        <div className="flex items-center gap-3 flex-wrap">
          <Badge
            variant="outline"
            className={cn(
              "gap-1.5 px-3 py-1 font-semibold uppercase tracking-wide",
              config.color,
              config.bgColor
            )}
          >
            {config.icon}
            {t(`axes.${decision.axis}`)}
          </Badge>
        </div>

        <h3 className="text-2xl font-serif font-bold text-gradient-gold">
          {t(decision.title)}
        </h3>

        <p className="text-muted-foreground leading-relaxed">
          {t(decision.description)}
        </p>
      </div>

      <div className="space-y-3">
        {decision.options.map((option) => {
          const isSelected = selectedOption === option.id;

          return (
            <div key={option.id} className="space-y-2">
              <button
                onClick={() => handleSelect(option.id)}
                disabled={disabled || (confirming && !isSelected)}
                className={cn(
                  "w-full p-4 rounded-lg border text-left transition-all duration-200",
                  "hover-elevate active-elevate-2",
                  isSelected
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card hover:border-primary/50",
                  (disabled || (confirming && !isSelected)) &&
                    "opacity-50 cursor-not-allowed"
                )}
                data-testid={`button-option-${option.id}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 flex-1">
                    <p className="font-medium">{t(option.text)}</p>
                    <p className="text-sm text-muted-foreground">
                      {t(option.shortTermEffect)}
                    </p>
                    <p className="text-xs text-amber-600 dark:text-amber-400/70 flex items-center gap-1 mt-2">
                      <AlertTriangle className="w-3 h-3" />
                      {t(option.longTermHint)}
                    </p>
                  </div>
                  <ChevronRight
                    className={cn(
                      "w-5 h-5 mt-1 transition-transform",
                      isSelected ? "text-primary rotate-90" : "text-muted-foreground"
                    )}
                  />
                </div>
              </button>

              {isSelected && confirming && (
                <div className="flex gap-2 pl-4">
                  <Button
                    onClick={handleConfirm}
                    className="flex-1"
                    disabled={isSubmitting}
                    data-testid="button-confirm-decision"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        {walletConnected ? t("wallet.signing") : t("game.processing")}
                      </>
                    ) : (
                      <>
                        {walletConnected && <LinkIcon className="w-4 h-4 mr-2" />}
                        {walletConnected ? t("game.confirmOnChain") : t("game.confirmDecision")}
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleCancel}
                    disabled={isSubmitting}
                    data-testid="button-cancel-decision"
                  >
                    {t("game.cancel")}
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="text-xs text-muted-foreground text-center italic">
        {t("game.decisionIrreversible")}
      </p>
    </Card>
  );
}
