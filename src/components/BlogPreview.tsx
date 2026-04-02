"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";

const blogPosts = [
  {
    title: "Ruta en barco al Cap de Creus: Un paraíso escondido",
    category: "Rutas",
    href: "/ruta-en-barco-al-cap-de-creus",
    image: "https://picsum.photos/seed/blog1/600/400",
  },
  {
    title: "Consejos para planificar la escapada perfecta de fin de semana",
    category: "Consejos",
    href: "/test",
    image: "https://picsum.photos/seed/blog2/600/400",
  },
  {
    title: "Los mejores lugares para hacer snorkel en la Costa Brava",
    category: "Actividades",
    href: "/los-mejores-lugares-para-hacer-snorkel-en-la-costa-brava",
    image: "https://picsum.photos/seed/blog3/600/400",
  },
];

export default function BlogPreview() {
  return (
    <section className="relative py-24 md:py-32 bg-background overflow-hidden">
      <div className="w-full max-w-[1400px] mx-auto px-4 md:px-6">
        
        {/* Header split */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="w-8 h-[1px] bg-gold" />
              <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-charcoal/60 dark:text-white/50">
                Diario Náutico
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="font-prompt text-4xl md:text-5xl font-medium text-foreground tracking-tight"
            >
              Últimas <span className="font-playfair italic font-normal text-charcoal/70 dark:text-white/70">historias</span>
            </motion.h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <Link 
              href="/blog" 
              className="group inline-flex items-center gap-3 text-sm font-semibold tracking-wide uppercase text-navy dark:text-gold"
            >
              Ver todos los artículos
              <div className="w-8 h-8 rounded-full bg-navy/5 dark:bg-gold/10 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight weight="bold" className="w-4 h-4" />
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
          {blogPosts.map((post, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.32, 0.72, 0, 1] }}
              className="group relative"
            >
              <Link href={post.href} className="flex flex-col h-full">
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-black/5">
                  <Image 
                    src={post.image} 
                    alt={post.title} 
                    fill 
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-[#0A101C]/90 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-navy dark:text-gold">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <h3 className="font-prompt text-xl md:text-2xl font-medium text-foreground leading-snug mb-4 group-hover:text-gold transition-colors duration-300">
                  {post.title}
                </h3>
                
                <div className="mt-auto pt-4 flex items-center gap-2 text-sm font-medium text-charcoal/60 dark:text-white/60">
                  <span className="relative overflow-hidden flex items-center gap-2">
                    Sigue leyendo 
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
