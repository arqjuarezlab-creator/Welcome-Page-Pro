import { motion } from "framer-motion";

const companies = [
  "Acme Corp",
  "Globex",
  "Soylent",
  "Initech",
  "Umbrella",
  "Massive Dynamic",
];

export function SocialProof() {
  return (
    <section className="py-12 md:py-20 bg-secondary/30 overflow-hidden border-y border-border/50">
      <div className="container mx-auto px-4 md:px-6 mb-8 text-center">
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
          Acelerando el crecimiento de empresas líderes
        </p>
      </div>
      
      <div className="relative flex overflow-x-hidden">
        {/* Left Gradient Fade */}
        <div className="absolute top-0 left-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-background to-transparent z-10" />
        
        <motion.div
          className="flex whitespace-nowrap"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            ease: "linear",
            duration: 20,
            repeat: Infinity,
          }}
        >
          {/* Double the array to create seamless loop */}
          {[...companies, ...companies, ...companies, ...companies].map((company, i) => (
            <div
              key={i}
              className="flex-none px-8 md:px-12 flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity duration-300 filter grayscale"
            >
              <span className="font-serif font-bold text-2xl text-foreground">
                {company}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Right Gradient Fade */}
        <div className="absolute top-0 right-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-background to-transparent z-10" />
      </div>
    </section>
  );
}
