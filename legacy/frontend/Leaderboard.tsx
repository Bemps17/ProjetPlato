import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Trophy, Medal, Zap } from "lucide-react";

export default function Leaderboard() {
  const [, setLocation] = useLocation();
  const { data: stats = [] } = trpc.game.getLeaderboard.useQuery();

  const getMedalIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-6 h-6 text-yellow-400" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-gray-400" />;
    if (rank === 3) return <Medal className="w-6 h-6 text-orange-600" />;
    return <div className="w-6 h-6 flex items-center justify-center font-bold text-neon-pink">{rank}</div>;
  };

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
            <div className="flex items-center gap-3">
              <Trophy className="w-8 h-8 neon-pink" />
              <h1 className="text-2xl font-bold neon-pink" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                CLASSEMENT GLOBAL
              </h1>
            </div>
            <div className="w-20" />
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-4xl">
            {/* Leaderboard */}
            <Card className="border-2 border-neon-cyan/50 bg-card/50 backdrop-blur overflow-hidden">
              <div className="p-6">
                <div className="space-y-2">
                  {/* Header row */}
                  <div className="grid grid-cols-12 gap-4 p-4 border-b border-neon-pink/30 font-bold text-neon-cyan">
                    <div className="col-span-1">Rang</div>
                    <div className="col-span-5">Joueur</div>
                    <div className="col-span-2 text-right">Parties</div>
                    <div className="col-span-2 text-right">Victoires</div>
                    <div className="col-span-2 text-right">Score</div>
                  </div>

                  {/* Leaderboard rows */}
                  {stats.length > 0 ? (
                    stats.map((stat: any, index: number) => (
                      <div
                        key={stat.id}
                        className={`grid grid-cols-12 gap-4 p-4 rounded border transition-all duration-300 ${
                          index < 3
                            ? "border-neon-pink/50 bg-neon-pink/5"
                            : "border-foreground/10 hover:border-neon-cyan/50"
                        }`}
                      >
                        <div className="col-span-1 flex items-center justify-center">
                          {getMedalIcon(index + 1)}
                        </div>
                        <div className="col-span-5 flex items-center">
                          <span className="font-bold text-foreground">
                            Joueur {stat.userId}
                          </span>
                        </div>
                        <div className="col-span-2 text-right flex items-center justify-end">
                          <span className="text-foreground/80">{stat.gamesPlayed || 0}</span>
                        </div>
                        <div className="col-span-2 text-right flex items-center justify-end">
                          <span className="text-neon-cyan font-bold">{stat.gamesWon || 0}</span>
                        </div>
                        <div className="col-span-2 text-right flex items-center justify-end">
                          <span className="text-neon-pink font-bold text-lg">{stat.totalScore || 0}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center text-foreground/60">
                      Aucun joueur n'a encore joué. Soyez le premier !
                    </div>
                  )}
                </div>
              </div>
            </Card>

            {/* Stats summary */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <Card className="border-2 border-neon-pink/50 bg-card/50 backdrop-blur p-6 text-center">
                <div className="text-3xl font-bold neon-pink mb-2">{stats.length}</div>
                <div className="text-sm text-foreground/60">Joueurs actifs</div>
              </Card>
              <Card className="border-2 border-neon-cyan/50 bg-card/50 backdrop-blur p-6 text-center">
                <div className="text-3xl font-bold neon-cyan mb-2">
                  {stats.reduce((sum: number, s: any) => sum + (s.gamesPlayed || 0), 0)}
                </div>
                <div className="text-sm text-foreground/60">Parties jouées</div>
              </Card>
              <Card className="border-2 border-neon-purple/50 bg-card/50 backdrop-blur p-6 text-center">
                <div className="text-3xl font-bold neon-pink mb-2">
                  {Math.max(...stats.map((s: any) => s.totalScore || 0), 0)}
                </div>
                <div className="text-sm text-foreground/60">Score max</div>
              </Card>
            </div>

            {/* Action buttons */}
            <div className="mt-8 flex gap-4">
              <Button
                onClick={() => setLocation("/")}
                className="flex-1 bg-neon-pink hover:bg-neon-pink/80 text-background font-bold py-6"
              >
                Jouer
              </Button>
              <Button
                onClick={() => setLocation("/")}
                variant="outline"
                className="flex-1 border-neon-cyan text-neon-cyan hover:bg-neon-cyan/10 font-bold py-6"
              >
                Accueil
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
