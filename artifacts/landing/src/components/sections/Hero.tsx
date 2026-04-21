import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Star, ShieldCheck, Loader2 } from "lucide-react";
import { useLocation } from "wouter";
import { useCreateAudit } from "@workspace/api-client-react";

export function Hero() {
  const [, setLocation] = useLocation();
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const createAudit = useCreateAudit();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setError(null);
    createAudit.mutate(
      { data: { url: url.trim() } },
      {
        onSuccess: (audit) => {
          setLocation(`/gracias?id=${audit.id}`);
        },
        onError: (err) => {
          const message = err instanceof Error ? err.message : "No pudimos analizar la URL";
          setError(message);
        },
      },
    );
  };

  const isLoading = createAudit.isPending;

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden bg-background">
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
            Análisis con IA en menos de 3 minutos
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight text-foreground mb-6 leading-[1.1] max-w-5xl"
          >
            Tu sitio web tiene fugas de dinero.<br/>
            <em className="text-primary not-italic italic">Aurora las encuentra hoy.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed font-light"
          >
            Pega tu URL y nuestro agente IA audita SEO, velocidad, conversión, accesibilidad y diseño. Recibes un reporte accionable, sin tecnicismos, en 3 minutos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-full max-w-xl mx-auto"
          >
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3">
              <Input
                type="text"
                placeholder="tu-sitio.com"
                required
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                disabled={isLoading}
                className="h-16 text-lg rounded-full px-6 flex-1 shadow-sm border-border/50"
                data-testid="input-hero-url"
              />
              <Button
                size="lg"
                type="submit"
                disabled={isLoading}
                className="rounded-full h-16 px-8 text-lg group w-full sm:w-auto shadow-lg hover:shadow-primary/25 transition-all duration-300 whitespace-nowrap"
                data-testid="button-hero-audit"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                    Analizando...
                  </>
                ) : (
                  <>
                    Auditar gratis
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>
            {error && (
              <p className="mt-3 text-sm text-destructive" data-testid="text-hero-error">{error}</p>
            )}
            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="w-4 h-4" />
              <span>Sin tarjeta. Sin instalación. Sin spam.</span>
            </div>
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
                <span className="font-bold">+12,500</span> sitios auditados — 4.9/5
              </p>
            </div>

            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-medium border border-destructive/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-destructive"></span>
              </span>
              Auditorías gratuitas limitadas este mes — quedan 47 cupos
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
