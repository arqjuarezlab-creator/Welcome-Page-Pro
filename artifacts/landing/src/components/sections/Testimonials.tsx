import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Aurora no solo rediseñó nuestra plataforma, redefinió nuestra estrategia. Nuestra conversión aumentó un 140% en el primer mes tras el lanzamiento. Increíble equipo.",
    author: "María Fernández",
    role: "CEO & Fundadora",
    company: "FinTech Latam",
    image: "https://i.pravatar.cc/150?img=32"
  },
  {
    quote: "Pasamos meses con otras agencias perdiendo el tiempo. Con Aurora, tuvimos un producto hermoso y funcional en el mercado en semanas. Valen cada centavo.",
    author: "Carlos Ruiz",
    role: "Director de Producto",
    company: "SaludDigital",
    image: "https://i.pravatar.cc/150?img=11"
  },
  {
    quote: "Entendieron la visión desde el minuto uno. El nivel de detalle y sofisticación que le aportaron a nuestra marca nos permitió cerrar nuestra ronda semilla sin esfuerzo.",
    author: "Sofía Mendoza",
    role: "Cofundadora",
    company: "EcoLogistics",
    image: "https://i.pravatar.cc/150?img=44"
  }
];

export function Testimonials() {
  return (
    <section id="testimonios" className="py-24 md:py-32 bg-background border-t border-border/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Resultados que hablan.
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Únete a los líderes de la industria que ya transformaron sus negocios con nosotros.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-secondary/20 p-8 rounded-3xl border border-border/50 relative"
            >
              <div className="flex gap-1 text-primary mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-foreground text-lg mb-8 font-medium leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.author} 
                  className="w-12 h-12 rounded-full object-cover border border-border"
                />
                <div>
                  <h4 className="font-bold text-foreground">{testimonial.author}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}, {testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
