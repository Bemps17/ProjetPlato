import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation, useParams } from "wouter";
import { useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";
import { Copy, Check, Users, Play, Zap } from "lucide-react";

export default function GameLobby() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { code } = useParams<{ code: string }>();
  const [copied, setCopied] = useState(false);

  // Fetch game and players
  const { data: game } = trpc.game.getGame.useQuery(code || "");
  const { data: players = [] } = trpc.game.getGamePlayers.useQuery(game?.id || 0, {
    enabled: !!game?.id,
    refetchInterval: 2000, // Refetch every 2 seconds
  });

  const startGameMutation = trpc.game.updateGameStatus.useMutation({
    onSuccess: () => {
      setLocation(`/game/${code}/play`);
    },
  });

  const handleCopyCode = () => {
    if (code) {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleStartGame = () => {
    if (game?.id) {
      startGameMutation.mutate({ gameId: game.id, status: "playing" } as any);
    }
  };

  const isHost = user?.id === game?.creatorId;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Background grid */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(255, 0, 255, 0.05) 25%, rgba(255, 0, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(255, 0, 255, 0.05) 75%, rgba(255, 0, 255, 0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 255, 255, 0.05) 25%, rgba(0, 255, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 255, 255, 0.05) 75%, rgba(0, 255, 255, 0.05) 76%, transparent 77%, transparent)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="border-b border-neon-pink/30 py-6 px-4">
          <div className="container flex items-center justify-between">
            <Button
              onClick={() => setLocation("/")}
              variant="ghost"
              className="text-neon-cyan hover:text-neon-pink"
            >
              ← Retour
            </Button>
            <h1 className="text-2xl font-bold neon-pink" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              LOBBY - {code}
            </h1>
            <div className="w-20" />
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-2xl space-y-8">
            {/* Game code card */}
            <Card className="border-2 border-neon-cyan/50 bg-card/50 backdrop-blur p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm text-foreground/60 mb-2">Code de la partie</h2>
                  <div className="text-4xl font-bold neon-pink" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                    {code}
                  </div>
                </div>
                <Button
                  onClick={handleCopyCode}
                  className="bg-neon-cyan hover:bg-neon-cyan/80 text-background"
                >
                  {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                </Button>
              </div>
              <p className="text-foreground/60 text-sm mt-4">
                Partagez ce code avec vos amis pour qu'ils rejoignent la partie
              </p>
            </Card>

            {/* Players card */}
            <Card className="border-2 border-neon-pink/50 bg-card/50 backdrop-blur p-6">
              <div className="flex items-center gap-3 mb-6">
                <Users className="w-6 h-6 neon-cyan" />
                <h2 className="text-xl font-bold neon-cyan">Joueurs en attente ({players.length})</h2>
              </div>
              <div className="space-y-3">
                {players.map((player: any, index: number) => (
                  <div
                    key={player.id}
                    className="flex items-center gap-3 p-4 rounded border border-neon-pink/30 bg-background/50"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-pink to-neon-cyan flex items-center justify-center text-background font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-foreground">{player.name || "Joueur"}</div>
                      {player.id === game?.creatorId && (
                        <div className="text-xs text-neon-cyan">Hôte</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Start game button */}
            {isHost && (
              <Button
                onClick={handleStartGame}
                disabled={startGameMutation.isPending || players.length < 1}
                className="w-full bg-neon-pink hover:bg-neon-pink/80 text-background font-bold py-6 text-lg flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5" />
                {startGameMutation.isPending ? "Démarrage..." : "Démarrer la partie"}
              </Button>
            )}

            {!isHost && (
              <Card className="border-2 border-neon-cyan/50 bg-card/50 backdrop-blur p-6 text-center">
                <p className="text-foreground/80">
                  En attente du démarrage de la partie par l'hôte...
                </p>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
