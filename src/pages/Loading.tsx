import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useState } from "react";

const Loading = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            navigate("/resultado");
          }, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-background flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 text-center shadow-card bg-gradient-card border-0">
        <div className="mb-8">
          <div className="w-20 h-20 mx-auto mb-6 relative">
            <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-20 animate-ping"></div>
            <div className="relative w-full h-full rounded-full bg-gradient-primary flex items-center justify-center">
              <span className="text-2xl">🔥</span>
            </div>
          </div>
          
          <h2 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            Analisando seu perfil...
          </h2>
          
          <p className="text-muted-foreground mb-6">
            Estamos calculando o melhor método de queima de gordura para você
          </p>
        </div>

        <div className="space-y-4">
          <Progress value={progress} className="h-3" />
          <p className="text-sm text-muted-foreground">
            {progress}% completo
          </p>
        </div>

        <div className="mt-8 space-y-2 text-sm text-muted-foreground">
          <p className="opacity-60">✓ Analisando respostas</p>
          <p className="opacity-60">✓ Identificando metabolismo</p>
          <p className="opacity-60">✓ Definindo estratégia personalizada</p>
          <p className="font-medium text-primary">⏳ Preparando resultado...</p>
        </div>
      </Card>
    </div>
  );
};

export default Loading;