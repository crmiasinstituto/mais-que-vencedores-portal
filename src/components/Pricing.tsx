import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Sprout, Gift, Trophy, Plane, Globe } from "lucide-react";
import { REWARD_TIERS, ANNUAL_RANKING_PRIZES, SEMENTE_PLAN, POINTS_PER_REFERRAL } from "@/lib/netweaving";

const Pricing = () => {
  const sementeFeatures = [
    "Acesso ao ecossistema + que Vencedores",
    "Portfólio na plataforma",
    "Eventos online e presenciais",
    "Treinamentos e conteúdos",
    "Ranking e sistema de pontos",
    "Grupo exclusivo de membros",
  ];

  const prizeIcon: Record<number, JSX.Element> = {
    1: <Plane className="w-5 h-5 text-primary" />,
    2: <Globe className="w-5 h-5 text-primary" />,
    3: <Trophy className="w-5 h-5 text-primary" />,
  };

  return (
    <section id="planos" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-navy-deep to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container relative z-10 px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 block">
            O Plano
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4">
            Comece pelo <span className="text-gradient-gold">Semente</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Todo mundo entra no mesmo plano. Você cresce pela sua rede, não pelo tamanho do cheque.
          </p>
        </div>

        {/* Semente Plan Card */}
        <div className="max-w-lg mx-auto mb-16">
          <div className="relative rounded-3xl p-8 border-gradient-gold bg-gradient-to-b from-primary/10 to-transparent">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <div className="bg-gradient-gold text-primary-foreground px-4 py-1 rounded-full text-sm font-bold">
                PLANO ÚNICO
              </div>
            </div>

            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-gradient-gold">
                <Sprout className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="font-display text-3xl font-bold text-primary">{SEMENTE_PLAN.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">Porta de entrada para o ecossistema</p>
            </div>

            {/* Price */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full glass-gold mb-3">
                <span className="text-primary font-bold text-sm">GRÁTIS no 1º ano</span>
              </div>
              <p className="text-muted-foreground text-sm mb-1">Depois de 12 meses:</p>
              <div className="flex items-end justify-center gap-1">
                <span className="text-sm text-muted-foreground">R$</span>
                <span className="font-display text-5xl font-bold text-gradient-gold">997</span>
                <span className="text-muted-foreground mb-2">/ano</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                à vista, ou 12x de R$ 99,70
              </p>
            </div>

            {/* Features */}
            <div className="space-y-3 mb-8">
              {sementeFeatures.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <Button variant="premium" size="xl" className="w-full group" asChild>
              <a href="/auth/cadastro">
                Plantar minha semente
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <p className="text-center text-xs text-muted-foreground mt-3">
              Sem cartão no cadastro. Grátis pelos primeiros 12 meses.
            </p>
          </div>
        </div>

        {/* Points + Rewards */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="text-center mb-8">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
              Cada indicação vale <span className="text-gradient-gold">{POINTS_PER_REFERRAL} pontos</span>
            </h3>
            <p className="text-muted-foreground">
              Acumule pontos indicando novos empresários e desbloqueie recompensas reais.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {REWARD_TIERS.map((tier) => (
              <div key={tier.points} className="glass-gold rounded-2xl p-6 text-center">
                <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center bg-primary/20">
                  <Gift className="w-6 h-6 text-primary" />
                </div>
                <p className="font-display text-3xl font-bold text-gradient-gold mb-2">{tier.points} pts</p>
                <p className="text-sm text-foreground">{tier.title}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-4">
            RPX10X = evento Reprograme-se 10x.
          </p>
        </div>

        {/* Annual Ranking Prizes */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
              Ranking <span className="text-gradient-gold">Anual</span>
            </h3>
            <p className="text-muted-foreground">
              No fim do ciclo, o topo do ranking leva prêmios exclusivos do Instituto Isaac Santos (IAS).
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {ANNUAL_RANKING_PRIZES.sort((a, b) => a.position - b.position).map((prize) => (
              <div key={prize.position} className="glass rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2">
                  {prizeIcon[prize.position]}
                  <span className="font-display text-xl font-bold text-foreground">{prize.label}</span>
                </div>
                <ul className="space-y-2">
                  {prize.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
