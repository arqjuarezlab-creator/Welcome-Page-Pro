import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import { Link } from "wouter";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden bg-background">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-chart-4/10 blur-[120px]" />
        <div className="absolute top-[30%] left-[20%] w-[40%] h-[40%] rounded-full bg-chart-2/5 blur-[100px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 mt-12 md:mt-0">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 text-secondary-foreground border border-border/50 backdrop-blur-sm mb-8 text-sm font-medium shadow-sm"
          >
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
            Cupos limitados para este mes — 3 lugares restantes
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight text-foreground mb-6 leading-[1.1] max-w-5xl"
          >
            No somos una agencia, somos tu <span className="text-primary italic">ventaja injusta.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed font-light"
          >
            Estrategia, diseño y tecnología de clase mundial para fundadores que se niegan a ser ignorados.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <Link href="#precios">
              <Button size="lg" className="rounded-full h-14 px-8 text-lg group w-full sm:w-auto shadow-lg hover:shadow-primary/25 transition-all duration-300">
                Inicia tu transformación
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="#testimonios">
              <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg w-full sm:w-auto">
                Ver casos de éxito
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-16 flex flex-col items-center gap-4"
          >
            <div className="flex -space-x-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-background bg-secondary flex items-center justify-center overflow-hidden z-[5-i]">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt={`Cliente ${i}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="flex flex-col items-center">
              <div className="flex gap-1 text-primary mb-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm font-medium text-foreground">
                <span className="font-bold">+12,500</span> fundadores ya confiaron
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
