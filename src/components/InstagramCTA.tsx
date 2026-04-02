"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, InstagramLogo } from "@phosphor-icons/react";

export default function InstagramCTA() {
  return (
    <section className="relative py-24 md:py-32 bg-white dark:bg-[#0A101C] overflow-hidden border-t border-black/5 dark:border-white/5">
      <div className="w-full max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="double-bezel w-full">
          <div className="double-bezel-inner relative overflow-hidden bg-offwhite dark:bg-[#050A15] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
            
            {/* Text Content */}
            <div className="lg:w-1/2 flex flex-col items-start z-10">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <InstagramLogo className="w-6 h-6 text-gold" weight="fill" />
                  <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-charcoal/60 dark:text-white/60">
                    Social
                  </span>
                </div>
                
                <h2 className="font-prompt text-4xl md:text-5xl lg:text-6xl font-medium text-foreground tracking-tight mb-6">
                  Síguenos en <br />
                  <span className="text-navy dark:text-gold italic font-playfair font-normal">Instagram</span>
                </h2>
                
                <p className="text-charcoal/70 dark:text-white/70 text-lg leading-relaxed mb-10 max-w-md text-balance">
                  Explora nuestras actividades y conéctate con nosotros. Disfruta de contenido exclusivo, rutas secretas y comparte tus aventuras en el mar etiquetándonos.
                </p>

                <a 
                  href="https://www.instagram.com/experience.boat/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group inline-flex items-center rounded-full bg-navy text-white dark:bg-white dark:text-navy px-8 py-4 font-semibold text-sm tracking-wide transition-transform duration-300 active:scale-[0.98]"
                >
                  <span className="mr-4">Explora nuestro perfil</span>
                  <div className="w-8 h-8 rounded-full bg-white/20 dark:bg-black/10 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-1">
                    <ArrowRight weight="bold" className="w-4 h-4" />
                  </div>
                </a>
              </motion.div>
            </div>

            {/* Visual Collage Component */}
            <div className="lg:w-1/2 w-full relative h-[400px] sm:h-[500px]">
              <motion.div
                initial={{ opacity: 0, rotate: -5, y: 50 }}
                whileInView={{ opacity: 1, rotate: -2, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.32, 0.72, 0, 1] }}
                className="absolute top-0 right-10 w-[60%] h-[70%] z-20 rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-[#0A101C]"
              >
                <div className="w-full h-full relative group">
                  <Image src="/1.png" alt="Instagram post" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, rotate: 5, x: 50 }}
                whileInView={{ opacity: 1, rotate: 4, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, delay: 0.2, ease: [0.32, 0.72, 0, 1] }}
                className="absolute bottom-0 left-0 w-[55%] h-[65%] z-10 rounded-2xl overflow-hidden shadow-xl border-4 border-white dark:border-[#0A101C]"
              >
                <div className="w-full h-full relative group">
                  <Image src="/2.png" alt="Instagram post" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.4, type: "spring", bounce: 0.4 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gold rounded-full flex items-center justify-center z-30 shadow-lg text-navy-dark"
              >
                <InstagramLogo weight="fill" className="w-8 h-8" />
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
