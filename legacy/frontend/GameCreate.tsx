import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Users, Zap } from "lucide-react";

export default function GameCreate() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [copied, setCopied] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<number[]>([1, 2, 3, 4]);

  // Fetch default categories
  const { data: categories = [] } = trpc.game.getCategories.useQuery();

  // Create game mutation
  const createGameMutation = trpc.game.createGame.useMutation({
    onSuccess: (data: any) => {
      setLocation(`/game/${data.code}`);
    },
    onError: (error: any) => {
      alert(`Erreur: ${error.message}`);
    },
  });

  const handleCreateGame = async () => {
    if (selectedCategories.length === 0) {
      alert("Sélectionnez au moins une catégorie");
      return;
    }
    createGameMutation.mutate({ categoryIds: selectedCategories } as any);
  };

  const handleCopyCode = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
            <h1 className="text-2xl font-bold neon-pink" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              CRÉER UNE PARTIE
            </h1>
            <div className="w-20" />
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-2xl space-y-8">
            {/* Host info */}
            <Card className="border-2 border-neon-pink/50 bg-card/50 backdrop-blur p-6">
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-6 h-6 neon-cyan" />
                <h2 className="text-xl font-bold neon-cyan">Hôte de la partie</h2>
              </div>
              <p className="text-foreground/80">{user?.name}</p>
            </Card>

            {/* Categories selection */}
            <Card className="border-2 border-neon-cyan/50 bg-card/50 backdrop-blur p-6">
              <div className="flex items-center gap-3 mb-6">
                <Zap className="w-6 h-6 neon-pink" />
                <h2 className="text-xl font-bold neon-pink">Sélectionnez les catégories</h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {categories.map((category: any) => (
                  <button
                    key={category.id}
                    onClick={() => {
                      setSelectedCategories((prev) =>
                        prev.includes(category.id)
                          ? prev.filter((id) => id !== category.id)
                          : [...prev, category.id]
                      );
                    }}
                    className={`p-4 rounded border-2 transition-all duration-300 text-left ${
                      selectedCategories.includes(category.id)
                        ? "border-neon-pink bg-neon-pink/10 text-neon-pink"
                        : "border-foreground/20 bg-background/50 text-foreground/60 hover:border-neon-cyan"
                    }`}
                  >
                    <div className="font-bold">{category.name}</div>
                    <div className="text-sm opacity-70">{category.description}</div>
                  </button>
                ))}
              </div>
            </Card>

            {/* Action buttons */}
            <div className="space-y-4">
              <Button
                onClick={handleCreateGame}
                disabled={createGameMutation.isPending || selectedCategories.length === 0}
                className="w-full bg-neon-pink hover:bg-neon-pink/80 text-background font-bold py-6 text-lg"
              >
                {createGameMutation.isPending ? "Création en cours..." : "Créer la partie"}
              </Button>
              <Button
                onClick={() => setLocation("/")}
                variant="outline"
                className="w-full border-neon-cyan text-neon-cyan hover:bg-neon-cyan/10"
              >
                Annuler
              </Button>
            </div>

            {/* Info */}
            <div className="text-center text-foreground/60 text-sm">
              <p>Une fois créée, vous recevrez un code unique pour inviter vos amis.</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
