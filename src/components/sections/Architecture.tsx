"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";

interface Principle {
  number: string;
  title: string;
  description: string;
  detail: string;
}

const principles: Principle[] = [
  {
    number: "01",
    title: "Light as Material",
    description:
      "Every aperture is mathematically aligned to harvest low Nordic sun angles throughout winter, reflecting warmth deep into living spaces.",
    detail: "Triple-glazed monolithic solar glass with integrated thermal break profiles.",
  },
  {
    number: "02",
    title: "Raw Tactility",
    description:
      "Honed Gotland limestone, untreated brass hardware, and end-grain smoked oak floors cultivate patina rather than aging over decades.",
    detail: "Locally sourced quarried stone paired with FSC-certified Nordic timber.",
  },
  {
    number: "03",
    title: "Passive Thermal Mass",
    description:
      "Exposed aggregate walls regulate diurnal temperature swings, lowering energy overheads while creating profound interior stillness.",
    detail: "Geothermal floor coils combined with continuous cross-ventilation shafts.",
  },
];

export default function Architecture() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const togglePrinciple = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="architecture" className="py-28 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto border-t border-[#D8D3CA]">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-[#6E6D6B] mb-3 block">
            02 / Philosophy
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl uppercase tracking-wider text-[#222326]">
            Architectural Essence
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#6E6D6B] max-w-md uppercase tracking-wider leading-relaxed">
          Structures designed not to dominate the landscape, but to dissolve into the coastal pine and limestone shelves.
        </p>
      </div>

      {/* Editorial Grid: Visual Showcase + Interactive Principles */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Visual Composition */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#EFECE6] shadow-sm">
            <Image
              src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80"
              alt="Architectural detailing of timber and concrete"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center"
            />
            {/* Subtle inset vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#222326]/40 via-transparent to-transparent" />
            
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-[#F7F6F2]">
              <span className="text-[11px] uppercase tracking-[0.25em] font-medium">Detail 04 — Joinery</span>
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#D8D3CA]/80">Gotland Project</span>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-3 gap-4 p-5 rounded-xl bg-[#EFECE6] border border-[#D8D3CA]/60 text-center">
            <div>
              <span className="block font-serif text-xl sm:text-2xl text-[#222326]">A+</span>
              <span className="text-[11px] uppercase tracking-widest text-[#6E6D6B]">Efficiency</span>
            </div>
            <div className="border-x border-[#D8D3CA]">
              <span className="block font-serif text-xl sm:text-2xl text-[#222326]">100%</span>
              <span className="text-[11px] uppercase tracking-widest text-[#6E6D6B]">Renewable</span>
            </div>
            <div>
              <span className="block font-serif text-xl sm:text-2xl text-[#222326]">500y</span>
              <span className="text-[11px] uppercase tracking-widest text-[#6E6D6B]">Horizon</span>
            </div>
          </div>
        </div>

        {/* Right Column: Architectural Principles Accordion */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-[#D8D3CA]">
          {principles.map((item, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <div key={item.number} className="py-6 first:pt-0 last:pb-0">
                <h3 className="font-serif text-2xl sm:text-3xl uppercase tracking-wider text-[#222326]">
                  <button
                    type="button"
                    onClick={() => togglePrinciple(index)}
                    aria-expanded={isExpanded}
                    aria-controls={`principle-panel-${item.number}`}
                    className="w-full flex items-start justify-between text-left group gap-4 cursor-pointer uppercase tracking-wider"
                  >
                    <span className="flex items-baseline gap-6">
                      <span className="text-xs font-sans text-[#6E6D6B] tracking-widest">
                        {item.number}
                      </span>
                      <span className="group-hover:text-[#6E6D6B] transition-colors">
                        {item.title}
                      </span>
                    </span>

                    <span aria-hidden="true" className="p-1 rounded-full border border-[#D8D3CA] text-[#222326] group-hover:bg-[#222326] group-hover:text-[#F7F6F2] transition-colors">
                      {isExpanded ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`principle-panel-${item.number}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden pl-10 md:pl-12 pr-4 pt-4"
                    >
                      <p className="text-sm text-[#6E6D6B] leading-relaxed mb-4">
                        {item.description}
                      </p>
                      <div className="inline-block text-[11px] uppercase tracking-widest text-[#222326] bg-[#EFECE6] px-3 py-1.5 rounded-md border border-[#D8D3CA]/60">
                        {item.detail}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}