import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocation } from "wouter";

const questions = [
  {
    id: 1,
    title: "¿Cuál es el mayor obstáculo de tu negocio hoy?",
    options: [
      "No genero suficientes leads",
      "Mis leads no convierten",
      "Mi marca se ve anticuada",
      "Tecnología lenta / deuda técnica"
    ]
  },
  {
    id: 2,
    title: "¿Cuál es tu objetivo de facturación mensual para este año?",
    options: [
      "Menos de $10,000 USD",
      "$10,000 - $50,000 USD",
      "$50,000 - $100,000 USD",
      "Más de $100,000 USD"
    ]
  },
  {
    id: 3,
    title: "¿Qué tan rápido necesitas ver resultados?",
    options: [
      "Ayer (Urgente)",
      "En los próximos 30 días",
      "1-3 meses",
      "Estoy explorando opciones"
    ]
  }
];

export function InteractiveQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [email, setEmail] = useState("");
  const [, setLocation] = useLocation();

  const handleOptionSelect = (option: string) => {
    setAnswers({ ...answers, [step]: option });
    setTimeout(() => {
      setStep(step + 1);
    }, 300);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    console.log({ answers, email });
    setLocation("/gracias");
  };

  return (
    <section className="py-24 md:py-32 bg-secondary/20 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Descubre tu potencial de crecimiento
          </h2>
          <p className="text-muted-foreground text-lg">
            Responde 3 preguntas rápidas y recibe una auditoría estratégica gratuita en tu correo.
          </p>
        </div>

        <div className="bg-background rounded-3xl p-8 md:p-12 shadow-xl border border-border/50 relative overflow-hidden min-h-[400px] flex flex-col justify-center">
          <div className="absolute top-0 left-0 w-full h-1 bg-secondary">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: "0%" }}
              animate={{ width: `${(step / questions.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          <AnimatePresence mode="wait">
            {step < questions.length ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <span className="text-sm font-bold text-primary mb-4 block">
                  Pregunta {step + 1} de {questions.length}
                </span>
                <h3 className="text-2xl font-serif font-bold text-foreground mb-8">
                  {questions[step].title}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {questions[step].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(option)}
                      className="text-left p-4 rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                      <span className="font-medium text-foreground">{option}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
                  ¡Excelente! Tu plan está listo.
                </h3>
                <p className="text-muted-foreground mb-8">
                  Ingresa tu correo para recibir tu auditoría personalizada y el plan de acción paso a paso.
                </p>
                <form onSubmit={handleSubmit} className="max-w-sm mx-auto space-y-4 text-left">
                  <div className="space-y-2">
                    <Label htmlFor="email">Correo electrónico profesional</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      placeholder="tu@empresa.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12"
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full h-12 text-lg">
                    Recibir mi auditoría gratis
                  </Button>
                  <p className="text-xs text-center text-muted-foreground mt-4">
                    100% seguro. Sin spam, prometido.
                  </p>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
