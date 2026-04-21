import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Loader2 } from "lucide-react";
import { useLocation } from "wouter";
import { useCreateAudit } from "@workspace/api-client-react";

export function FinalCTA() {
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
        onSuccess: (audit) => setLocation(`/gracias?id=${audit.id}`),
        onError: (err) => setError(err instanceof Error ? err.message : "No pudimos analizar la URL"),
      },
    );
  };

  const isLoading = createAudit.isPending;

  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-foreground">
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
            Tu sitio tiene problemas que no estás viendo.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted/80 mb-12 max-w-2xl mx-auto font-light"
          >
            Aurora los encuentra en 3 minutos. Y te dice cómo arreglarlos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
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
                className="h-16 text-lg rounded-full px-6 flex-1 shadow-sm border-background/20 bg-background/10 text-background placeholder:text-background/50 focus-visible:ring-primary"
                data-testid="input-final-url"
              />
              <Button
                size="lg"
                type="submit"
                disabled={isLoading}
                className="rounded-full h-16 px-8 text-lg group w-full sm:w-auto shadow-lg hover:shadow-primary/25 transition-all duration-300 whitespace-nowrap text-primary-foreground bg-primary hover:bg-primary/90"
                data-testid="button-final-audit"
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
              <p className="mt-3 text-sm text-destructive-foreground bg-destructive/80 inline-block px-3 py-1 rounded-full" data-testid="text-final-error">{error}</p>
            )}
          </motion.div>

          <p className="mt-8 text-muted/60 text-sm">
            Cada día que pasa, sigues perdiendo visitas y ventas que no sabías que estabas perdiendo.
          </p>
        </div>
      </div>
    </section>
  );
}
