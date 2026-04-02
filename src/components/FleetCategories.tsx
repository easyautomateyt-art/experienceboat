"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";

const categories = [
  {
    title: "Con Permiso",
    subtitle: "Embarcaciones de alto rendimiento para navegantes experimentados.",
    href: "/barcos",
    image: "https://picsum.photos/seed/conlicencia/800/1000",
    color: "from-navy-dark/90",
  },
  {
    title: "Sin Permiso",
    subtitle: "Iníciate en la navegación sin necesidad de titulación previa.",
    href: "/barcos",
    image: "https://picsum.photos/seed/sinlicencia/800/1000",
    color: "from-[#0A0A0A]/90",
  },
];

export default function FleetCategories() {
  return (
    <section className="relative py-24 md:py-32 bg-offwhite dark:bg-[#050A15]">
      <div className="w-full max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 1,
                delay: idx * 0.15,
                ease: [0.32, 0.72, 0, 1],
              }}
              className="h-[60vh] min-h-[500px] max-h-[700px]"
            >
              <Link href={cat.href} className="group block w-full h-full">
                {/* Double Bezel Outer Shell for massive cards */}
                <div className="w-full h-full p-2 rounded-[2.5rem] bg-black/5 dark:bg-white/5 ring-1 ring-black/5 dark:ring-white/10 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[0.98]">
                  {/* Inner Core with the Image */}
                  <div className="relative w-full h-full rounded-[calc(2.5rem-0.5rem)] overflow-hidden bg-[#1A1A1A]">
                    <motion.div
                      className="absolute inset-0 w-full h-full"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 1.5, ease: [0.32, 0.72, 0, 1] }}
                    >
                      <Image
                        src={cat.image}
                        alt={`Categoría ${cat.title}`}
                        fill
                        className="object-cover"
                      />
                    </motion.div>

                    {/* Gradient Overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${cat.color} via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90`}
                    />
                    <div className="absolute inset-0 border border-white/10 rounded-[calc(2.5rem-0.5rem)] pointer-events-none" />

                    {/* Content */}
                    <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 flex flex-col justify-end items-start text-left">
                      <div className="overflow-hidden">
                        <motion.h3
                          className="font-barlow text-5xl md:text-7xl font-bold uppercase tracking-widest text-white mb-4"
                          initial={{ y: 20, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.2 + idx * 0.1, duration: 0.8 }}
                        >
                          {cat.title}
                        </motion.h3>
                      </div>
                      <p className="text-white/80 font-jakarta max-w-sm mb-8 line-clamp-2">
                        {cat.subtitle}
                      </p>
                      
                      {/* Button-in-Button CTA */}
                      <div className="inline-flex items-center rounded-full bg-white/10 backdrop-blur-md pl-6 pr-2 py-2 text-white border border-white/20 transition-all duration-300 group-hover:bg-gold group-hover:border-gold group-hover:text-navy-dark">
                        <span className="text-sm font-semibold tracking-wider uppercase mr-4">
                          Visitar catálogo
                        </span>
                        <div className="w-10 h-10 rounded-full bg-white text-navy-dark flex items-center justify-center transition-transform duration-500 group-hover:translate-x-1 group-hover:scale-105 shadow-[0_0_15px_rgba(0,0,0,0.1)]">
                          <ArrowRight weight="bold" className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
