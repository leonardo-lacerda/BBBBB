import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useNavigate } from "react-router-dom";

const questions = [
  {
    question: "Qual é o seu objetivo principal?",
    options: [
      "Perder gordura abdominal de forma eficaz",
      "Entrar em forma para um evento especial", 
      "Reduzir medidas de maneira prática",
      "Melhorar o corpo e saúde de forma consistente"
    ]
  },
  {
    question: "Quantos quilos você deseja perder?",
    options: [
      "3-5 kg",
      "5-10 kg",
      "10-15 kg", 
      "Mais de 15 kg"
    ]
  },
  {
    question: "Você já tentou outras dietas ou métodos de emagrecimento antes?",
    options: [
      "Sim, mas sem sucesso até agora",
      "Sim, algumas tentativas funcionaram parcialmente",
      "Algumas vezes, mas agora estou mais focado(a)",
      "Nunca tentei, mas quero resultados rápidos"
    ]
  },
  {
    question: "Com que frequência você consome doces ou alimentos altamente calóricos?",
    options: [
      "Todos os dias",
      "3-5 vezes por semana",
      "1-2 vezes por semana",
      "Raramente"
    ]
  },
  {
    question: "Você pratica exercícios atualmente?",
    options: [
      "Não pratico",
      "Exercícios ocasionais",
      "2-3 vezes por semana", 
      "Quase todos os dias"
    ]
  },
  {
    question: "Qual é sua maior dificuldade para emagrecer?",
    options: [
      "Falta de tempo para dieta ou treino",
      "Metabolismo lento",
      "Dificuldade em manter força de vontade",
      "Desânimo ou preguiça"
    ]
  },
  {
    question: "Você prefere resultados rápidos ou sustentáveis?",
    options: [
      "Rápidos, quero ver mudanças rapidamente",
      "Rápidos, mas de forma saudável",
      "Sustentáveis, mesmo que demore",
      "Pouco importa, quero algo simples e eficiente"
    ]
  },
  {
    question: "Qual é seu nível de comprometimento?",
    options: [
      "Alto, farei tudo que for indicado",
      "Médio, se for prático e fácil de seguir",
      "Baixo, quero resultados sem esforço",
      "Só quero dicas gerais"
    ]
  },
  {
    question: "Você já ouviu falar do Mounjaro?",
    options: [
      "Sim, e quero um efeito natural equivalente",
      "Sim, mas não posso usar medicamentos",
      "Não, quero saber mais",
      "Estou apenas buscando um método eficaz para queimar gordura"
    ]
  },
  {
    question: "Qual tipo de suporte você prefere receber?",
    options: [
      "Guia completo de receitas + plano alimentar",
      "Treinos + receitas",
      "Apenas receitas práticas",
      "Todas as opções, para transformar meu corpo de forma completa"
    ]
  }
];

export const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const navigate = useNavigate();

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers, answerIndex];
    setAnswers(newAnswers);

    if (currentQuestion === questions.length - 1) {
      // Quiz finished - go to loading
      navigate("/loading");
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-background p-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            Descubra seu perfil de queima de gordura
          </h1>
          <p className="text-xl text-muted-foreground">Mounjaro Natural</p>
        </div>

        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Progresso</span>
            <span className="text-sm text-muted-foreground">
              {currentQuestion + 1} de {questions.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="p-8 shadow-card bg-gradient-card border-0">
          <div className="mb-6">
            <span className="inline-block bg-gradient-primary text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
              {currentQuestion + 1}️⃣
            </span>
            <h2 className="text-2xl font-bold text-foreground mb-6">
              {questions[currentQuestion].question}
            </h2>
          </div>

          <div className="grid gap-4">
            {questions[currentQuestion].options.map((option, index) => (
              <Button
                key={index}
                variant="outline"
                onClick={() => handleAnswer(index)}
                className="p-6 text-left justify-start h-auto text-wrap hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 hover:shadow-glow"
              >
                <span className="text-base leading-relaxed">{option}</span>
              </Button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};