"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import FloorPlanModal from "@/components/modals/FloorPlanModal";
import { LISTINGS, type Listing } from "@/lib/listings";

const categories = [
  { label: "All Residences", value: "all" },
  { label: "Villas", value: "villas" },
  { label: "Penthouses", value: "penthouses" },
  { label: "Estates", value: "estates" },
] as const;

type FilterCategory = (typeof categories)[number]["value"];

export default function FeaturedListings() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const [activeListing, setActiveListing] = useState<Listing | null>(null);

  const closeFloorPlan = useCallback(() => setActiveListing(null), []);

  const filteredListings = LISTINGS.filter((item) =>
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
        <div
          role="group"
          aria-label="Filter residences"
          className="flex items-center gap-1 sm:gap-2 p-1 bg-[#EFECE6] rounded-full border border-[#D8D3CA]/60 overflow-x-auto"
        >
          {categories.map((cat) => {
            const isActive = activeFilter === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => setActiveFilter(cat.value)}
                aria-pressed={isActive}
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
              className="group relative cursor-pointer flex flex-col"
            >
              {/* Image Frame with Aspect Ratio */}
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#EFECE6]">
                <Image
                  src={listing.image}
                  alt={listing.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Subtle Hover Gradient Overlay */}
                <div className="absolute inset-0 bg-[#222326]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Hover Quick Action Badge */}
                <div className="absolute top-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div aria-hidden="true" className="w-10 h-10 rounded-full bg-[#F7F6F2] text-[#222326] flex items-center justify-center shadow-md">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                {/* Listing ID Tag */}
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-[#222326]/60 backdrop-blur-sm text-[11px] uppercase tracking-widest text-[#F7F6F2] border border-white/10">
                    {listing.id}
                  </span>
                </div>
              </div>

              {/* Meta Info */}
              <div className="mt-5 flex flex-col gap-2">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-xl sm:text-2xl uppercase tracking-wider text-[#222326] group-hover:text-[#6E6D6B] transition-colors">
                    {/* The button's ::after covers the whole card, so the entire card is clickable and keyboard-focusable */}
                    <button
                      type="button"
                      onClick={() => setActiveListing(listing)}
                      aria-haspopup="dialog"
                      aria-label={`${listing.title}: inspect floor plan`}
                      className="text-left uppercase tracking-wider cursor-pointer after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[#222326]"
                    >
                      {listing.title}
                    </button>
                  </h3>
                  <span className="text-xs uppercase tracking-widest font-medium text-[#222326]">
                    {listing.price}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#6E6D6B]">
                  <span>{listing.location}</span>
                  <div className="flex items-center gap-3">
                    <span>{listing.area}</span>
                    <span aria-hidden="true" className="text-[#D8D3CA]">•</span>
                    <span aria-hidden="true" className="underline underline-offset-4 group-hover:text-[#222326] transition-colors">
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
      <FloorPlanModal listing={activeListing} onClose={closeFloorPlan} />
    </section>
  );
}