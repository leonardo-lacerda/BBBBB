import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const Resultado = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-background p-4">
      <div className="max-w-4xl mx-auto py-8">
        <Card className="p-8 shadow-card bg-gradient-card border-0">
          <div className="text-center mb-8">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
              <span className="text-4xl">🎯</span>
            </div>
            
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              Seu Perfil de Queima de Gordura: Mounjaro Natural
            </h1>
          </div>

          <div className="bg-white/60 rounded-lg p-6 mb-8 border border-orange-200">
            <h2 className="text-xl font-bold text-primary mb-4">🎉 Parabéns!</h2>
            
            <div className="space-y-4 text-foreground leading-relaxed">
              <p>
                <strong>Você descobriu como seu corpo reage melhor à queima de gordura natural.</strong> Seu metabolismo responde muito bem a métodos estratégicos, com resultados rápidos e perceptíveis sem precisar de remédios ou dietas malucas.
              </p>
              
              <p>
                Se você já tentou outras dietas e falhou, saiba que <strong>não é culpa sua</strong>. A maior parte das pessoas com seu perfil precisa de um plano adaptado ao estilo de vida, com receitas práticas, truques de aceleração do metabolismo e um plano diário que funciona de verdade.
              </p>
              
              <p>
                <strong>Agora é o momento de agir:</strong> clique no botão abaixo e receba seu guia completo de Mounjaro Natural, com tudo que você precisa para começar a transformação hoje. Seu corpo não vai esperar, então por que você deveria?
              </p>
            </div>
          </div>

          <div className="text-center">
            <Button 
              onClick={() => navigate("/landing")}
              className="bg-gradient-primary hover:shadow-glow text-white font-bold py-4 px-8 text-lg rounded-full transition-all duration-300 transform hover:scale-105"
            >
              🔥 Quero meu guia completo agora!
            </Button>
            
            <p className="text-sm text-muted-foreground mt-4">
              Acesso imediato • Resultados garantidos
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Resultado;