import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import type { EraType } from "@shared/schema";
import { Crown, Building2, Castle, Globe2, Factory, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

interface EraBadgeProps {
  era: EraType;
  size?: "sm" | "md" | "lg";
}

const eraIcons: Record<EraType, React.ReactNode> = {
  nomadic: <Crown className="w-4 h-4" />,
  city_state: <Building2 className="w-4 h-4" />,
  kingdom: <Castle className="w-4 h-4" />,
  empire: <Globe2 className="w-4 h-4" />,
  industrial: <Factory className="w-4 h-4" />,
  digital_nation: <Cpu className="w-4 h-4" />,
};

const eraColors: Record<EraType, string> = {
  nomadic: "bg-amber-900/50 text-amber-700 dark:text-amber-200 border-amber-700/50",
  city_state: "bg-emerald-900/50 text-emerald-700 dark:text-emerald-200 border-emerald-700/50",
  kingdom: "bg-blue-900/50 text-blue-700 dark:text-blue-200 border-blue-700/50",
  empire: "bg-purple-900/50 text-purple-700 dark:text-purple-200 border-purple-700/50",
  industrial: "bg-slate-800/50 text-slate-700 dark:text-slate-200 border-slate-600/50",
  digital_nation: "bg-cyan-900/50 text-cyan-700 dark:text-cyan-200 border-cyan-700/50",
};

export function EraBadge({ era, size = "md" }: EraBadgeProps) {
  const { t } = useTranslation();
  
  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
    lg: "text-base px-4 py-1.5",
  };

  return (
    <Badge
      variant="outline"
      className={cn(
        "relative overflow-hidden border gap-1.5 font-medium",
        eraColors[era],
        sizeClasses[size]
      )}
      data-testid={`badge-era-${era}`}
    >
      <span className="absolute inset-0 era-shimmer" />
      <span className="relative z-10 flex items-center gap-1.5">
        {eraIcons[era]}
        {t(`eras.${era}`)}
      </span>
    </Badge>
  );
}
