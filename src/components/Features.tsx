"use client";

import { motion } from "framer-motion";
import { Anchor, Users, Compass } from "@phosphor-icons/react";

const features = [
  {
    icon: Anchor,
    title: "Con y sin licencia",
    description:
      "Tenemos las mejores embarcaciones con y sin licencia, y una gran variedad adaptada a tus necesidades y nivel de experiencia.",
  },
  {
    icon: Users,
    title: "Profesionales",
    description:
      "Acompañados por grandes profesionales especializados en la náutica, garantizando tu seguridad y máxima diversión y comodidad.",
  },
  {
    icon: Compass,
    title: "Adaptabilidad",
    description:
      "Nos caracterizamos por tener una gran adaptabilidad según las peticiones de nuestros clientes para crear rutas perfectas e inolvidables.",
  },
];

export default function Features() {
  return (
    <section className="relative py-32 md:py-40 bg-background overflow-hidden">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-16 md:gap-8 items-start justify-between">
          
          {/* Header Area */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
            className="md:w-1/3 shrink-0"
          >
            <div className="mb-6 flex items-center gap-4">
              <span className="w-12 h-[1px] bg-gold" />
              <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-charcoal/60">
                La experiencia
              </span>
            </div>
            <h2 className="font-prompt text-4xl md:text-5xl font-medium text-foreground leading-tight tracking-tight mb-6">
              ¿Por qué elegir <br />
              <span className="font-playfair italic font-normal text-charcoal/80">Experience</span> Boat?
            </h2>
            <p className="text-base text-charcoal/70 leading-relaxed max-w-[40ch]">
              Gracias a nuestra experiencia y profundo conocimiento del mar, somos la empresa con mejores valoraciones en toda la bahía de Roses.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="md:w-3/5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 relative z-10 w-full">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.1 * idx, 
                  ease: [0.32, 0.72, 0, 1] 
                }}
                className="group flex flex-col"
              >
                <div className="double-bezel w-fit mb-8 transition-transform duration-500 group-hover:-translate-y-2">
                  <div className="double-bezel-inner w-16 h-16 flex items-center justify-center">
                    <feature.icon className="w-7 h-7 text-navy" weight="light" />
                  </div>
                </div>
                <h3 className="font-prompt text-xl font-medium text-foreground mb-3 tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-charcoal/60 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
