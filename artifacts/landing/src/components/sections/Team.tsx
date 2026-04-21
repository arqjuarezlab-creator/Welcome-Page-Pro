import { motion } from "framer-motion";

const team = [
  {
    name: "Mariana Robles",
    role: "CEO",
    image: "/images/team-1.png",
    quote: "Llevo 12 años optimizando sitios. Construí Aurora porque me cansé de ver buenos negocios perder ventas por errores invisibles."
  },
  {
    name: "Diego Hernández",
    role: "CTO",
    image: "/images/team-2.png",
    quote: "Hago que la IA piense como los mejores consultores que he conocido."
  },
  {
    name: "Sofía Méndez",
    role: "Diseño",
    image: "/images/team-3.png",
    quote: "Creo reportes que la gente realmente lee y aplica."
  }
];

export function Team() {
  return (
    <section id="equipo" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 rounded-full bg-secondary/50 text-muted-foreground border border-border/50 text-sm font-medium shadow-sm mb-6"
          >
            Hecho con cariño desde México
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            Conoce a quien construyó Aurora
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="relative w-64 h-64 mb-6 rounded-3xl overflow-hidden shadow-lg group-hover:-translate-y-2 transition-transform duration-300">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-1">{member.name}</h3>
              <p className="text-primary font-medium text-sm mb-4 uppercase tracking-wider">{member.role}</p>
              <p className="text-muted-foreground leading-relaxed italic max-w-xs">"{member.quote}"</p>
              
              {index === 0 && (
                <div className="mt-6 text-2xl text-foreground opacity-60 font-handwritten -rotate-6">
                  Mariana Robles
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
