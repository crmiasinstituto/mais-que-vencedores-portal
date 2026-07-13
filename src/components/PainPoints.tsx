import { X, Check } from "lucide-react";

const PainPoints = () => {
  const pains = [
    "Participa de eventos e sai com dezenas de cartões que nunca viram negócio",
    "Paga caro por consultorias avulsas sem integração estratégica",
    "Se sente sozinho nas decisões mais importantes da empresa",
    "Não tem uma rede qualificada para fazer parcerias estratégicas",
    "Gasta tempo e dinheiro em networking que não gera resultado",
  ];

  const solutions = [
    "Conexões estratégicas que viram contratos reais",
    "5 especialistas integrados por uma fração do preço",
    "Comunidade de empresários que se apoiam mutuamente",
    "Rede curada de profissionais prontos para fazer negócio",
    "Investimento que se paga com uma única parceria fechada",
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-navy-deep to-background" />
      
      <div className="container relative z-10 px-4">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 block">
            A verdade que ninguém conta
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Networking tradicional está <span className="text-gradient-gold">morto</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Você reconhece alguma dessas situações?
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Pain Column */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-destructive mb-6 flex items-center gap-2">
              <X className="w-6 h-6" />
              O que você vive hoje
            </h3>
            {pains.map((pain, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 p-4 rounded-xl bg-destructive/5 border border-destructive/20 transition-all duration-300 hover:border-destructive/40"
              >
                <div className="w-6 h-6 rounded-full bg-destructive/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <X className="w-4 h-4 text-destructive" />
                </div>
                <p className="text-muted-foreground">{pain}</p>
              </div>
            ))}
          </div>

          {/* Solution Column */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-primary mb-6 flex items-center gap-2">
              <Check className="w-6 h-6" />
              O que você terá no + que Vencedores
            </h3>
            {solutions.map((solution, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 p-4 rounded-xl glass-gold transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-primary" />
                </div>
                <p className="text-foreground">{solution}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Transition Statement */}
        <div className="text-center mt-16">
          <p className="text-2xl md:text-3xl font-display text-foreground">
            É hora de parar de <span className="line-through text-muted-foreground">trocar cartões</span>
            <br />
            e começar a <span className="text-gradient-gold font-bold">criar negócios juntos</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default PainPoints;
