import { motion } from "framer-motion";
import { Link } from "wouter";
import { Search, Cpu, BarChart3, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Pegas tu URL",
    description: "Sin instalar nada",
    icon: <Search className="w-6 h-6 text-primary" />
  },
  {
    number: "02",
    title: "La IA recorre tu sitio",
    description: "Como lo haría un consultor senior, pero en 3 minutos",
    icon: <Cpu className="w-6 h-6 text-primary" />
  },
  {
    number: "03",
    title: "Recibes tu reporte",
    description: "Visual, claro y priorizado",
    icon: <BarChart3 className="w-6 h-6 text-primary" />
  },
  {
    number: "04",
    title: "Implementas y medimos",
    description: "Volvemos a auditar y comparamos resultados",
    icon: <Rocket className="w-6 h-6 text-primary" />
  }
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 md:py-32 bg-secondary/10 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            Cómo funciona
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Un proceso simple y transparente para encontrar tus fugas de conversión.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative max-w-5xl mx-auto">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-1/8 right-1/8 h-0.5 bg-border/50 -z-10" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="flex flex-col items-center text-center relative"
            >
              <div className="w-24 h-24 rounded-full bg-background border border-border/50 shadow-sm flex items-center justify-center mb-6 relative group">
                <div className="absolute inset-0 rounded-full bg-primary/5 scale-0 group-hover:scale-110 transition-transform duration-300" />
                <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shadow-sm">
                  {step.number}
                </span>
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm max-w-[200px]">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
