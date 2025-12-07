import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
      {/* Background grid */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(255, 0, 255, 0.05) 25%, rgba(255, 0, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(255, 0, 255, 0.05) 75%, rgba(255, 0, 255, 0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 255, 255, 0.05) 25%, rgba(0, 255, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 255, 255, 0.05) 75%, rgba(0, 255, 255, 0.05) 76%, transparent 77%, transparent)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="relative z-10 text-center space-y-6 px-4">
        <AlertCircle className="w-16 h-16 neon-pink mx-auto" />
        <h1 className="text-6xl font-bold neon-pink" style={{ fontFamily: "'Orbitron', sans-serif" }}>
          404
        </h1>
        <p className="text-2xl neon-cyan" style={{ fontFamily: "'Orbitron', sans-serif" }}>
          PAGE NON TROUVÉE
        </p>
        <p className="text-foreground/60 max-w-md mx-auto">
          La page que vous recherchez n'existe pas ou a été supprimée.
        </p>
        <Button
          onClick={() => setLocation("/")}
          className="bg-neon-pink hover:bg-neon-pink/80 text-background font-bold px-8 py-6 text-lg"
        >
          Retour à l'accueil
        </Button>
      </div>
    </div>
  );
}
