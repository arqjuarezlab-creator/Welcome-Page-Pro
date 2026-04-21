import { motion } from "framer-motion";
import { AlertCircle, AlertTriangle, Info, CheckCircle2 } from "lucide-react";

export function ReportPreview() {
  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            Así se ve tu reporte
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Diseñado para que entiendas qué hacer, no solo qué está mal.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl mx-auto rounded-3xl border border-border/50 bg-secondary/10 shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Browser Chrome */}
          <div className="h-12 bg-background border-b border-border/50 flex items-center px-4 gap-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <div className="w-3 h-3 rounded-full bg-chart-4/60" />
              <div className="w-3 h-3 rounded-full bg-primary/60" />
            </div>
            <div className="flex-1 max-w-sm mx-auto h-7 bg-secondary/50 rounded-md flex items-center px-3 text-xs text-muted-foreground font-mono truncate">
              aurora.app/reportes/tu-sitio.com
            </div>
          </div>

          {/* Report Content */}
          <div className="p-6 md:p-10 flex-1">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              <div className="bg-background rounded-2xl p-5 border border-border/50 flex flex-col items-center justify-center text-center shadow-sm">
                <div className="text-sm font-medium text-muted-foreground mb-3">Performance</div>
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" className="text-secondary" />
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="87, 100" className="text-chart-2" />
                  </svg>
                  <span className="absolute text-xl font-bold">87</span>
                </div>
              </div>
              <div className="bg-background rounded-2xl p-5 border border-border/50 flex flex-col items-center justify-center text-center shadow-sm">
                <div className="text-sm font-medium text-muted-foreground mb-3">SEO</div>
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" className="text-secondary" />
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="64, 100" className="text-chart-4" />
                  </svg>
                  <span className="absolute text-xl font-bold">64</span>
                </div>
              </div>
              <div className="bg-background rounded-2xl p-5 border border-border/50 flex flex-col items-center justify-center text-center shadow-sm">
                <div className="text-sm font-medium text-muted-foreground mb-3">Accesibilidad</div>
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" className="text-secondary" />
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="91, 100" className="text-primary" />
                  </svg>
                  <span className="absolute text-xl font-bold">91</span>
                </div>
              </div>
              <div className="bg-background rounded-2xl p-5 border border-border/50 flex flex-col items-center justify-center text-center shadow-sm">
                <div className="text-sm font-medium text-muted-foreground mb-3">Conversión</div>
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" className="text-secondary" />
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="72, 100" className="text-chart-4" />
                  </svg>
                  <span className="absolute text-xl font-bold">72</span>
                </div>
              </div>
            </div>

            <div className="bg-background rounded-2xl p-6 md:p-8 border border-border/50 shadow-sm">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-destructive" />
                Hallazgos prioritarios
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-xl border border-destructive/20 bg-destructive/5">
                  <div className="mt-1"><AlertCircle className="w-5 h-5 text-destructive" /></div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-destructive/20 text-destructive uppercase tracking-wide">Crítico</span>
                      <span className="text-sm font-medium text-muted-foreground">Velocidad</span>
                    </div>
                    <p className="text-foreground font-medium">Tu hero tarda 4.2s en cargar — pierdes ~38% de visitantes</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl border border-chart-4/20 bg-chart-4/5">
                  <div className="mt-1"><AlertTriangle className="w-5 h-5 text-chart-4" /></div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-chart-4/20 text-chart-4 uppercase tracking-wide">Alto</span>
                      <span className="text-sm font-medium text-muted-foreground">SEO</span>
                    </div>
                    <p className="text-foreground font-medium">Faltan etiquetas alt en 23 imágenes — Google penaliza tu SEO</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl border border-chart-2/20 bg-chart-2/5">
                  <div className="mt-1"><Info className="w-5 h-5 text-chart-2" /></div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-chart-2/20 text-chart-2 uppercase tracking-wide">Medio</span>
                      <span className="text-sm font-medium text-muted-foreground">Conversión</span>
                    </div>
                    <p className="text-foreground font-medium">Tu CTA principal no destaca lo suficiente — bajo contraste</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
