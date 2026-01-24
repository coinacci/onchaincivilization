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
} from "lucide-react";
import { useLocation } from "wouter";

export default function Landing() {
  const [, setLocation] = useLocation();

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
              Onchain Strategy Game
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
              <span className="text-gradient-gold">Onchain</span>
              <br />
              <span className="text-foreground">Civilization</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Shape history through decisive moments. One decision every 6 hours.
              No farming. No grinding. Just the weight of consequence.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                onClick={() => setLocation("/play")}
                className="text-lg px-8 py-6"
                data-testid="button-start-playing"
              >
                <Crown className="w-5 h-5 mr-2" />
                Begin Your Legacy
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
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
                Learn More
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
              A New Kind of Strategy
            </h2>
            <p className="text-lg text-muted-foreground">
              You are not a character. You are not a builder. 
              You are the invisible hand guiding your civilization through time.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <FeatureCard
              icon={<Clock className="w-8 h-8" />}
              title="6-Hour Decisions"
              description="Every 6 hours, you face one meaningful choice. Decisions are irreversible and shape your civilization's destiny."
            />
            <FeatureCard
              icon={<Brain className="w-8 h-8" />}
              title="No Grinding"
              description="No farming, no reflexes, no endless clicking. Just careful thought and the patience to see consequences unfold."
            />
            <FeatureCard
              icon={<Globe className="w-8 h-8" />}
              title="Shared World"
              description="All civilizations share a single world state. Your actions affect global trends that ripple through history."
            />
            <FeatureCard
              icon={<Scroll className="w-8 h-8" />}
              title="Living History"
              description="Your civilization NFT is a living record - every decision, every era, every rise and fall preserved onchain."
            />
            <FeatureCard
              icon={<Zap className="w-8 h-8" />}
              title="Global Events"
              description="When collective behavior reaches thresholds, world-altering events emerge - from Knowledge Explosions to Ages of Empire."
            />
            <FeatureCard
              icon={<Crown className="w-8 h-8" />}
              title="Eternal Civilizations"
              description="Civilizations never die. They may collapse, enter dark ages, but their history and potential remain forever."
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-t border-border/50 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Four Pillars of Power
            </h2>
            <p className="text-lg text-muted-foreground">
              Every civilization is defined by four core attributes, 
              shaped solely by the decisions you make.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <StatCard
              icon={<Shield className="w-6 h-6" />}
              name="Stability"
              description="Internal cohesion and resistance to chaos"
              color="text-blue-400"
            />
            <StatCard
              icon={<Sparkles className="w-6 h-6" />}
              name="Influence"
              description="Soft power and diplomatic weight"
              color="text-purple-400"
            />
            <StatCard
              icon={<BookOpen className="w-6 h-6" />}
              name="Knowledge"
              description="Scientific and cultural advancement"
              color="text-amber-400"
            />
            <StatCard
              icon={<TrendingUp className="w-6 h-6" />}
              name="Prosperity"
              description="Economic wealth and resources"
              color="text-emerald-400"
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
              Ready to Shape History?
            </h2>
            <p className="text-lg text-muted-foreground max-w-lg mx-auto">
              Found your civilization today. Your first decision awaits.
            </p>
            <Button
              size="lg"
              onClick={() => setLocation("/play")}
              className="text-lg px-8 py-6"
              data-testid="button-start-cta"
            >
              <Crown className="w-5 h-5 mr-2" />
              Found Your Civilization
            </Button>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/50">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Onchain Civilization - A Farcaster Native Strategy Game</p>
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
