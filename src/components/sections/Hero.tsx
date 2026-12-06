"use client";

import { motion, type Variants } from "motion/react";
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between pt-32 pb-12 px-6 md:px-12 lg:px-16 overflow-hidden">
      {/* Top Tagline & Sub-header */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-7xl mx-auto flex flex-col items-start"
      >
        <div className="overflow-hidden">
          <motion.div
            variants={fadeUpVariants}
            className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[#6E6D6B] mb-6"
          >
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#222326]/60 motion-safe:animate-pulse" />
            <span>Edition 04 / Stockholm Archipelago</span>
          </motion.div>
        </div>

        {/* Cinematic Monolithic Header */}
        <div className="overflow-hidden w-full">
          <motion.h1
            variants={fadeUpVariants}
            className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight uppercase leading-[0.9] text-[#222326]"
          >
            Sanctuary<span className="sr-only"> in Light</span>
          </motion.h1>
        </div>

        <div className="overflow-hidden w-full flex flex-col md:flex-row md:items-baseline justify-between gap-6 mt-2">
          {/* Second visual line of the heading; the full text is already in the h1 above */}
          <motion.p
            variants={fadeUpVariants}
            aria-hidden="true"
            className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight uppercase leading-[0.9] text-[#6E6D6B]"
          >
            In Light
          </motion.p>

          <motion.p
            variants={fadeUpVariants}
            className="text-xs sm:text-sm font-sans tracking-wide text-[#6E6D6B] max-w-sm leading-relaxed"
          >
            Sculpted concrete, white oak joinery, and monolithic glass designed
            in dialogue with the Baltic horizon.
          </motion.p>
        </div>
      </motion.div>

      {/* Main Architectural Visual Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
        className="relative w-full max-w-7xl mx-auto h-[48vh] sm:h-[55vh] mt-10 rounded-2xl overflow-hidden shadow-sm"
      >
        {/* Architectural Image */}
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
          alt="Minimalist Scandinavian villa with timber cladding and floor-to-ceiling glazing"
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover object-center transform scale-105 hover:scale-100 transition-transform duration-1000 ease-out"
        />

        {/* Tint overlay for contrast */}
        <div className="absolute inset-0 bg-[#222326]/10 mix-blend-multiply" />

        {/* Floating Quick Facts Badge */}
        <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-[#F7F6F2]">
          <div className="bg-[#222326]/60 backdrop-blur-md px-5 py-3 rounded-full border border-white/10 flex items-center gap-6">
            <div>
              <span className="block text-[11px] uppercase tracking-widest text-[#D8D3CA]">Scale</span>
              <span className="text-xs tracking-wider uppercase font-medium">680 m²</span>
            </div>
            <div className="h-6 w-px bg-white/20" />
            <div>
              <span className="block text-[11px] uppercase tracking-widest text-[#D8D3CA]">Site</span>
              <span className="text-xs tracking-wider uppercase font-medium">Archipelago 11</span>
            </div>
            <div className="h-6 w-px bg-white/20" />
            <div>
              <span className="block text-[11px] uppercase tracking-widest text-[#D8D3CA]">Status</span>
              <span className="text-xs tracking-wider uppercase font-medium">Private Sale</span>
            </div>
          </div>

          <a
            href="#residences"
            className="hidden sm:flex items-center gap-2 bg-[#F7F6F2] text-[#222326] px-5 py-3 rounded-full text-xs uppercase tracking-widest hover:bg-[#EFECE6] transition-colors shadow-lg"
          >
            <span>Explore Layout</span>
            <ArrowDownRight size={14} aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      {/* Hero Footnote / Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="w-full max-w-7xl mx-auto flex items-center justify-between pt-8 text-[11px] uppercase tracking-[0.2em] text-[#6E6D6B]"
      >
        <span>Architectural Integrity</span>
        <span className="motion-safe:animate-bounce">Scroll Down</span>
        <span>Est. 2026</span>
      </motion.div>
    </section>
  );
}