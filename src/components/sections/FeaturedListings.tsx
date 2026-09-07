"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import FloorPlanModal from "@/components/modals/FloorPlanModal";

interface Listing {
  id: string;
  title: string;
  category: "villas" | "penthouses" | "estates";
  location: string;
  area: string;
  price: string;
  image: string;
}

const listings: Listing[] = [
  {
    id: "01",
    title: "Villa Solhem",
    category: "villas",
    location: "Vaxholm, Stockholm",
    area: "540 m²",
    price: "€4,850,000",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "02",
    title: "The Glass Pavilion",
    category: "estates",
    location: "Djurgården, Stockholm",
    area: "820 m²",
    price: "€8,200,000",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "03",
    title: "Strandvägen Penthouse",
    category: "penthouses",
    location: "Östermalm, Stockholm",
    area: "340 m²",
    price: "€6,100,000",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "04",
    title: "Archipelago Retreat",
    category: "villas",
    location: "Sandhamn Island",
    area: "460 m²",
    price: "€3,900,000",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
  },
];

const categories = [
  { label: "All Residences", value: "all" },
  { label: "Villas", value: "villas" },
  { label: "Penthouses", value: "penthouses" },
  { label: "Estates", value: "estates" },
] as const;

type FilterCategory = (typeof categories)[number]["value"];

export default function FeaturedListings() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const [activeBlueprint, setActiveBlueprint] = useState<string | null>(null);

  const filteredListings = listings.filter((item) =>
    activeFilter === "all" ? true : item.category === activeFilter
  );

  return (
    <section id="residences" className="py-28 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
      {/* Section Header & Animated Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[#D8D3CA]">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-[#6E6D6B] mb-3 block">
            Selected Portfolios
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl uppercase tracking-wider text-[#222326]">
            Curated Residences
          </h2>
        </div>

        {/* Animated Filter Pill Group */}
        <div className="flex items-center gap-1 sm:gap-2 p-1 bg-[#EFECE6] rounded-full border border-[#D8D3CA]/60 overflow-x-auto">
          {categories.map((cat) => {
            const isActive = activeFilter === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setActiveFilter(cat.value)}
                data-cursor="SELECT"
                className={`relative px-4 py-2 text-xs uppercase tracking-widest transition-colors duration-200 z-10 whitespace-nowrap cursor-pointer ${
                  isActive ? "text-[#F7F6F2]" : "text-[#6E6D6B] hover:text-[#222326]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeFilterPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-[#222326] rounded-full -z-10"
                  />
                )}
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid Display */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-12"
      >
        <AnimatePresence mode="popLayout">
          {filteredListings.map((listing) => (
            <motion.article
              layout
              key={listing.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              data-cursor="PLAN"
              onClick={() => setActiveBlueprint(listing.title)}
              className="group cursor-pointer flex flex-col"
            >
              {/* Image Frame with Aspect Ratio */}
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#EFECE6]">
                <Image
                  src={listing.image}
                  alt={listing.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Subtle Hover Gradient Overlay */}
                <div className="absolute inset-0 bg-[#222326]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Hover Quick Action Badge */}
                <div className="absolute top-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-10 h-10 rounded-full bg-[#F7F6F2] text-[#222326] flex items-center justify-center shadow-md">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                {/* Listing ID Tag */}
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-[#222326]/60 backdrop-blur-sm text-[10px] uppercase tracking-widest text-[#F7F6F2] border border-white/10">
                    {listing.id}
                  </span>
                </div>
              </div>

              {/* Meta Info */}
              <div className="mt-5 flex flex-col gap-2">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-xl sm:text-2xl uppercase tracking-wider text-[#222326] group-hover:text-[#6E6D6B] transition-colors">
                    {listing.title}
                  </h3>
                  <span className="text-xs uppercase tracking-widest font-medium text-[#222326]">
                    {listing.price}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#6E6D6B]">
                  <span>{listing.location}</span>
                  <div className="flex items-center gap-3">
                    <span>{listing.area}</span>
                    <span className="text-[#D8D3CA]">•</span>
                    <span className="underline underline-offset-4 group-hover:text-[#222326] transition-colors">
                      Inspect Blueprint →
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Interactive Floor Plan Modal */}
      <FloorPlanModal
        isOpen={Boolean(activeBlueprint)}
        residenceTitle={activeBlueprint ?? ""}
        onClose={() => setActiveBlueprint(null)}
      />
    </section>
  );
}