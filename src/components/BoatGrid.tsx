"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Users, Gauge, ArrowUpRight, Anchor } from "@phosphor-icons/react";

const boats = [
  {
    id: "spirit",
    name: "Spirit of the Sea",
    length: "6,75 m",
    capacity: "12 personas",
    hp: "150 hp",
    licensed: true,
    href: "/spirit-of-the-sea",
    image: "https://picsum.photos/seed/spirit/800/600",
    className: "md:col-span-2 md:row-span-2", // Bento main card
  },
  {
    id: "kiwi",
    name: "Orange Kiwi",
    length: "6,50 m",
    capacity: "11 personas",
    hp: "140 hp",
    licensed: true,
    href: "/orange-kiwi-meadline",
    image: "https://picsum.photos/seed/kiwi/800/600",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    id: "compass",
    name: "Compass 160 SC",
    length: "4,50 m",
    capacity: "6 personas",
    hp: "15 hp",
    licensed: false,
    href: "/marine-breeze-compass-160-sc",
    image: "https://picsum.photos/seed/compass/800/600",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    id: "remus",
    name: "Remus 450",
    length: "4,50 m",
    capacity: "6 personas",
    hp: "15 hp",
    licensed: false,
    href: "/remus-450",
    image: "https://picsum.photos/seed/remus/800/600",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    id: "dream",
    name: "Dream Line 430",
    length: "4,30 m",
    capacity: "4 personas",
    hp: "15 hp",
    licensed: false,
    href: "/dream-line-430",
    image: "https://picsum.photos/seed/dream/800/600",
    className: "md:col-span-2 md:row-span-1 lg:col-span-1 lg:row-span-1",
  },
];

export default function BoatGrid() {
  return (
    <section className="relative py-24 md:py-32 bg-background">
      <div className="w-full max-w-[1400px] mx-auto px-4 md:px-6 flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center mb-16 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="w-8 h-[1px] bg-gold" />
            <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-charcoal/60">
              Nuestra Flota
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="font-prompt text-4xl md:text-5xl font-medium text-foreground tracking-tight mb-6"
          >
            Explora la Costa Brava <br/>
            <span className="font-playfair italic font-normal text-charcoal/80">con estilo único</span>
          </motion.h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 w-full auto-rows-[350px]">
          {boats.map((boat, idx) => (
            <motion.div
              key={boat.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.32, 0.72, 0, 1] }}
              className={`group relative outline outline-1 outline-black/5 dark:outline-white/5 rounded-[2rem] overflow-hidden bg-white dark:bg-[#0A101C] ${boat.className}`}
            >
              <Link href={boat.href} className="block w-full h-full">
                {/* Image */}
                <div className="absolute inset-0 w-full h-full">
                  <Image
                    src={boat.image}
                    alt={boat.name}
                    fill
                    className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                </div>

                {/* Badges */}
                <div className="absolute top-6 left-6 flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                    boat.licensed ? "bg-white text-navy-dark" : "bg-gold text-navy-dark"
                  }`}>
                    {boat.licensed ? "Con Licencia" : "Sin Licencia"}
                  </span>
                </div>

                <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <ArrowUpRight className="w-5 h-5 text-white" weight="bold" />
                </div>

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col">
                  <h3 className="font-prompt text-2xl md:text-3xl font-medium text-white mb-4 tracking-tight">
                    {boat.name}
                  </h3>
                  
                  {/* Specs row */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-white/80 text-sm">
                    <div className="flex items-center gap-1.5">
                      <Anchor className="w-4 h-4 text-gold" />
                      <span>{boat.length}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-gold" />
                      <span>{boat.capacity}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Gauge className="w-4 h-4 text-gold" />
                      <span>{boat.hp}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Global CTA */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.4 }}
           className="mt-16"
        >
          <Link href="/barcos" className="group block double-bezel w-fit">
            <div className="double-bezel-inner flex items-center px-8 py-4 bg-white dark:bg-[#0A101C] transition-colors duration-300 group-hover:bg-gold">
              <span className="font-prompt text-sm font-semibold tracking-wide uppercase transition-colors duration-300 group-hover:text-navy-dark">
                Ver catálogo completo
              </span>
              <ArrowUpRight className="ml-3 w-4 h-4 transition-transform duration-300 group-hover:text-navy-dark group-hover:translate-x-1" weight="bold" />
            </div>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
