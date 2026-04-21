import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export function FinalCTA() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-foreground">
      {/* Abstract Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary via-background to-background blur-[100px] scale-150" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-serif font-bold text-background mb-8 leading-tight"
          >
            Tu competencia ya está evolucionando. <br/>
            <span className="text-primary italic">¿Y tú?</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted/80 mb-12 max-w-2xl mx-auto font-light"
          >
            Cada día que pasas con una presencia digital mediocre, es dinero que dejas en la mesa. Hablemos hoy, antes de que cerremos cupos este mes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="#precios">
              <Button size="lg" className="rounded-full h-16 px-10 text-lg group w-full sm:w-auto text-primary-foreground bg-primary hover:bg-primary/90">
                Agendar Llamada Estratégica
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
          
          <p className="mt-8 text-muted/60 text-sm">
            Solo aceptamos 3 proyectos nuevos por mes para garantizar calidad.
          </p>
        </div>
      </div>
    </section>
  );
}
