import { useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowLeft, Twitter, Linkedin } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Gracias() {
  useEffect(() => {
    document.title = "¡Gracias! | Aurora";
    window.scrollTo(0, 0);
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
          <CheckCircle2 className="w-10 h-10" />
        </motion.div>

        <h1 className="text-4xl font-serif font-bold text-foreground mb-4">
          ¡Solicitud Recibida!
        </h1>
        <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
          Hemos enviado la confirmación a tu correo. Nuestro equipo revisará tu información y nos pondremos en contacto en las próximas 24 horas.
        </p>

        <div className="bg-background rounded-2xl p-6 border border-border/50 mb-8 text-left">
          <h3 className="font-bold text-foreground mb-2">Mientras esperas...</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Comparte con tu red que estás a punto de transformar tu negocio. 
          </p>
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 gap-2">
              <Twitter className="w-4 h-4 text-[#1DA1F2]" />
              Twitter
            </Button>
            <Button variant="outline" className="flex-1 gap-2">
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
