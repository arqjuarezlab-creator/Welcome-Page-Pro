import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowLeft, Twitter, Linkedin } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const stages = [
  "Analizando estructura HTML...",
  "Midiendo Core Web Vitals...",
  "Evaluando SEO técnico...",
  "Revisando accesibilidad...",
  "Comparando con tu industria...",
  "Generando plan de acción...",
  "✓ Análisis completado — revisa tu correo"
];

export default function Gracias() {
  const [currentStage, setCurrentStage] = useState(0);

  useEffect(() => {
    document.title = "¡Tu auditoría está en camino! | Aurora";
    window.scrollTo(0, 0);

    const interval = setInterval(() => {
      setCurrentStage((prev) => {
        if (prev < stages.length - 1) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center p-4 bg-background relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[500px] bg-primary/20 blur-[120px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg bg-secondary/30 backdrop-blur-xl border border-border/50 rounded-3xl p-8 md:p-12 text-center relative z-10 shadow-2xl"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 text-primary"
        >
          {currentStage === stages.length - 1 ? (
            <Check className="w-10 h-10" />
          ) : (
            <div className="w-10 h-10 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          )}
        </motion.div>

        <h1 className="text-4xl font-serif font-bold text-foreground mb-4">
          Tu auditoría está en camino
        </h1>
        <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
          Te enviamos el reporte completo a tu correo en 2 minutos. Mientras tanto, mira lo que estamos analizando:
        </p>

        <div className="bg-background rounded-2xl p-6 border border-border/50 mb-8 text-left min-h-[80px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`font-mono text-sm ${currentStage === stages.length - 1 ? 'text-primary font-bold' : 'text-muted-foreground'}`}
            >
              {stages[currentStage]}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="bg-secondary/20 rounded-2xl p-6 border border-border/50 mb-8 text-left">
          <h3 className="font-bold text-foreground mb-2">Mientras tanto, comparte Aurora</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Ayuda a otros fundadores a encontrar sus fugas de conversión.
          </p>
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 gap-2 border-[#1DA1F2]/20 hover:bg-[#1DA1F2]/5 hover:text-[#1DA1F2]">
              <Twitter className="w-4 h-4 text-[#1DA1F2]" />
              Twitter
            </Button>
            <Button variant="outline" className="flex-1 gap-2 border-[#0A66C2]/20 hover:bg-[#0A66C2]/5 hover:text-[#0A66C2]">
              <Linkedin className="w-4 h-4 text-[#0A66C2]" />
              LinkedIn
            </Button>
          </div>
        </div>

        <Link href="/">
          <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
