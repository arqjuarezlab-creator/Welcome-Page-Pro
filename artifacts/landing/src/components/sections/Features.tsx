import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp, Zap, Target } from "lucide-react";

const features = [
  {
    icon: <Target className="w-6 h-6 text-primary" />,
    title: "Estrategia de Precisión",
    description: "No disparamos a ciegas. Cada decisión de diseño y desarrollo está anclada en datos reales y psicología del consumidor."
  },
  {
    icon: <Zap className="w-6 h-6 text-primary" />,
    title: "Velocidad Implacable",
    description: "El mercado no espera. Entregamos iteraciones utilizables en días, no meses. Tu competencia se quedará atrás."
  },
  {
    icon: <CheckCircle2 className="w-6 h-6 text-primary" />,
    title: "Diseño Obsesivo",
    description: "La estética importa. Elevamos tu marca para que se perciba tan valiosa y premium como tu producto real."
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-primary" />,
    title: "Crecimiento Escalable",
    description: "Infraestructura construida para escalar desde el día uno. Sin deuda técnica, sin cuellos de botella."
  }
];

export function Features() {
  return (
    <section id="servicios" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            Tu producto es excelente. <br className="hidden md:block" />
            <span className="text-muted-foreground">Tu presencia digital debería serlo también.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Las métricas de vanidad no pagan las cuentas. Nos enfocamos en los fundamentos que convierten visitantes en clientes leales y recurrentes.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-secondary/30 border border-border/50 hover:bg-secondary/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center mb-6 shadow-sm border border-border/50">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
