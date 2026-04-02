"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";

const links = [
  { name: "Inicio", href: "/" },
  { name: "Barcos", href: "/barcos" },
  { name: "Sunset experience", href: "/sunset-experience" },
  { name: "Canal tour", href: "/canal-tour" },
  { name: "Sobre nosotros", href: "/sobre-nosotros" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-6 pointer-events-none"
      >
        <div
          className={`pointer-events-auto flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            scrolled
              ? "w-[90%] md:w-max bg-white/70 dark:bg-[#050A15]/70 backdrop-blur-xl shadow-[0_8px_32px_-8px_rgba(0,0,0,0.1)] py-2 px-4 rounded-full border border-white/20 dark:border-white/10"
              : "w-full max-w-[1400px] py-4 px-6 md:px-12 bg-transparent"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="relative z-[60] flex items-center gap-2 group">
            <div className="relative w-32 h-12 transition-transform duration-500 group-hover:scale-105">
              <Image
                src="https://experienceboat.es/wp-content/uploads/2024/06/Logo.png"
                alt="Experience Boat Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 mx-8">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-gold ${
                  scrolled ? "text-charcoal dark:text-offwhite/90" : "text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/reservas" className="group relative">
              <div className="flex items-center rounded-full bg-gold text-navy-dark px-6 py-3 font-semibold text-sm tracking-wide transition-transform duration-300 active:scale-[0.98]">
                <span>Reservar</span>
                <div className="ml-3 w-8 h-8 rounded-full bg-black/10 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-[1px] group-hover:scale-105">
                  <ArrowUpRight weight="bold" className="w-4 h-4 text-navy-dark" />
                </div>
              </div>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative z-[60] flex flex-col items-end justify-center w-12 h-12 rounded-full bg-black/5 dark:bg-white/5 backdrop-blur-md"
            aria-label="Toggle Menu"
          >
            <div className="flex flex-col justify-between w-5 h-[14px] mx-auto overflow-hidden">
              <span
                className={`h-[2px] w-full bg-current transition-transform duration-500 origin-left ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isOpen ? "rotate-45 translate-x-[2px]" : ""
                } ${scrolled || isOpen ? "text-foreground" : "text-white"}`}
              />
              <span
                className={`h-[2px] w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isOpen ? "translate-x-full opacity-0" : ""
                } ${scrolled || isOpen ? "text-foreground" : "text-white"}`}
              />
              <span
                className={`h-[2px] w-full bg-current transition-transform duration-500 origin-left ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isOpen ? "-rotate-45 translate-x-[2px]" : ""
                } ${scrolled || isOpen ? "text-foreground" : "text-white"}`}
              />
            </div>
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-40 bg-white/95 dark:bg-[#050A15]/95 backdrop-blur-3xl flex flex-col justify-center px-12"
          >
            <nav className="flex flex-col gap-6">
              {links.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.1 + i * 0.05,
                    ease: [0.32, 0.72, 0, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-4xl sm:text-5xl font-prompt font-medium text-foreground hover:text-gold transition-colors inline-block"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{
                  duration: 0.6,
                  delay: 0.1 + links.length * 0.05,
                  ease: [0.32, 0.72, 0, 1],
                }}
                className="mt-8"
              >
                <Link
                  href="/reservas"
                  onClick={() => setIsOpen(false)}
                  className="group inline-flex items-center rounded-full bg-gold text-navy-dark px-8 py-4 font-prompt font-semibold text-xl tracking-wide transition-transform duration-300 active:scale-[0.98]"
                >
                  <span>Reservar ahora</span>
                  <div className="ml-4 w-10 h-10 rounded-full bg-black/10 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-[1px] group-hover:scale-105">
                    <ArrowUpRight weight="bold" className="w-5 h-5 text-navy-dark" />
                  </div>
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
