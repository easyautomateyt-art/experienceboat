"use client";

import { motion } from "framer-motion";
import { Star } from "@phosphor-icons/react";

const testimonials = [
  {
    name: "Philippe Aerts",
    date: "2024-07-17",
    text: "Super service . Je recommande",
  },
  {
    name: "Marta García",
    date: "2024-07-06",
    text: "Fenomenal!!!Max siempre atento a cualquier cosa y súper simpático.recomendado 100%",
  },
  {
    name: "Igor Piquer",
    date: "2024-07-04",
    text: "Precioso día navegando, gracias a Experience Boat por todo, el barco es una maravilla, fácil de manejar y no entraña peligro. Tomás y Max son súper majos te aconsejarán.",
  },
  {
    name: "Júlia Mari Danes",
    date: "2024-07-03",
    text: "Molta comoditat i una molt bona experiència!!!",
  },
  {
    name: "Garoa Andia",
    date: "2024-07-02",
    text: "Trato muy agradable, simpáticos y puntuales. La experiencia ha sido maravillosa y las calas muy bonitas.",
  },
  {
    name: "Nuria Juanola",
    date: "2024-06-28",
    text: "Ens hem sentit molt ben atesos. Una experiència magnífica. Segur que repetirem!!",
  },
];

export default function Testimonials() {
  // We duplicate the array to allow for a seamless infinite scroll loop
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="relative py-24 md:py-32 bg-offwhite dark:bg-[#050A15] border-t border-black/5 dark:border-white/5 overflow-hidden">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-gold/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-navy/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[1400px] mx-auto px-4 md:px-6 mb-16 flex flex-col items-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           className="flex items-center gap-3 mb-4"
        >
          <span className="w-6 h-[1px] bg-gold" />
          <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-charcoal/60 dark:text-white/50">
            Comunidad
          </span>
          <span className="w-6 h-[1px] bg-gold" />
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
          className="font-prompt text-4xl md:text-5xl font-medium text-foreground tracking-tight text-center"
        >
          ¿Qué dicen de <span className="font-playfair italic font-normal text-navy dark:text-gold">nosotros?</span>
        </motion.h2>
      </div>

      {/* Infinite Scroll Container */}
      <div className="relative w-full flex overflow-hidden">
        {/* Left Fade Overlay */}
        <div className="absolute top-0 bottom-0 left-0 w-24 md:w-64 bg-gradient-to-r from-offwhite dark:from-[#050A15] to-transparent z-10 pointer-events-none" />
        
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 40,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          }}
          className="flex whitespace-nowrap gap-6 py-4 w-max"
        >
          {duplicatedTestimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="w-[300px] md:w-[400px] shrink-0 whitespace-normal double-bezel"
            >
              <div className="double-bezel-inner p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 mb-6">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} weight="fill" className="w-4 h-4 text-gold" />
                    ))}
                  </div>
                  <p className="text-charcoal/70 dark:text-white/70 font-jakarta text-[15px] leading-relaxed line-clamp-4">
                    "{testimonial.text}"
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-navy/10 dark:bg-white/10 flex items-center justify-center font-bold text-navy dark:text-white shrink-0">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-sm text-foreground">{testimonial.name}</span>
                    <span className="text-xs text-charcoal/50 dark:text-white/40">{testimonial.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
        
        {/* Right Fade Overlay */}
        <div className="absolute top-0 bottom-0 right-0 w-24 md:w-64 bg-gradient-to-l from-offwhite dark:from-[#050A15] to-transparent z-10 pointer-events-none" />
      </div>

    </section>
  );
}
