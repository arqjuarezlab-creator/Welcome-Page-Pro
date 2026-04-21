import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const plans = [
  {
    name: "Auditoría Express",
    price: "Gratis",
    suffix: "",
    description: "Analiza una URL ahora mismo y recibe tu reporte completo. Sin tarjeta.",
    features: [
      "Auditoría de SEO, velocidad y accesibilidad",
      "Análisis de copy y conversión",
      "6 a 10 hallazgos priorizados con IA",
      "Plan de acción accionable",
      "1 sitio por mes",
    ],
    missing: [
      "Auditorías ilimitadas",
      "Comparativa con competencia",
      "Seguimiento mensual",
    ],
    cta: "Auditar mi sitio",
    popular: false,
  },
  {
    name: "Pro",
    price: "$199",
    suffix: " MXN/mes",
    description: "Para fundadoras y equipos pequeños que iteran cada semana.",
    features: [
      "Todo lo de Express",
      "Auditorías ilimitadas",
      "Hasta 5 sitios distintos",
      "Comparativa con tus 3 principales competidores",
      "Reporte PDF con tu marca",
      "Historial y seguimiento mes a mes",
    ],
    missing: [
      "Soporte por WhatsApp",
    ],
    cta: "Empezar Pro",
    popular: true,
  },
  {
    name: "Agencia",
    price: "$799",
    suffix: " MXN/mes",
    description: "Para consultorías y agencias que auditan clientes cada semana.",
    features: [
      "Todo lo de Pro",
      "Sitios y usuarios ilimitados",
      "Workspace por cliente",
      "Soporte prioritario por WhatsApp",
      "API para integraciones",
      "White-label opcional",
    ],
    missing: [],
    cta: "Hablar con el equipo",
    popular: false,
  },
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
            Precios cordiales, hechos en México
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            Empieza gratis. Crece cuando quieras.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Tu primera auditoría es gratis y completa. Si te late, súbete a un plan que cabe en el presupuesto de cualquier negocio en LATAM.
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
              data-testid={`card-plan-${i}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                  El que más eligen
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-6 h-12">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-serif font-bold text-foreground">{plan.price}</span>
                  {plan.suffix && <span className="text-muted-foreground">{plan.suffix}</span>}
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
                  data-testid={`button-plan-${i}`}
                >
                  {plan.cta}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-10">
          Precios en pesos mexicanos. Facturamos con CFDI 4.0. Cancela cuando quieras, sin pretextos.
        </p>
      </div>
    </section>
  );
}
