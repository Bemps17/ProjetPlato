import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useLocation } from "wouter";
import { Zap, Users, Trophy, Gamepad2 } from "lucide-react";
import { getLoginUrl } from "@/const";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [gameCode, setGameCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleCreateGame = async () => {
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
      return;
    }
    setIsLoading(true);
    setLocation("/game/create");
  };

  const handleJoinGame = async () => {
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
      return;
    }
    if (!gameCode.trim()) {
      alert("Veuillez entrer un code de partie");
      return;
    }
    setIsLoading(true);
    setLocation(`/game/join/${gameCode.toUpperCase()}`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Animated background grid */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(255, 0, 255, 0.05) 25%, rgba(255, 0, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(255, 0, 255, 0.05) 75%, rgba(255, 0, 255, 0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 255, 255, 0.05) 25%, rgba(0, 255, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 255, 255, 0.05) 75%, rgba(0, 255, 255, 0.05) 76%, transparent 77%, transparent)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="border-b border-neon-pink/30 py-6 px-4">
          <div className="container flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Zap className="w-8 h-8 neon-pink" />
              <h1 className="text-3xl font-bold neon-pink" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                BACCALAURÉAT
              </h1>
            </div>
            <div className="text-sm neon-cyan">
              {isAuthenticated ? (
                <span>Connecté en tant que {user?.name}</span>
              ) : (
                <span>Connectez-vous pour jouer</span>
              )}
            </div>
          </div>
        </header>

        {/* Main content area */}
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-4xl">
            {/* Title section */}
            <div className="text-center mb-12">
              <h2 className="text-5xl font-bold mb-4 neon-pink" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                JEU MULTIJOUEUR
              </h2>
              <p className="text-xl neon-cyan mb-2">Trouvez des mots créatifs en temps réel</p>
              <div className="h-1 w-32 bg-gradient-to-r from-neon-pink to-neon-cyan mx-auto" />
            </div>

            {/* Game options grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Create game card */}
              <Card className="border-2 border-neon-pink/50 bg-card/50 backdrop-blur hover:border-neon-pink transition-all duration-300 hover:shadow-lg hover:shadow-neon-pink/20">
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Gamepad2 className="w-8 h-8 neon-pink" />
                    <h3 className="text-2xl font-bold neon-pink" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                      CRÉER
                    </h3>
                  </div>
                  <p className="text-foreground/80 mb-6">
                    Créez une nouvelle partie et invitez vos amis avec un code unique.
                  </p>
                  <Button
                    onClick={handleCreateGame}
                    disabled={isLoading}
                    className="w-full bg-neon-pink hover:bg-neon-pink/80 text-background font-bold py-6 text-lg"
                  >
                    {isLoading ? "Chargement..." : "Créer une partie"}
                  </Button>
                </div>
              </Card>

              {/* Join game card */}
              <Card className="border-2 border-neon-cyan/50 bg-card/50 backdrop-blur hover:border-neon-cyan transition-all duration-300 hover:shadow-lg hover:shadow-neon-cyan/20">
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="w-8 h-8 neon-cyan" />
                    <h3 className="text-2xl font-bold neon-cyan" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                      REJOINDRE
                    </h3>
                  </div>
                  <p className="text-foreground/80 mb-6">
                    Entrez le code d'une partie pour rejoindre vos amis.
                  </p>
                  <div className="space-y-3">
                    <Input
                      placeholder="Code de partie (ex: ABC123)"
                      value={gameCode}
                      onChange={(e) => setGameCode(e.target.value.toUpperCase())}
                      maxLength={8}
                      className="border-neon-cyan/50 bg-background/50 text-foreground placeholder-foreground/40 text-center text-lg font-bold uppercase"
                      onKeyPress={(e) => e.key === "Enter" && handleJoinGame()}
                    />
                    <Button
                      onClick={handleJoinGame}
                      disabled={isLoading || !gameCode.trim()}
                      className="w-full bg-neon-cyan hover:bg-neon-cyan/80 text-background font-bold py-6 text-lg"
                    >
                      {isLoading ? "Chargement..." : "Rejoindre"}
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            {/* Leaderboard preview */}
            <Card className="border-2 border-neon-purple/50 bg-card/50 backdrop-blur">
              <div className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Trophy className="w-8 h-8 neon-pink" />
                  <h3 className="text-2xl font-bold neon-pink" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                    CLASSEMENT
                  </h3>
                </div>
                <p className="text-foreground/80 mb-4">
                  Consultez le classement global et vos statistiques personnelles.
                </p>
                <Button
                  onClick={() => setLocation("/leaderboard")}
                  variant="outline"
                  className="w-full border-neon-cyan text-neon-cyan hover:bg-neon-cyan/10 font-bold py-6 text-lg"
                >
                  Voir le classement
                </Button>
              </div>
            </Card>

            {/* Features section */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold neon-pink mb-2">60s</div>
                <p className="text-sm text-foreground/60">Timer synchronisé</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold neon-cyan mb-2">∞</div>
                <p className="text-sm text-foreground/60">Joueurs illimités</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold neon-pink mb-2">6+</div>
                <p className="text-sm text-foreground/60">Catégories</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold neon-cyan mb-2">⚡</div>
                <p className="text-sm text-foreground/60">Temps réel</p>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-neon-pink/30 py-6 px-4 text-center text-foreground/60 text-sm">
          <p>Jeu du Baccalauréat © 2025 | Cyberpunk Edition</p>
        </footer>
      </div>
    </div>
  );
}
