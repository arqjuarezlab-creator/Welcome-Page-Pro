import { motion } from "framer-motion";
import { LineChart, Zap, Accessibility, Users, FileText, Layout, Scale, ListChecks } from "lucide-react";

const features = [
  {
    icon: <LineChart className="w-6 h-6 text-primary" />,
    title: "SEO técnico",
    description: "Encontramos lo que Google ve y tú no"
  },
  {
    icon: <Zap className="w-6 h-6 text-primary" />,
    title: "Velocidad y Core Web Vitals",
    description: "Cada segundo extra te cuesta 7% de conversión"
  },
  {
    icon: <Accessibility className="w-6 h-6 text-primary" />,
    title: "Accesibilidad WCAG",
    description: "20% de tus visitantes no pueden usar tu sitio bien"
  },
  {
    icon: <Users className="w-6 h-6 text-primary" />,
    title: "Conversión y UX",
    description: "Identificamos por qué la gente se va sin comprar"
  },
  {
    icon: <FileText className="w-6 h-6 text-primary" />,
    title: "Copy y mensaje",
    description: "Revisamos si tu propuesta de valor es clara en 3 segundos"
  },
  {
    icon: <Layout className="w-6 h-6 text-primary" />,
    title: "Diseño visual",
    description: "Comparamos tu sitio con los líderes de tu industria"
  },
  {
    icon: <Scale className="w-6 h-6 text-primary" />,
    title: "Benchmark de competidores",
    description: "Vemos qué hacen mejor que tú, paso por paso"
  },
  {
    icon: <ListChecks className="w-6 h-6 text-primary" />,
    title: "Plan de acción priorizado",
    description: "Te decimos qué arreglar primero, no una lista de 200 cosas"
  }
];

export function Features() {
  return (
    <section id="que-analiza" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            Qué analiza Aurora
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            8 dimensiones que deciden si tu sitio convierte o no
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="p-6 md:p-8 rounded-3xl bg-secondary/30 border border-border/50 hover:bg-secondary/50 hover:border-primary/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center mb-6 shadow-sm border border-border/50 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
