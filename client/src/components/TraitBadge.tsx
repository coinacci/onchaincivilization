import { Badge } from "@/components/ui/badge";
import { type TraitType, type FlagType } from "@shared/schema";
import {
  Brain,
  Sword,
  Handshake,
  Crown,
  Shuffle,
  Lightbulb,
  Landmark,
  Coins,
  ShieldAlert,
  Building,
  Globe,
  Link2Off,
  MapPin,
  Network,
  Users,
  Heart,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface TraitBadgeProps {
  trait: TraitType;
}

interface FlagBadgeProps {
  flag: FlagType;
  hidden?: boolean;
}

const traitConfig: Record<
  TraitType,
  { icon: React.ReactNode; label: string; color: string }
> = {
  rational: {
    icon: <Brain className="w-3 h-3" />,
    label: "Rational",
    color: "bg-blue-900/40 text-blue-300 border-blue-700/40",
  },
  brutal: {
    icon: <Sword className="w-3 h-3" />,
    label: "Brutal",
    color: "bg-red-900/40 text-red-300 border-red-700/40",
  },
  diplomatic: {
    icon: <Handshake className="w-3 h-3" />,
    label: "Diplomatic",
    color: "bg-emerald-900/40 text-emerald-300 border-emerald-700/40",
  },
  elitist: {
    icon: <Crown className="w-3 h-3" />,
    label: "Elitist",
    color: "bg-purple-900/40 text-purple-300 border-purple-700/40",
  },
  chaotic: {
    icon: <Shuffle className="w-3 h-3" />,
    label: "Chaotic",
    color: "bg-orange-900/40 text-orange-300 border-orange-700/40",
  },
  innovative: {
    icon: <Lightbulb className="w-3 h-3" />,
    label: "Innovative",
    color: "bg-cyan-900/40 text-cyan-300 border-cyan-700/40",
  },
  traditional: {
    icon: <Landmark className="w-3 h-3" />,
    label: "Traditional",
    color: "bg-amber-900/40 text-amber-300 border-amber-700/40",
  },
  mercantile: {
    icon: <Coins className="w-3 h-3" />,
    label: "Mercantile",
    color: "bg-yellow-900/40 text-yellow-300 border-yellow-700/40",
  },
};

const flagConfig: Record<
  FlagType,
  { icon: React.ReactNode; label: string; color: string }
> = {
  low_trust: {
    icon: <ShieldAlert className="w-3 h-3" />,
    label: "Low Trust",
    color: "bg-rose-900/30 text-rose-400 border-rose-800/30",
  },
  centralized_power: {
    icon: <Building className="w-3 h-3" />,
    label: "Centralized",
    color: "bg-violet-900/30 text-violet-400 border-violet-800/30",
  },
  isolationist: {
    icon: <Link2Off className="w-3 h-3" />,
    label: "Isolationist",
    color: "bg-slate-800/30 text-slate-400 border-slate-700/30",
  },
  fragile_unity: {
    icon: <ShieldAlert className="w-3 h-3" />,
    label: "Fragile Unity",
    color: "bg-orange-900/30 text-orange-400 border-orange-800/30",
  },
  expansionist: {
    icon: <MapPin className="w-3 h-3" />,
    label: "Expansionist",
    color: "bg-indigo-900/30 text-indigo-400 border-indigo-800/30",
  },
  decentralized: {
    icon: <Network className="w-3 h-3" />,
    label: "Decentralized",
    color: "bg-teal-900/30 text-teal-400 border-teal-800/30",
  },
  cosmopolitan: {
    icon: <Globe className="w-3 h-3" />,
    label: "Cosmopolitan",
    color: "bg-sky-900/30 text-sky-400 border-sky-800/30",
  },
  resilient: {
    icon: <Heart className="w-3 h-3" />,
    label: "Resilient",
    color: "bg-green-900/30 text-green-400 border-green-800/30",
  },
};

export function TraitBadge({ trait }: TraitBadgeProps) {
  const config = traitConfig[trait];

  return (
    <Badge
      variant="outline"
      className={cn("gap-1 font-medium", config.color)}
      data-testid={`badge-trait-${trait}`}
    >
      {config.icon}
      {config.label}
    </Badge>
  );
}

export function FlagBadge({ flag, hidden = false }: FlagBadgeProps) {
  const config = flagConfig[flag];

  if (hidden) {
    return (
      <Badge
        variant="outline"
        className="gap-1 font-medium bg-muted/30 text-muted-foreground border-muted"
        data-testid={`badge-flag-${flag}`}
      >
        <span className="opacity-50">???</span>
      </Badge>
    );
  }

  return (
    <Badge
      variant="outline"
      className={cn("gap-1 font-medium", config.color)}
      data-testid={`badge-flag-${flag}`}
    >
      {config.icon}
      {config.label}
    </Badge>
  );
}
