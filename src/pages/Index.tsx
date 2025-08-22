import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-background flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full p-8 text-center shadow-card bg-gradient-card border-0">
        <div className="mb-8">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
            <span className="text-3xl">🔥</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            Descubra seu perfil de queima de gordura
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8">
            Mounjaro Natural - Faça o quiz personalizado e descubra o método perfeito para acelerar sua queima de gordura de forma natural!
          </p>
        </div>

        <Button 
          onClick={() => navigate("/quiz")}
          className="bg-gradient-primary hover:shadow-glow text-white font-bold py-4 px-8 text-lg rounded-full transition-all duration-300 transform hover:scale-105"
        >
          🎯 Iniciar Quiz Gratuito
        </Button>
        
        <p className="text-sm text-muted-foreground mt-4">
          Apenas 2 minutos • Resultado personalizado
        </p>
      </Card>
    </div>
  );
};

export default Index;
