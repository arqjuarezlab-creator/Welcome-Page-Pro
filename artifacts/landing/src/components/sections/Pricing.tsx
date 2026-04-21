import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const plans = [
  {
    name: "Auditoría Base",
    price: "$999",
    description: "Análisis profundo de tu presencia digital actual y plan de acción.",
    features: [
      "Auditoría UX/UI detallada",
      "Análisis de competidores (Top 3)",
      "Identificación de fugas de conversión",
      "Roadmap estratégico a 90 días",
      "Llamada de presentación (1 hr)"
    ],
    missing: [
      "Implementación de diseño",
      "Desarrollo frontend/backend",
      "Soporte continuo"
    ],
    cta: "Comenzar Auditoría",
    popular: false
  },
  {
    name: "Transformación Total",
    price: "$4,999",
    description: "El paquete completo para empresas listas para dominar su mercado.",
    features: [
      "Todo lo de Auditoría Base",
      "Rediseño completo de marca / UI",
      "Desarrollo web premium optimizado",
      "Integración de analíticas avanzadas",
      "Copywriting estratégico",
      "Animaciones y microinteracciones",
      "Soporte post-lanzamiento (30 días)"
    ],
    missing: [],
    cta: "Agendar Llamada",
    popular: true
  },
  {
    name: "Enterprise",
    price: "A medida",
    description: "Soluciones robustas para startups en etapa de crecimiento (Series A+).",
    features: [
      "Todo lo de Transformación Total",
      "Desarrollo de aplicaciones web complejas",
      "Sistemas de diseño escalables",
      "Equipo dedicado exclusivo",
      "SLA garantizado",
      "Consultoría estratégica continua"
    ],
    missing: [],
    cta: "Contactar Ventas",
    popular: false
  }
];

export function Pricing() {
  return (
    <section id="precios" className="py-24 md:py-32 bg-secondary/10 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm mb-6"
          >
            Inversión Transparente
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            Invierte en tu ventaja competitiva.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            No somos baratos, y tampoco lo es el impacto que generamos. Un buen diseño no es un gasto, es un multiplicador de ingresos.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-background rounded-3xl p-8 border ${
                plan.popular ? "border-primary shadow-2xl scale-105 z-10 md:-mx-4" : "border-border/50 shadow-sm"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                  Más Elegido
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-6 h-10">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-serif font-bold text-foreground">{plan.price}</span>
                  {plan.price !== "A medida" && <span className="text-muted-foreground">/proyecto</span>}
                </div>
              </div>

              <div className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-foreground text-sm">{feature}</span>
                  </div>
                ))}
                {plan.missing.map((feature, idx) => (
                  <div key={`missing-${idx}`} className="flex items-start gap-3 opacity-40">
                    <X className="w-5 h-5 text-muted-foreground shrink-0" />
                    <span className="text-muted-foreground text-sm line-through">{feature}</span>
                  </div>
                ))}
              </div>

              <Link href="/">
                <Button 
                  size="lg" 
                  variant={plan.popular ? "default" : "outline"} 
                  className={`w-full ${plan.popular ? "h-14 text-lg" : ""}`}
                >
                  {plan.cta}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
