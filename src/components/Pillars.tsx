import { Briefcase, Users, GraduationCap, Globe, Rocket } from "lucide-react";
import { useState } from "react";

const Pillars = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const pillars = [
    {
      icon: Briefcase,
      title: "Business Intelligence",
      subtitle: "Estratégia & Gestão",
      description: "Acesso a especialistas em estratégia empresarial, finanças e gestão para tomar decisões com dados e inteligência de mercado.",
      benefits: ["Consultoria estratégica", "Análise de mercado", "Planejamento financeiro"],
      color: "from-primary to-gold-light",
    },
    {
      icon: Users,
      title: "Conexões Estratégicas",
      subtitle: "Rede Qualificada",
      description: "Uma curadoria de empresários que querem fazer negócio de verdade. Nada de cartões perdidos - aqui as conexões viram contratos.",
      benefits: ["Matchmaking inteligente", "Eventos exclusivos", "Parcerias estratégicas"],
      color: "from-electric to-accent",
    },
    {
      icon: GraduationCap,
      title: "Capacitação Contínua",
      subtitle: "Treinamentos Exclusivos",
      description: "Acesso a cursos, workshops e masterclasses com os maiores especialistas do mercado para você e sua equipe.",
      benefits: ["Cursos premium", "Workshops práticos", "Certificações"],
      color: "from-purple-500 to-purple-300",
    },
    {
      icon: Globe,
      title: "Visibilidade Digital",
      subtitle: "Portfólio & Anúncios",
      description: "Sua empresa ganha destaque na plataforma com portfólio profissional e espaço para anunciar seus produtos e serviços.",
      benefits: ["Portfólio digital", "Anúncios direcionados", "Leads qualificados"],
      color: "from-emerald-500 to-emerald-300",
    },
    {
      icon: Rocket,
      title: "Aceleração de Negócios",
      subtitle: "Mentoria & Growth",
      description: "Mentorias com empresários que já passaram pelos desafios que você enfrenta. Aprenda com quem já fez e acelere seus resultados.",
      benefits: ["Mentoria personalizada", "Grupos de mastermind", "Networking ativo"],
      color: "from-orange-500 to-orange-300",
    },
  ];

  return (
    <section id="pilares" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl" />

      <div className="container relative z-10 px-4">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 block">
            O Ecossistema Completo
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4">
            <span className="text-gradient-gold">5 Pilares</span> que transformam
            <br />
            seu negócio em 2026
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tudo integrado em um único ecossistema para maximizar seus resultados
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid lg:grid-cols-5 gap-4 mb-12">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            const isActive = activeIndex === index;
            return (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`p-6 rounded-2xl text-left transition-all duration-500 ${
                  isActive 
                    ? 'glass-gold scale-105 shadow-lg' 
                    : 'glass hover:bg-secondary/50'
                }`}
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${pillar.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-7 h-7 text-background" />
                </div>
                <h3 className={`font-display text-lg font-bold mb-1 ${isActive ? 'text-primary' : 'text-foreground'}`}>
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted-foreground">{pillar.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Detail */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-gold rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${pillars[activeIndex].color} flex items-center justify-center mb-6`}>
                  {(() => {
                    const Icon = pillars[activeIndex].icon;
                    return <Icon className="w-10 h-10 text-background" />;
                  })()}
                </div>
                <h3 className="font-display text-3xl font-bold text-foreground mb-2">
                  {pillars[activeIndex].title}
                </h3>
                <p className="text-primary font-medium mb-4">{pillars[activeIndex].subtitle}</p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {pillars[activeIndex].description}
                </p>
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-primary tracking-widest uppercase">
                  O que você ganha
                </h4>
                {pillars[activeIndex].benefits.map((benefit, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 p-4 rounded-xl bg-background/50"
                  >
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${pillars[activeIndex].color}`} />
                    <span className="text-foreground font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Value Summary */}
        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground mb-2">
            Se você contratasse cada pilar separadamente, pagaria mais de
          </p>
          <p className="font-display text-5xl font-bold text-gradient-gold mb-4">
            R$ 21.800/ano
          </p>
          <p className="text-foreground text-xl">
            No + que Vencedores, você tem <span className="text-primary font-bold">tudo integrado</span> por uma fração desse valor.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pillars;
