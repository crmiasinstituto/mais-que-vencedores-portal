import { Button } from "@/components/ui/button";
import { ArrowRight, Rocket, Shield, Users } from "lucide-react";

const FinalCTA = () => {
  const scrollToPlans = () => {
    document.getElementById("planos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-navy-deep to-navy-deep" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(217_91%_60%_/_0.1),_transparent_70%)]" />

      <div className="container relative z-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Headline */}
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6">
            2026 será o ano que você 
            <br />
            <span className="text-gradient-gold">para de trocar cartões</span>
            <br />
            e começa a <span className="text-gradient-gold">criar negócios</span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
            A diferença entre quem apenas sonha e quem realiza está na rede que você constrói. 
            No + que Vencedores, você constrói junto com quem também quer crescer.
          </p>

          {/* Benefits Row */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-2 text-foreground">
              <Shield className="w-5 h-5 text-primary" />
              <span>Garantia de 12 meses</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <Users className="w-5 h-5 text-primary" />
              <span>5 especialistas inclusos</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <Rocket className="w-5 h-5 text-primary" />
              <span>ROI em 1 parceria</span>
            </div>
          </div>

          {/* CTA */}
          <Button
            variant="premium"
            size="xxl"
            onClick={scrollToPlans}
            className="group text-xl"
          >
            Quero fazer parte do + que Vencedores
            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </Button>

          <p className="text-muted-foreground mt-6">
            Vagas limitadas • Preço de lançamento por tempo limitado
          </p>

          {/* Trust Badge */}
          <div className="mt-16 pt-16 border-t border-border/20">
            <p className="text-sm text-muted-foreground mb-4">
              Pagamento 100% seguro
            </p>
            <div className="flex justify-center gap-6 opacity-50">
              <span className="text-sm font-medium">🔒 SSL Seguro</span>
              <span className="text-sm font-medium">💳 Cartão</span>
              <span className="text-sm font-medium">📱 PIX</span>
              <span className="text-sm font-medium">📄 Boleto</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
