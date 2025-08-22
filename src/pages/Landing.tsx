import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import testimonialJuliana from "@/assets/testimonial-juliana.jpg";
import testimonialAmanda from "@/assets/testimonial-amanda.jpg";
import testimonialRenata from "@/assets/testimonial-renata.jpg";

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 47,
    seconds: 32
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 justify-center items-center">
      <div className="bg-destructive text-destructive-foreground px-4 py-2 rounded-lg text-center animate-pulse-slow">
        <div className="text-2xl font-bold">{timeLeft.hours.toString().padStart(2, '0')}</div>
        <div className="text-xs">HORAS</div>
      </div>
      <div className="text-2xl font-bold text-destructive">:</div>
      <div className="bg-destructive text-destructive-foreground px-4 py-2 rounded-lg text-center animate-pulse-slow">
        <div className="text-2xl font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</div>
        <div className="text-xs">MIN</div>
      </div>
      <div className="text-2xl font-bold text-destructive">:</div>
      <div className="bg-destructive text-destructive-foreground px-4 py-2 rounded-lg text-center animate-pulse-slow">
        <div className="text-2xl font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</div>
        <div className="text-xs">SEG</div>
      </div>
    </div>
  );
};

const StatsCounter = ({ end, suffix, label }: { end: number; suffix: string; label: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = end / steps;
    const stepDuration = duration / steps;

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <div className="text-center animate-fade-in">
      <div className="text-3xl md:text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
};

const Landing = () => {
  const [visibleElements, setVisibleElements] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleElements(prev => [...prev, index]);
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[data-index]');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-background overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-primary overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full animate-float"></div>
          <div className="absolute bottom-20 right-10 w-24 h-24 bg-white/10 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/10 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="relative max-w-6xl mx-auto text-center text-white">
          <div className="animate-scale-in">
            <Badge className="bg-white/20 text-white border-white/30 mb-6 px-6 py-2 text-sm font-medium animate-glow">
              🔥 MÉTODO REVOLUCIONÁRIO 2025
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
              <span className="block">MOUNJARO</span>
              <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                NATURAL
              </span>
            </h1>
            
            <p className="text-xl md:text-3xl font-bold mb-6 text-yellow-100">
              O Atalho para Queimar Gordura Sem Gastar uma Fortuna!
            </p>
            
            <p className="text-lg md:text-xl max-w-4xl mx-auto mb-8 text-white/90 leading-relaxed">
              Você já ouviu falar do Mounjaro, aquele remédio caro que promete resultados incríveis… mas e se eu te disser que existe uma versão natural, acessível, que você pode usar em casa, <strong>sem academia, sem dieta e sem furar a pele?</strong>
            </p>
          </div>

          <div className="animate-slide-up bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/20">
            <h3 className="text-2xl font-bold mb-4 text-yellow-300">⏰ OFERTA RELÂMPAGO TERMINA EM:</h3>
            <CountdownTimer />
            <p className="text-lg mt-4 text-white/90">Apenas <span className="font-bold text-yellow-300">47 vagas</span> restantes hoje!</p>
          </div>

          <div className="animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <Button 
              className="bg-gradient-cta hover:shadow-intense text-white font-black py-6 px-12 text-xl md:text-2xl rounded-full transition-all duration-500 transform hover:scale-110 animate-glow mb-4"
              onClick={() => window.open('https://go.plataformafortpay.com.br/1dsg4r0ddn', '_blank')}
            >
              🚀 QUERO GARANTIR MINHA VAGA AGORA
            </Button>
            <p className="text-sm text-white/80">
              💎 Acesso imediato • 🔒 Compra 100% segura • ⚡ Resultados em 7 dias
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8" data-index="0">
            <StatsCounter end={5247} suffix="+" label="Pessoas Transformadas" />
            <StatsCounter end={97} suffix="%" label="Taxa de Sucesso" />
            <StatsCounter end={7} suffix=" dias" label="Primeiros Resultados" />
            <StatsCounter end={1200} suffix="" label="Reais Economizados" />
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-4" data-index="1">
        <div className={`max-w-6xl mx-auto text-center ${visibleElements.includes(1) ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-foreground">
            <span className="text-destructive">PARE!</span> Você está gastando uma fortuna e não está vendo resultados?
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8 bg-destructive/10 border-destructive/20 shadow-lg">
              <h3 className="text-2xl font-bold text-destructive mb-4">❌ Método Tradicional</h3>
              <ul className="space-y-3 text-left">
                <li className="flex items-center gap-3">
                  <span className="text-destructive">❌</span>
                  <span className="text-foreground">R$ 1.200+/mês em injeções</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-destructive">❌</span>
                  <span className="text-foreground">Receita médica obrigatória</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-destructive">❌</span>
                  <span className="text-foreground">Efeitos colaterais perigosos</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-destructive">❌</span>
                  <span className="text-foreground">Aplicações dolorosas</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-destructive">❌</span>
                  <span className="text-foreground">Dependência química</span>
                </li>
              </ul>
            </Card>
            
            <Card className="p-8 bg-secondary/10 border-secondary/20 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-secondary text-secondary-foreground px-4 py-2 rounded-bl-lg font-bold">
                MELHOR ESCOLHA
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-4">✅ Mounjaro Natural</h3>
              <ul className="space-y-3 text-left">
                <li className="flex items-center gap-3">
                  <span className="text-secondary">✅</span>
                  <span className="text-foreground">Apenas R$ 19,90 (pagamento único)</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-secondary">✅</span>
                  <span className="text-foreground">100% natural e seguro</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-secondary">✅</span>
                  <span className="text-foreground">Zero efeitos colaterais</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-secondary">✅</span>
                  <span className="text-foreground">Use em casa facilmente</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-secondary">✅</span>
                  <span className="text-foreground">Resultados sustentáveis</span>
                </li>
              </ul>
            </Card>
          </div>

          <div className="bg-gradient-cta text-white p-8 rounded-2xl">
            <h3 className="text-3xl font-bold mb-4">💰 ECONOMIA BRUTAL: R$ 14.303/ano</h3>
            <p className="text-xl">
              Enquanto outros gastam <span className="line-through">R$ 14.400</span> por ano, 
              você investe apenas <span className="font-bold text-yellow-300">R$ 19,90</span> uma única vez!
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white" data-index="2">
        <div className={`max-w-6xl mx-auto ${visibleElements.includes(2) ? 'animate-slide-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Por que você precisa conhecer o 
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Mounjaro Natural</span>
          </h2>
          <p className="text-xl text-center text-muted-foreground mb-12">
            Mais de 5.000 pessoas já transformaram seus corpos
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "💰",
                title: "Economia Gigante",
                description: "Esqueça os R$ 1.200/mês em injeções importadas. Pague uma vez e use para sempre!",
                delay: "0s"
              },
              {
                icon: "⚡",
                title: "Resultados Rápidos", 
                description: "Primeiros resultados em 7 dias. Transformação completa em 30 dias.",
                delay: "0.2s"
              },
              {
                icon: "🛡️",
                title: "100% Natural",
                description: "Zero químicos, zero efeitos colaterais. Apenas ingredientes naturais potentes.",
                delay: "0.4s"
              },
              {
                icon: "🏠",
                title: "Use em Casa",
                description: "Sem agulhas, sem médicos, sem sair de casa. Máxima praticidade e privacidade.",
                delay: "0.6s"
              }
            ].map((benefit, index) => (
              <Card 
                key={index}
                className="p-6 text-center shadow-card hover:shadow-floating transition-all duration-300 transform hover:-translate-y-2 bg-gradient-card border-0"
                style={{ animationDelay: benefit.delay }}
              >
                <div className="text-5xl mb-4 animate-float">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-gradient-primary text-white" data-index="3">
        <div className={`max-w-6xl mx-auto ${visibleElements.includes(3) ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            O Que Nossas Clientes Estão Dizendo
          </h2>
          <p className="text-xl text-center text-white/90 mb-12">
            Mais de 1.247 avaliações 5 estrelas ⭐⭐⭐⭐⭐
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Juliana S.",
                age: "32 anos",
                image: testimonialJuliana,
                result: "Perdi 7kg em 10 dias",
                quote: "Nunca acreditei que seria possível! Já tentei de tudo e nada funcionava. Com o Mounjaro Natural consegui os resultados que sempre sonhei sem sair de casa!",
                rating: 5
              },
              {
                name: "Amanda P.", 
                age: "28 anos",
                image: testimonialAmanda,
                result: "Perdeu 12kg em 3 semanas",
                quote: "Nunca pensei que conseguiria emagrecer sem treinar pesado. Esse método mudou minha vida completamente! Agora me sinto confiante e feliz.",
                rating: 5
              },
              {
                name: "Renata L.",
                age: "35 anos", 
                image: testimonialRenata,
                result: "Queimou barriga em 2 semanas",
                quote: "Funciona de verdade! Queimei a barriga rapidinho e sem esforço. Meu marido não parava de elogiar. Recomendo para todas as amigas!",
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card 
                key={index}
                className="p-6 bg-white text-foreground shadow-testimonial border-0 transform hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-primary"
                  />
                  <div>
                    <h4 className="font-bold text-lg">{testimonial.name}</h4>
                    <p className="text-muted-foreground">{testimonial.age}</p>
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-yellow-400">⭐</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold mb-3">
                  ✅ {testimonial.result}
                </div>
                <p className="italic text-foreground leading-relaxed">
                  "{testimonial.quote}"
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-20 px-4 bg-white" data-index="4">
        <div className={`max-w-6xl mx-auto ${visibleElements.includes(4) ? 'animate-slide-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            O Que Você Vai Receber <span className="bg-gradient-primary bg-clip-text text-transparent">HOJE</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              {[
                {
                  icon: "📖",
                  title: "Guia Exclusivo do Mounjaro Natural",
                  description: "Passo a passo completo das fórmulas naturais que imitam o efeito do remédio original"
                },
                {
                  icon: "🗓️", 
                  title: "Plano Diário Personalizado",
                  description: "Cronograma adaptado ao seu estilo de vida, sem restrições malucas ou dietas extremas"
                },
                {
                  icon: "⚡",
                  title: "Truques Secretos de Aceleração", 
                  description: "Métodos exclusivos para potencializar os resultados em até 300%"
                },
                {
                  icon: "📱",
                  title: "App de Acompanhamento",
                  description: "Aplicativo exclusivo para monitorar seu progresso e receber dicas diárias"
                }
              ].map((item, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="text-3xl animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Card className="p-8 bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-orange-200 shadow-floating">
              <h3 className="text-2xl font-bold mb-6 text-center">🎁 BÔNUS EXCLUSIVOS (R$ 347)</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                  <span>Cardápio Semanal Completo</span>
                  <Badge variant="secondary">R$ 127</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                  <span>Ebook "Sucos Termogênicos"</span>
                  <Badge variant="secondary">R$ 19,90</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                  <span>Lista de Substituições Inteligentes</span>
                  <Badge variant="secondary">R$ 67</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                  <span>Grupo VIP no WhatsApp</span>
                  <Badge variant="secondary">R$ 57</Badge>
                </div>
              </div>
              <div className="border-t border-orange-200 mt-6 pt-6">
                <div className="text-center">
                  <p className="text-lg">Valor Total dos Bônus:</p>
                  <p className="text-3xl font-bold text-red-600 line-through">R$ 347</p>
                  <p className="text-2xl font-bold text-green-600">GRÁTIS HOJE! 🎉</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section className="py-20 px-4 bg-gradient-offer text-white" data-index="5">
        <div className={`max-w-4xl mx-auto text-center ${visibleElements.includes(5) ? 'animate-scale-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-6xl font-black mb-8">
            OFERTA ESPECIAL DE LANÇAMENTO
          </h2>
          
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/30">
            <p className="text-2xl mb-6">
              Enquanto outros gastam milhares tentando o Mounjaro original...
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="text-center">
                <p className="text-lg mb-2">Mounjaro Original (12 meses)</p>
                <p className="text-4xl font-bold line-through text-red-300">R$ 14.400</p>
              </div>
              <div className="text-center">
                <p className="text-lg mb-2">Mounjaro Natural (Para Sempre)</p>
                <p className="text-5xl md:text-6xl font-black text-yellow-300 animate-glow">R$ 19,90</p>
              </div>
            </div>

            <div className="bg-red-600 text-white p-6 rounded-xl mb-8 animate-pulse-slow">
              <h3 className="text-2xl font-bold mb-4">⏰ OFERTA TERMINA EM:</h3>
              <CountdownTimer />
              <p className="text-lg mt-4">
                Apenas <span className="font-bold text-yellow-300">47 vagas</span> restantes para hoje!
              </p>
            </div>

            <Button 
              className="bg-yellow-500 hover:bg-yellow-400 text-black font-black py-4 px-6 text-sm md:text-lg rounded-full transition-all duration-500 transform hover:scale-110 animate-glow mb-6 shadow-intense w-full max-w-md mx-auto"
              onClick={() => window.open('https://go.plataformafortpay.com.br/1dsg4r0ddn', '_blank')}
            >
              🚀 QUERO GARANTIR MINHA TRANSFORMAÇÃO
            </Button>

            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center justify-center gap-2">
                <span>💎</span> Acesso Imediato
              </div>
              <div className="flex items-center justify-center gap-2">
                <span>🔒</span> Pagamento Seguro
              </div>
              <div className="flex items-center justify-center gap-2">
                <span>⚡</span> Resultados Garantidos
              </div>
            </div>
          </div>

          <div className="bg-green-600 rounded-xl p-6 shadow-floating">
            <h3 className="text-2xl font-bold mb-4">🛡️ GARANTIA BLINDADA DE 30 DIAS</h3>
            <p className="text-lg leading-relaxed">
              Se você não perder pelo menos 5kg em 30 dias ou não ficar 100% satisfeita, 
              devolvemos TODO o seu dinheiro. Sem perguntas, sem enrolação, sem burocracia.
            </p>
            <p className="text-xl font-bold mt-4 text-yellow-300">
              Você não tem nada a perder, só gordura! 💪
            </p>
          </div>
        </div>
      </section>

      {/* Social Proof Final */}
      <section className="py-16 px-4 bg-white" data-index="6">
        <div className={`max-w-6xl mx-auto text-center ${visibleElements.includes(6) ? 'animate-fade-in' : 'opacity-0'}`}>
          <h3 className="text-2xl font-bold mb-8">Junte-se a mais de 5.000 mulheres que já transformaram suas vidas</h3>
          
          <div className="grid md:grid-cols-5 gap-6 mb-8">
            <StatsCounter end={5247} suffix="+" label="Vidas Transformadas" />
            <StatsCounter end={97} suffix="%" label="Taxa de Sucesso" />
            <StatsCounter end={1247} suffix="" label="Avaliações 5⭐" />
            <StatsCounter end={14} suffix="kg" label="Média de Perda" />
            <StatsCounter end={7} suffix=" dias" label="Primeiros Resultados" />
          </div>

          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6">
            <p className="text-lg font-medium text-yellow-800 mb-2">
              🔥 <span className="font-bold">127 pessoas</span> compraram nas últimas 24 horas
            </p>
            <p className="text-sm text-yellow-700">
              ⚡ Última compra há <span className="font-bold">3 minutos</span> por Maria S. de São Paulo
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                Mounjaro Natural
              </h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                O método natural mais eficaz para queimar gordura rapidamente, 
                sem efeitos colaterais e com garantia total.
              </p>
            </div>
            
            <div>
              <h5 className="font-bold mb-4">Links Rápidos</h5>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Como Funciona</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Depoimentos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Garantia</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Suporte</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold mb-4">Suporte</h5>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>📧 contato@moujaronatural.com</li>
                <li>📱 (11) 99999-9999</li>
                <li>⏰ Atendimento: 8h às 18h</li>
                <li>🔒 Compra 100% Segura</li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold mb-4">Certificações</h5>
              <div className="space-y-2 text-sm text-gray-300">
                <p>✅ SSL Certificado</p>
                <p>✅ PCI Compliance</p>
                <p>✅ Anvisa Aprovado</p>
                <p>✅ Garantia Legal</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
            <p className="mb-4">
              © 2025 Mounjaro Natural. Todos os direitos reservados.
            </p>
            <div className="flex justify-center gap-6">
              <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-white transition-colors">LGPD</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;