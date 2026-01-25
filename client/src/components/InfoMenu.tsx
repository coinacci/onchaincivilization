import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  HelpCircle,
  Clock,
  Brain,
  Globe,
  Scroll,
  Zap,
  Crown,
  Shield,
  Sparkles,
  BookOpen,
  TrendingUp,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface InfoMenuProps {
  externalOpen?: boolean;
  onExternalOpenChange?: (open: boolean) => void;
}

export function InfoMenu({ externalOpen, onExternalOpenChange }: InfoMenuProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<"features" | "stats" | null>("features");

  useEffect(() => {
    if (externalOpen !== undefined) {
      setOpen(externalOpen);
      if (externalOpen) {
        setExpandedSection("features");
      }
    }
  }, [externalOpen]);

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    onExternalOpenChange?.(newOpen);
  };

  const features = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: t("features.decision.title"),
      description: t("features.decision.description"),
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: t("features.noGrind.title"),
      description: t("features.noGrind.description"),
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: t("features.sharedWorld.title"),
      description: t("features.sharedWorld.description"),
    },
    {
      icon: <Scroll className="w-6 h-6" />,
      title: t("features.history.title"),
      description: t("features.history.description"),
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: t("features.globalEvents.title"),
      description: t("features.globalEvents.description"),
    },
    {
      icon: <Crown className="w-6 h-6" />,
      title: t("features.eternal.title"),
      description: t("features.eternal.description"),
    },
  ];

  const stats = [
    {
      icon: <Shield className="w-5 h-5" />,
      name: t("stats.stability.name"),
      description: t("stats.stability.description"),
      color: "text-blue-500 dark:text-blue-400",
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      name: t("stats.influence.name"),
      description: t("stats.influence.description"),
      color: "text-purple-500 dark:text-purple-400",
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      name: t("stats.knowledge.name"),
      description: t("stats.knowledge.description"),
      color: "text-amber-600 dark:text-amber-400",
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      name: t("stats.prosperity.name"),
      description: t("stats.prosperity.description"),
      color: "text-emerald-500 dark:text-emerald-400",
    },
  ];

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          data-testid="button-info-menu"
        >
          <HelpCircle className="w-5 h-5" />
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle className="font-serif text-xl">
            {t("hero.learnMore")}
          </SheetTitle>
        </SheetHeader>

        <div className="space-y-4">
          <div className="border rounded-lg overflow-hidden">
            <button
              onClick={() => setExpandedSection(expandedSection === "features" ? null : "features")}
              className="w-full flex items-center justify-between p-4 text-left hover-elevate"
              data-testid="button-expand-features"
            >
              <span className="font-semibold">{t("features.title")}</span>
              {expandedSection === "features" ? (
                <ChevronUp className="w-5 h-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-5 h-5 text-muted-foreground" />
              )}
            </button>
            {expandedSection === "features" && (
              <div className="p-4 pt-0 space-y-3 border-t">
                <p className="text-sm text-muted-foreground mb-4">
                  {t("features.subtitle")}
                </p>
                {features.map((feature, index) => (
                  <Card key={index} className="p-3 flex items-start gap-3">
                    <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      {feature.icon}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-medium text-sm">{feature.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        {feature.description}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          <div className="border rounded-lg overflow-hidden">
            <button
              onClick={() => setExpandedSection(expandedSection === "stats" ? null : "stats")}
              className="w-full flex items-center justify-between p-4 text-left hover-elevate"
              data-testid="button-expand-stats"
            >
              <span className="font-semibold">{t("stats.title")}</span>
              {expandedSection === "stats" ? (
                <ChevronUp className="w-5 h-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-5 h-5 text-muted-foreground" />
              )}
            </button>
            {expandedSection === "stats" && (
              <div className="p-4 pt-0 space-y-3 border-t">
                <p className="text-sm text-muted-foreground mb-4">
                  {t("stats.subtitle")}
                </p>
                {stats.map((stat, index) => (
                  <Card key={index} className="p-3 flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-md bg-muted flex items-center justify-center shrink-0 ${stat.color}`}>
                      {stat.icon}
                    </div>
                    <div className="min-w-0">
                      <h4 className={`font-medium text-sm ${stat.color}`}>{stat.name}</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        {stat.description}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function useInfoMenu() {
  const [isOpen, setIsOpen] = useState(false);
  
  const openInfoMenu = () => setIsOpen(true);
  const closeInfoMenu = () => setIsOpen(false);
  
  return { isOpen, openInfoMenu, closeInfoMenu, setIsOpen };
}
