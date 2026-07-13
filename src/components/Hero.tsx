import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Zap, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";

const Hero = () => {
  const [spotsLeft, setSpotsLeft] = useState(47);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    // Simula urgência - spots diminuem
    const interval = setInterval(() => {
      setSpotsLeft((prev) => (prev > 30 ? prev - 1 : prev));
    }, 45000);
    return () => clearInterval(interval);
  }, []);

  const scrollToPlans = () => {
    document.getElementById("planos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep via-background to-background" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-electric/5 rounded-full blur-3xl" />
      
      {/* Floating Elements */}
      <div className="absolute top-32 left-20 animate-float opacity-20">
        <Users className="w-16 h-16 text-primary" />
      </div>
      <div className="absolute bottom-32 right-20 animate-float opacity-20" style={{ animationDelay: "2s" }}>
        <TrendingUp className="w-20 h-20 text-primary" />
      </div>

      <div className="container relative z-10 px-4">
        <div className={`max-w-5xl mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Urgency Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-gold mb-8 animate-pulse-gold">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              🔥 Apenas <span className="font-bold">{spotsLeft} vagas</span> restantes para 2026
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
            <span className="text-foreground">Chega de </span>
            <span className="text-gradient-gold animate-glow">Networking</span>
            <br />
            <span className="text-foreground">É hora do </span>
            <span className="text-gradient-gold animate-glow">NetWeaving</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-4 font-light">
            <span className="text-foreground font-semibold">+ que Vencedores</span>: o ecossistema exclusivo onde empresários criam
            <span className="text-foreground font-medium"> negócios juntos</span>,
            não apenas trocam cartões.
          </p>

          <p className="text-lg text-platinum mb-10 max-w-2xl mx-auto">
            5 pilares integrados • 5 especialistas • 1 rede qualificada que 
            <span className="text-primary font-semibold"> gera resultados reais</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              variant="premium" 
              size="xxl" 
              onClick={scrollToPlans}
              className="group"
            >
              Quero fazer parte
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="gold-outline" 
              size="xl"
              onClick={() => document.getElementById("pilares")?.scrollIntoView({ behavior: "smooth" })}
            >
              Conhecer os 5 Pilares
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-8 text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm">Garantia de 12 meses</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
              <span className="text-sm">ROI em 1 parceria</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-electric animate-pulse" />
              <span className="text-sm">Economia de 80%</span>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-20">
          {[
            { value: "R$ 21.800", label: "Valor Real/ano", highlight: true },
            { value: "5", label: "Especialistas" },
            { value: "80%", label: "Economia" },
            { value: "12", label: "Meses Garantia" },
          ].map((stat, index) => (
            <div 
              key={index}
              className={`text-center p-6 rounded-2xl ${stat.highlight ? 'glass-gold' : 'glass'} transition-all duration-300 hover:scale-105`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`text-3xl md:text-4xl font-bold font-display ${stat.highlight ? 'text-gradient-gold' : 'text-foreground'}`}>
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 rounded-full bg-primary animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
