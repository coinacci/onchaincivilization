import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Crown,
  Scroll,
  ChevronRight,
  PlayCircle,
  Zap,
} from "lucide-react";
import { useLocation } from "wouter";
import { useInfoMenuContext } from "@/contexts/InfoMenuContext";
import type { GameState } from "@shared/schema";

export default function Landing() {
  const { t } = useTranslation();
  const [, setLocation] = useLocation();
  const { openInfoMenu } = useInfoMenuContext();
  
  // Check if user has existing civilization
  const { data: gameState } = useQuery<GameState>({
    queryKey: ["/api/game"],
  });
  
  const hasCivilization = !!gameState?.civilization;

  return (
    <div className="min-h-screen flex items-center justify-center">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden w-full">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium">
              <Zap className="w-4 h-4" />
              {t("hero.badge")}
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
              <span className="text-gradient-gold">{t("hero.title1")}</span>
              <br />
              <span className="text-foreground">{t("hero.title2")}</span>
            </h1>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              {hasCivilization ? (
                <>
                  <Button
                    size="lg"
                    onClick={() => setLocation("/play")}
                    className="text-lg px-8 py-6"
                    data-testid="button-continue-playing"
                  >
                    <PlayCircle className="w-5 h-5 mr-2" />
                    {t("hero.continueButton")}
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setLocation("/play?new=true")}
                    className="text-lg px-8 py-6"
                    data-testid="button-start-new"
                  >
                    <Crown className="w-5 h-5 mr-2" />
                    {t("hero.newGameButton")}
                  </Button>
                </>
              ) : (
                <Button
                  size="lg"
                  onClick={() => setLocation("/play")}
                  className="text-lg px-8 py-6"
                  data-testid="button-start-playing"
                >
                  <Crown className="w-5 h-5 mr-2" />
                  {t("hero.startButton")}
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              )}
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6"
                data-testid="button-learn-more"
                onClick={openInfoMenu}
              >
                <Scroll className="w-5 h-5 mr-2" />
                {t("hero.learnMore")}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
