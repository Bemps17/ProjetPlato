import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLocation, useParams } from "wouter";
import { useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";
import { Zap, RotateCw, Play } from "lucide-react";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const TIMER_DURATION = 60;

export default function GamePlay() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { code } = useParams<{ code: string }>();

  const [gamePhase, setGamePhase] = useState<"letter" | "playing" | "voting" | "results">("letter");
  const [selectedLetter, setSelectedLetter] = useState("");
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATION);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Fetch game
  const { data: game } = trpc.game.getGame.useQuery(code || "");
  const { data: categories = [] } = trpc.game.getCategories.useQuery();
  const { data: gameAnswers = [] } = trpc.game.getGameAnswers.useQuery(game?.id || 0, {
    enabled: gamePhase === "voting" && !!game?.id,
  });

  // Mutations
  const submitAnswersMutation = trpc.game.submitAnswers.useMutation({
    onSuccess: () => {
      setGamePhase("voting");
      setIsTimerRunning(false);
    },
  });

  // Timer effect
  useEffect(() => {
    if (!isTimerRunning || timeLeft <= 0) {
      if (timeLeft === 0 && isTimerRunning) {
        handleStopTimer();
      }
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft]);

  const handleSelectLetter = (letter: string) => {
    setSelectedLetter(letter);
  };

  const handleStartGame = () => {
    if (!selectedLetter) {
      alert("Sélectionnez une lettre");
      return;
    }
    setGamePhase("playing");
    setTimeLeft(TIMER_DURATION);
    setIsTimerRunning(true);
  };

  const handleRandomLetter = () => {
    const randomLetter = LETTERS[Math.floor(Math.random() * LETTERS.length)];
    setSelectedLetter(randomLetter);
  };

  const handleStopTimer = () => {
    setIsTimerRunning(false);
    if (game?.id) {
      submitAnswersMutation.mutate({
        gameId: game.id,
        answers: answers,
      } as any);
    }
  };

  const handleAnswerChange = (categoryId: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [categoryId]: value,
    }));
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const timerColor = timeLeft <= 10 ? "text-red-500" : timeLeft <= 30 ? "text-yellow-400" : "text-neon-cyan";

  if (!game) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <p className="text-foreground/60">Chargement de la partie...</p>
        </div>
      </div>
    );
  }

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
              ← Quitter
            </Button>
            <h1 className="text-2xl font-bold neon-pink" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              GAMEPLAY - {code}
            </h1>
            {gamePhase === "playing" && (
              <div className={`text-3xl font-bold font-mono ${timerColor}`}>
                {formatTime(timeLeft)}
              </div>
            )}
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-4xl">
            {gamePhase === "letter" && (
              <div className="space-y-8">
                {/* Letter selection */}
                <Card className="border-2 border-neon-pink/50 bg-card/50 backdrop-blur p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Zap className="w-6 h-6 neon-pink" />
                    <h2 className="text-2xl font-bold neon-pink" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                      Sélectionnez une lettre
                    </h2>
                  </div>

                  <div className="grid grid-cols-7 gap-2 mb-8">
                    {LETTERS.map((letter) => (
                      <button
                        key={letter}
                        onClick={() => handleSelectLetter(letter)}
                        className={`p-4 rounded font-bold text-xl transition-all duration-300 ${
                          selectedLetter === letter
                            ? "bg-neon-pink text-background border-2 border-neon-pink"
                            : "border-2 border-foreground/20 bg-background/50 text-foreground hover:border-neon-cyan"
                        }`}
                      >
                        {letter}
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <Button
                      onClick={handleRandomLetter}
                      variant="outline"
                      className="flex-1 border-neon-cyan text-neon-cyan hover:bg-neon-cyan/10"
                    >
                      <RotateCw className="w-4 h-4 mr-2" />
                      Aléatoire
                    </Button>
                    <Button
                      onClick={handleStartGame}
                      disabled={!selectedLetter}
                      className="flex-1 bg-neon-pink hover:bg-neon-pink/80 text-background font-bold py-6"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Commencer
                    </Button>
                  </div>
                </Card>

                {/* Selected letter display */}
                {selectedLetter && (
                  <Card className="border-2 border-neon-cyan/50 bg-card/50 backdrop-blur p-8 text-center">
                    <p className="text-foreground/60 mb-2">Lettre sélectionnée</p>
                    <div className="text-8xl font-bold neon-pink" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                      {selectedLetter}
                    </div>
                  </Card>
                )}
              </div>
            )}

            {gamePhase === "playing" && (
              <div className="space-y-6">
                {/* Timer display */}
                <Card className="border-2 border-neon-cyan/50 bg-card/50 backdrop-blur p-8 text-center">
                  <p className="text-foreground/60 mb-4">Temps restant</p>
                  <div className={`text-6xl font-bold font-mono ${timerColor}`}>
                    {formatTime(timeLeft)}
                  </div>
                </Card>

                {/* Letter display */}
                <Card className="border-2 border-neon-pink/50 bg-card/50 backdrop-blur p-8 text-center">
                  <p className="text-foreground/60 mb-2">Lettre</p>
                  <div className="text-7xl font-bold neon-pink" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                    {selectedLetter}
                  </div>
                </Card>

                {/* Answers input */}
                <Card className="border-2 border-neon-cyan/50 bg-card/50 backdrop-blur p-8">
                  <h3 className="text-xl font-bold neon-cyan mb-6">Vos réponses</h3>
                  <div className="space-y-4">
                    {categories.map((category: any) => (
                      <div key={category.id}>
                        <label className="block text-sm font-bold neon-pink mb-2">
                          {category.name}
                        </label>
                        <Input
                          type="text"
                          placeholder={`Commençant par ${selectedLetter}`}
                          value={answers[category.id] || ""}
                          onChange={(e) => handleAnswerChange(category.id.toString(), e.target.value)}
                          className="border-neon-cyan/50 bg-background/50 text-foreground placeholder-foreground/40"
                          disabled={!isTimerRunning}
                        />
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Stop button */}
                <Button
                  onClick={handleStopTimer}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-6 text-lg"
                >
                  Arrêter et soumettre
                </Button>
              </div>
            )}

            {gamePhase === "voting" && (
              <Card className="border-2 border-neon-pink/50 bg-card/50 backdrop-blur p-8 text-center">
                <p className="text-foreground/80 mb-4">Vos réponses ont été soumises !</p>
                <p className="text-foreground/60">Passage à la phase de vote...</p>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
