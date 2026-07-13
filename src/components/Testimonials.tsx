import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ricardo Mendes",
      role: "CEO, TechVentures",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      content: "Em 3 meses no + que Vencedores, fechei uma parceria que rendeu R$ 180 mil em novos contratos. O ROI foi absurdo.",
      highlight: "R$ 180 mil em contratos",
    },
    {
      name: "Fernanda Costa",
      role: "Fundadora, Design Studio",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
      content: "Finalmente encontrei uma rede onde as conexões viram negócios de verdade. Não é mais perda de tempo em eventos.",
      highlight: "Conexões que viram negócios",
    },
    {
      name: "Carlos Eduardo",
      role: "Diretor, Construtech",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      content: "Os 5 especialistas mudaram completamente minha visão estratégica. Economizei uma fortuna em consultorias avulsas.",
      highlight: "Economia em consultorias",
    },
  ];

  const logos = [
    "TechVentures", "InnovateCorp", "StartupBR", "GrowthLabs", "ScaleUp", "VentureCo"
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      
      <div className="container relative z-10 px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 block">
            Resultados Reais
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Quem está dentro já está <span className="text-gradient-gold">decolando</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="glass-gold rounded-3xl p-8 transition-all duration-300 hover:scale-[1.02]"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary/30 mb-4" />

              {/* Content */}
              <p className="text-foreground text-lg leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Highlight */}
              <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
                {testimonial.highlight}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-primary"
                />
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-16">
          {[
            { value: "R$ 2.4M", label: "Em negócios gerados" },
            { value: "340+", label: "Parcerias fechadas" },
            { value: "98%", label: "Taxa de satisfação" },
            { value: "4.9", label: "Avaliação média" },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 rounded-2xl glass">
              <div className="font-display text-3xl md:text-4xl font-bold text-gradient-gold mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Logos */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-6">
            Empresas que já fazem parte do ecossistema
          </p>
          <div className="flex flex-wrap justify-center gap-8 opacity-50">
            {logos.map((logo, index) => (
              <div
                key={index}
                className="text-xl font-display font-bold text-muted-foreground hover:text-primary transition-colors"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
