import { Link, useLocation } from "wouter";
import { LanguageSelector } from "./LanguageSelector";
import { ThemeToggle } from "./ThemeToggle";
import { WalletConnect } from "./WalletConnect";
import { InfoMenu } from "./InfoMenu";
import { useInfoMenuContext } from "@/contexts/InfoMenuContext";
import { Crown } from "lucide-react";

export function AppHeader() {
  const [location] = useLocation();
  const isGame = location === "/play";
  const { isOpen, setIsOpen } = useInfoMenuContext();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 hover-elevate rounded-md px-2 py-1">
          <Crown className="w-6 h-6 text-primary" />
          <span className="font-serif font-bold text-lg text-gradient-gold hidden sm:inline">
            Onchain Civilization
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <InfoMenu externalOpen={isOpen} onExternalOpenChange={setIsOpen} />
          <LanguageSelector />
          <ThemeToggle />
          <WalletConnect />
        </div>
      </div>
    </header>
  );
}
