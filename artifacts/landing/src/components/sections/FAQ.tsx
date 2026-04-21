import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "¿Qué tan profundo es el análisis?",
    answer: "Aurora corre +200 chequeos automatizados y luego un agente IA interpreta los resultados como lo haría un consultor senior."
  },
  {
    question: "¿En qué se diferencia de PageSpeed o Lighthouse?",
    answer: "PageSpeed te da números. Aurora te dice qué hacer, en qué orden y por qué importa para tu negocio."
  },
  {
    question: "¿Cuánto tarda?",
    answer: "Entre 2 y 4 minutos. Te avisamos por correo cuando esté listo."
  },
  {
    question: "¿Usan mi sitio para entrenar IA?",
    answer: "No. Tus datos son tuyos. Borramos el análisis a los 30 días si no lo guardas."
  },
  {
    question: "¿Puedo auditar sitios de mis clientes?",
    answer: "Sí. El plan Agencia incluye white-label y multi-cliente."
  },
  {
    question: "¿Necesito instalar algo?",
    answer: "No. Solo pegas tu URL."
  }
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Preguntas Frecuentes
          </h2>
          <p className="text-muted-foreground text-lg">
            Todo lo que necesitas saber sobre Aurora.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-border/50 py-2">
              <AccordionTrigger className="text-left text-lg font-bold text-foreground hover:no-underline hover:text-primary transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
