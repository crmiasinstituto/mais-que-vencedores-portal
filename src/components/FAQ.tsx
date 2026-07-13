import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "O que é NetWeaving e como é diferente de Networking?",
      answer: "Networking tradicional é sobre trocar cartões e fazer contatos superficiais. NetWeaving é sobre CRIAR NEGÓCIOS JUNTOS. Aqui, você não coleciona contatos - você constrói parcerias estratégicas com empresários que realmente querem fazer negócio.",
    },
    {
      question: "Como funciona a garantia de 12 meses?",
      answer: "É simples: se em 12 meses você não fechar pelo menos 1 negócio que cubra o valor do seu investimento, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia. Assumimos o risco porque confiamos no poder do ecossistema.",
    },
    {
      question: "Quem são os 5 especialistas?",
      answer: "São profissionais de alto nível nas áreas de: Estratégia Empresarial, Marketing Digital, Finanças Corporativas, Vendas B2B e Desenvolvimento de Negócios. Você teria que pagar mais de R$ 21.800/ano para ter acesso a todos eles separadamente.",
    },
    {
      question: "Como funciona o matchmaking de parcerias?",
      answer: "Nossa plataforma usa inteligência para conectar empresários com negócios complementares. Analisamos seu perfil, objetivos e necessidades para sugerir as melhores conexões. Além disso, promovemos encontros mensais (online e presenciais) para acelerar as parcerias.",
    },
    {
      question: "Posso cancelar a qualquer momento?",
      answer: "Sim. Embora o plano seja anual para maximizar seus resultados, você pode cancelar e receber reembolso proporcional nos primeiros 30 dias. Após esse período, você pode optar por não renovar no próximo ciclo.",
    },
    {
      question: "O plano anual pode ser parcelado?",
      answer: "Sim! Oferecemos parcelamento em até 12x no cartão de crédito. Também aceitamos PIX e boleto (à vista com desconto adicional de 5%).",
    },
    {
      question: "Qual o perfil ideal de membro?",
      answer: "Empresários, founders, diretores e executivos que faturam acima de R$ 500 mil/ano e estão em busca de crescimento acelerado através de parcerias estratégicas. Se você está cansado de eventos que não geram resultado, o NetWeaving é para você.",
    },
    {
      question: "Como acesso a plataforma e os conteúdos?",
      answer: "Após a confirmação do pagamento, você recebe acesso imediato à plataforma com seu portfólio, área de treinamentos, comunidade e ferramentas de networking. Também é adicionado aos grupos exclusivos de WhatsApp e Telegram.",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep to-background" />

      <div className="container relative z-10 px-4">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 block">
            Dúvidas Frequentes
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Tudo que você precisa <span className="text-gradient-gold">saber</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="glass-gold rounded-2xl px-6 border-none"
              >
                <AccordionTrigger className="text-left text-foreground font-semibold hover:text-primary hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
