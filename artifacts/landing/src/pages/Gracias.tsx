import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Twitter, Linkedin, AlertTriangle, AlertCircle, Info, CircleDot, Loader2, Gauge, Search, Eye, Target } from "lucide-react";
import { Link, useSearch } from "wouter";
import { Button } from "@/components/ui/button";
import { useGetAudit } from "@workspace/api-client-react";

const severityMeta: Record<string, { label: string; cls: string; Icon: typeof AlertTriangle }> = {
  critico: { label: "Crítico", cls: "text-destructive bg-destructive/10 border-destructive/30", Icon: AlertTriangle },
  alto: { label: "Alto", cls: "text-orange-700 bg-orange-100 border-orange-300 dark:text-orange-300 dark:bg-orange-950/40 dark:border-orange-900", Icon: AlertCircle },
  medio: { label: "Medio", cls: "text-amber-700 bg-amber-100 border-amber-300 dark:text-amber-300 dark:bg-amber-950/40 dark:border-amber-900", Icon: Info },
  bajo: { label: "Bajo", cls: "text-emerald-700 bg-emerald-100 border-emerald-300 dark:text-emerald-300 dark:bg-emerald-950/40 dark:border-emerald-900", Icon: CircleDot },
};

const categoryLabels: Record<string, string> = {
  seo: "SEO",
  performance: "Performance",
  accesibilidad: "Accesibilidad",
  conversion: "Conversión",
  copy: "Copy",
  diseno: "Diseño",
  seguridad: "Seguridad",
};

function scoreColor(n: number) {
  if (n >= 80) return "text-emerald-600";
  if (n >= 60) return "text-amber-600";
  return "text-destructive";
}

function ScoreCard({ label, value, Icon }: { label: string; value: number; Icon: typeof Gauge }) {
  return (
    <div className="bg-background border border-border/50 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
        <Icon className="w-4 h-4" />
        {label}
      </div>
      <div className={`text-4xl font-serif font-bold ${scoreColor(value)}`}>{value}</div>
      <div className="text-xs text-muted-foreground mt-1">/ 100</div>
    </div>
  );
}

export default function Gracias() {
  const search = useSearch();
  const id = useMemo(() => new URLSearchParams(search).get("id"), [search]);
  const { data: audit, isLoading, error } = useGetAudit(id ?? "", { query: { enabled: !!id } });

  useEffect(() => {
    document.title = "Tu auditoría está lista | Aurora";
    window.scrollTo(0, 0);
  }, []);

  if (!id) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center p-4 bg-background">
        <div className="max-w-md text-center">
          <h1 className="text-3xl font-serif font-bold text-foreground mb-4">No hay auditoría que mostrar</h1>
          <p className="text-muted-foreground mb-6">Empieza pegando la URL de tu sitio en la página principal.</p>
          <Link href="/">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" /> Volver al inicio
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center p-4 bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">Cargando tu auditoría...</p>
      </div>
    );
  }

  if (error || !audit) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center p-4 bg-background">
        <div className="max-w-md text-center">
          <h1 className="text-3xl font-serif font-bold text-foreground mb-4">No encontramos esta auditoría</h1>
          <p className="text-muted-foreground mb-6">{error instanceof Error ? error.message : "Intenta de nuevo desde la página principal."}</p>
          <Link href="/">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" /> Volver al inicio
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-background relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[400px] bg-primary/15 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20 relative z-10">
        <Link href="/">
          <Button variant="ghost" className="mb-8 text-muted-foreground hover:text-foreground" data-testid="link-back-home">
            <ArrowLeft className="w-4 h-4 mr-2" /> Volver al inicio
          </Button>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl mx-auto"
        >
          <div className="mb-3 text-sm text-muted-foreground">Auditoría de</div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-2 break-all" data-testid="text-audit-url">
            {audit.finalUrl}
          </h1>
          <p className="text-muted-foreground text-lg mb-10 leading-relaxed" data-testid="text-audit-summary">
            {audit.summary}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
            <div className="col-span-2 md:col-span-1 bg-foreground text-background rounded-2xl p-5 shadow-sm">
              <div className="flex items-center gap-2 text-background/70 text-sm mb-3">
                <Gauge className="w-4 h-4" /> Score global
              </div>
              <div className="text-5xl font-serif font-bold" data-testid="text-score-overall">{audit.scoreOverall}</div>
              <div className="text-xs text-background/60 mt-1">/ 100</div>
            </div>
            <ScoreCard label="SEO" value={audit.scoreSeo} Icon={Search} />
            <ScoreCard label="Performance" value={audit.scorePerformance} Icon={Gauge} />
            <ScoreCard label="Accesibilidad" value={audit.scoreAccessibility} Icon={Eye} />
            <ScoreCard label="Conversión" value={audit.scoreConversion} Icon={Target} />
          </div>

          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-6">Hallazgos priorizados</h2>
          <div className="space-y-4 mb-12">
            {audit.findings.map((f, i) => {
              const meta = severityMeta[f.severity] ?? severityMeta.medio;
              const SevIcon = meta.Icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-background border border-border/50 rounded-2xl p-6 shadow-sm"
                  data-testid={`card-finding-${i}`}
                >
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border ${meta.cls}`}>
                      <SevIcon className="w-3 h-3" /> {meta.label}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
                      {categoryLabels[f.category] ?? f.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{f.title}</h3>
                  <p className="text-muted-foreground mb-3 leading-relaxed">{f.description}</p>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="bg-secondary/30 rounded-xl p-4">
                      <div className="font-bold text-foreground mb-1">Impacto</div>
                      <div className="text-muted-foreground">{f.impact}</div>
                    </div>
                    <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                      <div className="font-bold text-primary mb-1">Qué hacer</div>
                      <div className="text-foreground">{f.recommendation}</div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="bg-secondary/30 border border-border/50 rounded-2xl p-6 mb-12">
            <h3 className="font-bold text-foreground mb-4">Señales medidas en tu sitio</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div><div className="text-muted-foreground">HTTP</div><div className="font-medium text-foreground">{audit.signals.statusCode}</div></div>
              <div><div className="text-muted-foreground">Tiempo de respuesta</div><div className="font-medium text-foreground">{audit.signals.responseTimeMs} ms</div></div>
              <div><div className="text-muted-foreground">Tamaño HTML</div><div className="font-medium text-foreground">{Math.round(audit.signals.htmlBytes / 1024)} KB</div></div>
              <div><div className="text-muted-foreground">H1</div><div className="font-medium text-foreground">{audit.signals.h1Count}</div></div>
              <div><div className="text-muted-foreground">Imágenes</div><div className="font-medium text-foreground">{audit.signals.imgCount}</div></div>
              <div><div className="text-muted-foreground">Sin alt</div><div className="font-medium text-foreground">{audit.signals.imgWithoutAlt}</div></div>
              <div><div className="text-muted-foreground">Scripts</div><div className="font-medium text-foreground">{audit.signals.scriptCount}</div></div>
              <div><div className="text-muted-foreground">Palabras</div><div className="font-medium text-foreground">{audit.signals.wordCount}</div></div>
            </div>
          </div>

          <div className="bg-secondary/20 rounded-2xl p-6 border border-border/50">
            <h3 className="font-bold text-foreground mb-2">Comparte tu auditoría</h3>
            <p className="text-sm text-muted-foreground mb-4">Ayuda a otros fundadores y equipos en LATAM a encontrar sus fugas.</p>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 gap-2 border-[#1DA1F2]/20 hover:bg-[#1DA1F2]/5 hover:text-[#1DA1F2]">
                <Twitter className="w-4 h-4 text-[#1DA1F2]" /> Twitter
              </Button>
              <Button variant="outline" className="flex-1 gap-2 border-[#0A66C2]/20 hover:bg-[#0A66C2]/5 hover:text-[#0A66C2]">
                <Linkedin className="w-4 h-4 text-[#0A66C2]" /> LinkedIn
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
