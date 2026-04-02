"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRightIcon, AnchorIcon } from "@phosphor-icons/react";

const TOTAL_FRAMES = 76;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [frames, setFrames] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);
  const isLoaded = imagesLoaded === TOTAL_FRAMES;

  // Carga previa de la secuencia de imágenes estáticas (Apple-style verdadero).
  // Zero lag garantizado, ya no hay procesamiento de VRAM o decodificadores de video.
  useEffect(() => {
    const loadedFrames: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      // Aseguramos que el index tenga 3 dígitos (001, 002, 010, etc.)
      const paddedIndex = i.toString().padStart(3, "0");
      img.src = `/frames/frame_${paddedIndex}.jpg`;
      img.onload = () => {
        loadedCount++;
        setImagesLoaded(loadedCount);
      };
      loadedFrames.push(img);
    }
    setFrames(loadedFrames);
  }, []);

  // Muelle Framer Motion sumamente suavizado para que la inercia sea fotográfica
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 40, 
    damping: 15,
    restDelta: 0.001
  });

  // Pintar el fotograma activo en el Canvas
  useEffect(() => {
    if (!isLoaded || frames.length === 0) return;

    let animationFrameId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });

    // Lógica para modo "object-cover" en canvas
    const drawCover = (img: HTMLImageElement) => {
      if (!ctx || !img.complete) return;
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;
      let renderW, renderH, x, y;

      if (imgRatio > canvasRatio) {
        renderH = canvas.height;
        renderW = img.width * (canvas.height / img.height);
        x = (canvas.width - renderW) / 2;
        y = 0;
      } else {
        renderW = canvas.width;
        renderH = img.height * (canvas.width / img.width);
        x = 0;
        y = (canvas.height - renderH) / 2;
      }
      ctx.drawImage(img, x, y, renderW, renderH);
    };

    const renderLoop = () => {
      const progress = smoothProgress.get();
      // Nos aseguramos de mantenernos en el array [0, TOTAL_FRAMES - 1]
      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.floor(progress * (TOTAL_FRAMES - 1)))
      );

      const frame = frames[frameIndex];
      // Pequeña optimización: no re-dibujar si el frame es el mismo... aunque a 60fps no penaliza un simple drawImage
      if (frame) {
        drawCover(frame);
      }
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    const handleResize = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Init size de pantalla completa
    animationFrameId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [frames, isLoaded, smoothProgress]);

  return (
    <section ref={sectionRef} className="relative h-[250dvh]">
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-navy-dark">

        {/* ── SECUENCIA DE IMÁGENES ESTÁTICAS ── */}
        <div className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover scale-[1.05]"
          />
        </div>

        {/* Loader ultra-rápido de imágenes */}
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-navy-dark z-0">
            <div className="flex flex-col items-center gap-4">
              <AnchorIcon className="w-8 h-8 text-gold animate-pulse" />
              <div className="text-white/50 text-xs tracking-[0.2em] uppercase">
                Renderizando fotogramas... {Math.round((imagesLoaded / TOTAL_FRAMES) * 100)}%
              </div>
            </div>
          </div>
        )}

        {/* ── OVERLAYS EXACTOS AL DISEÑO ANTERIOR ── */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#102D5E]/90 via-[#102D5E]/60 to-[#102D5E]/20" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0a1e3d] to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_40%,_rgba(10,30,61,0.4)_100%)]" />

        {/* ── CONTENIDO — completamente estático durante el scroll ── */}
        <div className="relative z-10 w-full h-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col justify-center pt-20 md:pt-28">
          <div className="flex flex-col md:w-[70%] lg:w-[54%]">

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.15, ease: [0.32, 0.72, 0, 1] }}
              className="font-prompt text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5rem] font-medium leading-[1.05] tracking-tight text-white mb-3 md:mb-5 text-balance"
            >
              Libertad{" "}
              <span className="text-[#FFC675] italic font-playfair font-normal">
                absoluta
              </span>{" "}
              en el mar.
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.32, 0.72, 0, 1] }}
              className="text-sm md:text-base lg:text-lg text-white/70 max-w-[45ch] leading-snug md:leading-relaxed mb-6 md:mb-8 text-balance"
            >
              Alquilar un barco en Roses nunca ha sido tan elegante y sencillo.
              Descubre el Cap de Creus y la Costa Brava con nuestra flota
              premium, con o sin titulación.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.45, ease: [0.32, 0.72, 0, 1] }}
              className="flex flex-wrap items-center gap-3 md:gap-5"
            >
              <button className="group relative z-20">
                <div className="flex items-center rounded-full bg-[#FFC675] text-[#102D5E] px-5 py-2.5 md:px-7 md:py-3.5 font-semibold text-[13px] md:text-[15px] tracking-wide transition-transform duration-300 active:scale-[0.98] hover:scale-[1.02]">
                  <span>Explorar flota</span>
                  <div className="ml-3 md:ml-4 w-7 h-7 md:w-9 md:h-9 rounded-full bg-black/10 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-[1px] group-hover:scale-105">
                    <ArrowUpRightIcon className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#102D5E]" />
                  </div>
                </div>
              </button>

              {/* Social proof */}
              <div className="flex items-center gap-2.5 md:gap-4 mt-1 md:mt-0 relative z-20">
                <div className="flex -space-x-2.5 md:-space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-7 h-7 md:w-9 md:h-9 rounded-full border-2 border-[#102D5E] bg-white/20 overflow-hidden backdrop-blur-sm"
                    />
                  ))}
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1 text-[#FFC675]">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <svg key={i} className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-white/60 text-[9px] md:text-[11px] font-medium uppercase tracking-wider mt-0.5">
                    150+ Reseñas 5 Estrellas
                  </span>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Scroll hint posicionado absolutamente a la DERECHA para no chocar con el botón */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-6 md:bottom-12 right-6 md:right-12 hidden md:flex items-center gap-4 z-0 origin-bottom-right"
          >
            <span className="text-white/40 text-[10px] md:text-xs tracking-[0.2em] uppercase whitespace-nowrap">
              Desliza
            </span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent via-white/40 to-white/10" />
          </motion.div>
          {/* Scroll hint Móvil (Abajo a la derecha, sutil) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-5 right-6 md:hidden flex items-center gap-2 z-0"
          >
            <span className="text-white/40 text-[10px] tracking-[0.2em] uppercase">
              Scroll
            </span>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
