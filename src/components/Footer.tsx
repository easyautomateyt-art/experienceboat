"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#02050A] text-white pt-24 border-t border-white/5">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 pb-16">
          
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col">
            <div className="relative w-40 h-16 mb-8 opacity-90 hover:opacity-100 transition-opacity">
              <Image
                src="https://experienceboat.es/wp-content/uploads/2024/06/Logo.png"
                alt="Experience Boat Logo"
                fill
                className="object-contain object-left"
              />
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-12">
              Disfruta de experiencias náuticas únicas en Roses a nuestro lado. Te ofrecemos una aventura en cada recorrido. Navega con nosotros y descubre lo mejor del mar.
            </p>
            <div className="flex items-center gap-6">
              <a href="https://www.instagram.com/experience.boat" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-gold transition-colors text-sm font-medium tracking-wide uppercase">
                Instagram
              </a>
            </div>
          </div>

          {/* Links Cols */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h4 className="text-white font-prompt font-medium mb-2 tracking-wide">Empresa</h4>
            <Link href="/" className="text-white/50 hover:text-white transition-colors text-sm">Inicio</Link>
            <Link href="/sobre-nosotros" className="text-white/50 hover:text-white transition-colors text-sm">Sobre nosotros</Link>
            <Link href="/blog" className="text-white/50 hover:text-white transition-colors text-sm">Blog</Link>
            <Link href="/contacto" className="text-white/50 hover:text-white transition-colors text-sm">Contacto</Link>
          </div>

          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="text-white font-prompt font-medium mb-2 tracking-wide">Servicios</h4>
            <Link href="/barco-en-roses/alquiler-de-barco-en-roses/alquiler-de-barcos-con-licencia" className="text-white/50 hover:text-white transition-colors text-sm">Con licencia</Link>
            <Link href="/barco-en-roses/alquiler-de-barco-en-roses/alquiler-de-barcos-sin-licencia" className="text-white/50 hover:text-white transition-colors text-sm">Sin licencia</Link>
            <Link href="/barco-en-roses/excursiones-en-barco-en-roses" className="text-white/50 hover:text-white transition-colors text-sm">Excursiones en barco</Link>
            <Link href="/sunset-experience" className="text-white/50 hover:text-white transition-colors text-sm">Sunset experience</Link>
            <Link href="/canal-tour" className="text-white/50 hover:text-white transition-colors text-sm">Canal tour</Link>
          </div>

          <div className="md:col-span-2 flex flex-col gap-4">
            <h4 className="text-white font-prompt font-medium mb-2 tracking-wide">Legal</h4>
            <Link href="/aviso-legal" className="text-white/50 hover:text-white transition-colors text-sm">Aviso Legal</Link>
            <Link href="/politica-de-privacidad" className="text-white/50 hover:text-white transition-colors text-sm">Privacidad</Link>
            <Link href="/politica-de-cookies-ue" className="text-white/50 hover:text-white transition-colors text-sm">Cookies (UE)</Link>
            <Link href="/accesibilidad" className="text-white/50 hover:text-white transition-colors text-sm">Accesibilidad</Link>
          </div>
        </div>

        {/* Bottom Contact Bar */}
        <div className="py-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-8 text-xs text-white/40">
            <address className="not-italic">
              Av. Clot Franquest Nord, 17480 Roses, Girona
            </address>
            <span className="hidden md:block w-1 h-1 rounded-full bg-white/20" />
            <a href="tel:+34623995700" className="hover:text-white transition-colors">
              +34 623 99 57 00
            </a>
            <span className="hidden md:block w-1 h-1 rounded-full bg-white/20" />
            <a href="mailto:info@experienceboat.es" className="hover:text-white transition-colors">
              info@experienceboat.es
            </a>
          </div>
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Experience Boat. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
