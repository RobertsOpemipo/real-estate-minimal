"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Compass, Shield, Wind } from "lucide-react";

interface AmenityExperience {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  specs: string[];
}

const experiences: AmenityExperience[] = [
  {
    id: "wellness",
    title: "Nordic Hydrotherapy",
    subtitle: "Private Thermal Circuit",
    description:
      "Subterranean Finnish smoke saunas, cedar cold plunge baths, and heated outdoor mineral pools carved directly into native granite.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    specs: ["Sub-zero Cedar Plunge", "Geothermal Mineral Pool", "Dry & Steam Suites"],
  },
  {
    id: "cellar",
    title: "Sommelier Vaults",
    subtitle: "Precision Climate Control",
    description:
      "Vibration-damped subterranean vaults lined with porous volcanic stone, maintaining an unyielding 13°C and 70% ambient humidity.",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80",
    specs: ["1,200 Bottle Capacity", "Tasting Salon", "Biometric Vault Locks"],
  },
  {
    id: "concierge",
    title: "Aviation & Maritime",
    subtitle: "Direct Transit Corridors",
    description:
      "Private deep-water berths accommodating craft up to 35 meters, paired with licensed on-site helipad charters to major hubs.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    specs: ["Private Deep-Water Pier", "Helipad Runway Access", "Charter Chauffeur"],
  },
  {
    id: "security",
    title: "Autonomous Enclave",
    subtitle: "Discreet Invisible Security",
    description:
      "Subtle biometric perimeters, off-grid backup battery banks, and fiber-optic communication tunnels ensure uninterrupted serenity.",
    image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80",
    specs: ["Sub-surface Perimeters", "Solar & Battery Redundancy", "Dedicated Concierge Team"],
  },
];

const features = [
  {
    icon: Wind,
    title: "Filtered Microclimate",
    desc: "Hospital-grade HEPA 14 ventilation with passive carbon filtration across every room.",
  },
  {
    icon: Compass,
    title: "Equinox Siting",
    desc: "Every villa's footprint is oriented to maximize ambient daylight throughout changing seasons.",
  },
  {
    icon: Shield,
    title: "Acoustic Silence",
    desc: "Triple-layer sound decoupling isolates external maritime winds under 18 decibels.",
  },
  {
    icon: Sparkles,
    title: "Smart Automations",
    desc: "Invisible tactile switches modulate motorized shading and circadian ambient glow.",
  },
];

export default function Amenities() {
  const [selectedId, setSelectedId] = useState<string>(experiences[0].id);
  const activeExperience = experiences.find((e) => e.id === selectedId) || experiences[0];

  return (
    <section id="amenities" className="py-28 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto border-t border-[#D8D3CA]">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-[#6E6D6B] mb-3 block">
            03 / Living Standard
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl uppercase tracking-wider text-[#222326]">
            Curated Amenities
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#6E6D6B] max-w-md uppercase tracking-wider leading-relaxed">
          Subtle luxury realized through effortless infrastructure, deep-nature immersion, and uncompromising privacy.
        </p>
      </div>

      {/* Main Interactive Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Interactive Selector List */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {experiences.map((item) => {
            const isActive = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-pressed={isActive}
                className={`group relative text-left p-6 rounded-2xl transition-all duration-300 border cursor-pointer ${
                  isActive
                    ? "bg-[#EFECE6] border-[#D8D3CA] shadow-sm"
                    : "bg-transparent border-transparent hover:bg-[#EFECE6]/50"
                }`}
              >
                <span className="flex items-center justify-between mb-1">
                  <span className="text-[11px] uppercase tracking-[0.25em] text-[#6E6D6B]">
                    {item.subtitle}
                  </span>
                  {isActive && (
                    <motion.span
                      aria-hidden="true"
                      layoutId="activeDot"
                      className="w-1.5 h-1.5 rounded-full bg-[#222326]"
                    />
                  )}
                </span>
                <span className="block font-serif text-xl sm:text-2xl uppercase tracking-wider text-[#222326] mb-2">
                  {item.title}
                </span>
                <span className="block text-xs text-[#6E6D6B] leading-relaxed line-clamp-2">
                  {item.description}
                </span>

                {/* Expanded specs shown for the selected item */}
                <AnimatePresence>
                  {isActive && (
                    <motion.span
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 overflow-hidden border-t border-[#D8D3CA]/70 flex flex-wrap gap-2"
                    >
                      {item.specs.map((spec) => (
                        <span
                          key={spec}
                          className="text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#F7F6F2] text-[#222326] border border-[#D8D3CA]/50"
                        >
                          {spec}
                        </span>
                      ))}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>

        {/* Right Column: Dynamic Image Switcher */}
        <div className="lg:col-span-7">
          <div
            aria-live="polite"
            className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#EFECE6] shadow-sm"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeExperience.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={activeExperience.image}
                  alt={activeExperience.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222326]/60 via-transparent to-transparent" />
                
                {/* Overlay Badge */}
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-[#F7F6F2]">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.3em] text-[#D8D3CA]/80 block mb-1">
                      {activeExperience.subtitle}
                    </span>
                    <p className="font-serif text-2xl uppercase tracking-wider">
                      {activeExperience.title}
                    </p>
                  </div>
                  <span className="text-xs font-sans uppercase tracking-widest px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/20">
                    Illustrative
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Secondary Feature Row: Subtle Micro-Specs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 pt-16 border-t border-[#D8D3CA]">
        {features.map((feat) => {
          const Icon = feat.icon;
          return (
            <div key={feat.title} className="flex flex-col gap-3">
              <div className="w-9 h-9 rounded-full bg-[#EFECE6] border border-[#D8D3CA] flex items-center justify-center text-[#222326]">
                <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h4 className="font-serif text-lg uppercase tracking-wider text-[#222326]">
                {feat.title}
              </h4>
              <p className="text-xs text-[#6E6D6B] leading-relaxed">
                {feat.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}