import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Crown,
  Clock,
  Brain,
  Globe,
  Scroll,
  Zap,
  ChevronRight,
  Shield,
  Sparkles,
  BookOpen,
  TrendingUp,
  PlayCircle,
} from "lucide-react";
import { useLocation } from "wouter";
import type { GameState } from "@shared/schema";

export default function Landing() {
  const { t } = useTranslation();
  const [, setLocation] = useLocation();
  
  // Check if user has existing civilization
  const { data: gameState } = useQuery<GameState>({
    queryKey: ["/api/game"],
  });
  
  const hasCivilization = !!gameState?.civilization;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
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
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t("hero.subtitle")}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
                onClick={() => {
                  document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <Scroll className="w-5 h-5 mr-2" />
                {t("hero.learnMore")}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              {t("features.title")}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t("features.subtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <FeatureCard
              icon={<Clock className="w-8 h-8" />}
              title={t("features.decision.title")}
              description={t("features.decision.description")}
            />
            <FeatureCard
              icon={<Brain className="w-8 h-8" />}
              title={t("features.noGrind.title")}
              description={t("features.noGrind.description")}
            />
            <FeatureCard
              icon={<Globe className="w-8 h-8" />}
              title={t("features.sharedWorld.title")}
              description={t("features.sharedWorld.description")}
            />
            <FeatureCard
              icon={<Scroll className="w-8 h-8" />}
              title={t("features.history.title")}
              description={t("features.history.description")}
            />
            <FeatureCard
              icon={<Zap className="w-8 h-8" />}
              title={t("features.globalEvents.title")}
              description={t("features.globalEvents.description")}
            />
            <FeatureCard
              icon={<Crown className="w-8 h-8" />}
              title={t("features.eternal.title")}
              description={t("features.eternal.description")}
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-t border-border/50 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              {t("stats.title")}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t("stats.subtitle")}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <StatCard
              icon={<Shield className="w-6 h-6" />}
              name={t("stats.stability.name")}
              description={t("stats.stability.description")}
              color="text-blue-500 dark:text-blue-400"
            />
            <StatCard
              icon={<Sparkles className="w-6 h-6" />}
              name={t("stats.influence.name")}
              description={t("stats.influence.description")}
              color="text-purple-500 dark:text-purple-400"
            />
            <StatCard
              icon={<BookOpen className="w-6 h-6" />}
              name={t("stats.knowledge.name")}
              description={t("stats.knowledge.description")}
              color="text-amber-600 dark:text-amber-400"
            />
            <StatCard
              icon={<TrendingUp className="w-6 h-6" />}
              name={t("stats.prosperity.name")}
              description={t("stats.prosperity.description")}
              color="text-emerald-500 dark:text-emerald-400"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-border/50">
        <div className="container mx-auto px-4">
          <Card className="max-w-3xl mx-auto p-8 md:p-12 text-center space-y-6 bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
            <Crown className="w-16 h-16 mx-auto text-primary" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gradient-gold">
              {t("cta.title")}
            </h2>
            <p className="text-lg text-muted-foreground max-w-lg mx-auto">
              {t("cta.subtitle")}
            </p>
            <Button
              size="lg"
              onClick={() => setLocation("/play")}
              className="text-lg px-8 py-6"
              data-testid="button-start-cta"
            >
              <Crown className="w-5 h-5 mr-2" />
              {t("cta.button")}
            </Button>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/50">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>{t("footer.text")}</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="p-6 space-y-4 hover-elevate" data-testid={`card-feature-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
        {icon}
      </div>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </Card>
  );
}

function StatCard({
  icon,
  name,
  description,
  color,
}: {
  icon: React.ReactNode;
  name: string;
  description: string;
  color: string;
}) {
  return (
    <Card className="p-5 text-center space-y-3" data-testid={`card-stat-${name.toLowerCase()}`}>
      <div className={`mx-auto ${color}`}>{icon}</div>
      <h3 className={`text-lg font-semibold ${color}`}>{name}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </Card>
  );
}
