import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "¿Cuánto tiempo toma el desarrollo de un proyecto?",
    answer: "Depende de la complejidad, pero nuestro modelo ágil nos permite lanzar un MVP o landing page premium en 2-4 semanas. Proyectos Enterprise toman entre 8 y 12 semanas."
  },
  {
    question: "¿En qué tecnologías se especializan?",
    answer: "Utilizamos un stack moderno y escalable: React, Vite, Tailwind CSS, y Framer Motion para frontend. Garantizamos velocidad extrema, excelente SEO y animaciones fluidas."
  },
  {
    question: "¿Trabajan con clientes fuera de México?",
    answer: "Absolutamente. Aunque nuestras raíces están en México, el 60% de nuestros clientes están en toda Latinoamérica, Estados Unidos y España."
  },
  {
    question: "¿Ofrecen servicios de marketing post-lanzamiento?",
    answer: "Nos enfocamos estrictamente en diseño, estrategia y desarrollo de producto. Sin embargo, te entregamos una base técnica perfectamente optimizada para que tu equipo de marketing o agencia haga magia."
  }
];

export function FAQ() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Preguntas Frecuentes
          </h2>
          <p className="text-muted-foreground text-lg">
            Todo lo que necesitas saber antes de dar el siguiente paso.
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
