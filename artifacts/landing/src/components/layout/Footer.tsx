import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-6">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-serif font-bold text-xl">
                A
              </div>
              <span className="font-serif font-bold text-xl tracking-tight text-background">Aurora</span>
            </Link>
            <p className="text-muted/60 mb-6 text-sm leading-relaxed">
              El agente IA que audita tu sitio web y encuentra tus fugas de conversión en 3 minutos.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors text-background">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors text-background">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors text-background">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-6">Producto</h4>
            <ul className="space-y-4">
              <li><a href="#como-funciona" className="text-muted/60 hover:text-primary transition-colors text-sm">Cómo funciona</a></li>
              <li><a href="#que-analiza" className="text-muted/60 hover:text-primary transition-colors text-sm">Qué analiza</a></li>
              <li><a href="#precios" className="text-muted/60 hover:text-primary transition-colors text-sm">Precios</a></li>
              <li><a href="#faq" className="text-muted/60 hover:text-primary transition-colors text-sm">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#legal" className="text-muted/60 hover:text-primary transition-colors text-sm">Términos de servicio</a></li>
              <li><a href="#legal" className="text-muted/60 hover:text-primary transition-colors text-sm">Privacidad</a></li>
              <li><a href="#legal" className="text-muted/60 hover:text-primary transition-colors text-sm">Cookies</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-6">Recibe la guía: "10 fugas de conversión que casi todos los sitios tienen"</h4>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <Input 
                type="email" 
                placeholder="tu@email.com" 
                className="bg-background/10 border-background/20 text-background placeholder:text-muted/40 focus-visible:ring-primary"
              />
              <Button type="submit" variant="default" className="shrink-0">
                Quiero la guía
              </Button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted/40">
          <p>© {new Date().getFullYear()} Aurora. Todos los derechos reservados.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-chart-2" />
            <p>Hecho en México</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
