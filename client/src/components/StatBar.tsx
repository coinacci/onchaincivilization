import { cn } from "@/lib/utils";

interface StatBarProps {
  label: string;
  value: number;
  maxValue?: number;
  icon: React.ReactNode;
  color?: "gold" | "blue" | "purple" | "green";
  showValue?: boolean;
}

const colorClasses = {
  gold: "bg-gradient-to-r from-amber-600 to-amber-400",
  blue: "bg-gradient-to-r from-blue-600 to-cyan-400",
  purple: "bg-gradient-to-r from-purple-600 to-pink-400",
  green: "bg-gradient-to-r from-emerald-600 to-green-400",
};

export function StatBar({
  label,
  value,
  maxValue = 100,
  icon,
  color = "gold",
  showValue = true,
}: StatBarProps) {
  const percentage = Math.min((value / maxValue) * 100, 100);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-medium">
          <span className="text-primary">{icon}</span>
          <span>{label}</span>
        </div>
        {showValue && (
          <span className="text-sm font-mono text-muted-foreground">
            {value}/{maxValue}
          </span>
        )}
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out",
            colorClasses[color]
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
