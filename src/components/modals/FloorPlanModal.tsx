"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Compass, Maximize2 } from "lucide-react";

interface FloorPlanProps {
  isOpen: boolean;
  onClose: () => void;
  residenceTitle?: string;
}

interface RoomHotspot {
  id: string;
  name: string;
  area: string;
  ceiling: string;
  notes: string;
  top: string;
  left: string;
}

const levelData: Record<"ground" | "upper", RoomHotspot[]> = {
  ground: [
    {
      id: "living",
      name: "Great Hall & Sunken Salon",
      area: "96 m²",
      ceiling: "4.2 m",
      notes: "Honed Gotland limestone flooring with recessed perimeter solar glazing.",
      top: "42%",
      left: "32%",
    },
    {
      id: "kitchen",
      name: "Culinary Studio & Scullery",
      area: "48 m²",
      ceiling: "3.2 m",
      notes: "Smoked oak cabinetry and monolithic quartzite kitchen island.",
      top: "28%",
      left: "68%",
    },
    {
      id: "terrace",
      name: "Cantilevered Coastal Terrace",
      area: "115 m²",
      ceiling: "Open Air",
      notes: "Integrated bio-ethanol linear burner with frameless glass wind-guards.",
      top: "74%",
      left: "50%",
    },
  ],
  upper: [
    {
      id: "master",
      name: "Primary Bedroom Suite",
      area: "62 m²",
      ceiling: "3.4 m",
      notes: "East-facing equinox framing with private dressing gallery and ensuite.",
      top: "36%",
      left: "35%",
    },
    {
      id: "observatory",
      name: "Study & Stargazing Gallery",
      area: "34 m²",
      ceiling: "3.2 m",
      notes: "Acoustically damped timber slat ceilings and motorized solar skylights.",
      top: "48%",
      left: "66%",
    },
  ],
};

export default function FloorPlanModal({
  isOpen,
  onClose,
  residenceTitle = "Villa Solhem",
}: FloorPlanProps) {
  const [level, setLevel] = useState<"ground" | "upper">("ground");
  const [activeHotspot, setActiveHotspot] = useState<RoomHotspot | null>(levelData.ground[0]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#222326]/70 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-5xl bg-[#F7F6F2] rounded-2xl border border-[#D8D3CA] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#D8D3CA]">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#6E6D6B] block mb-1">
                  Architectural Blueprint
                </span>
                <h3 className="font-serif text-xl sm:text-2xl uppercase tracking-wider text-[#222326]">
                  {residenceTitle}
                </h3>
              </div>

              {/* Level Switcher & Close */}
              <div className="flex items-center gap-4">
                <div className="flex bg-[#EFECE6] p-1 rounded-full border border-[#D8D3CA]/80">
                  <button
                    onClick={() => {
                      setLevel("ground");
                      setActiveHotspot(levelData.ground[0]);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs uppercase tracking-wider transition-colors ${
                      level === "ground"
                        ? "bg-[#222326] text-[#F7F6F2]"
                        : "text-[#6E6D6B] hover:text-[#222326]"
                    }`}
                  >
                    Level 01
                  </button>
                  <button
                    onClick={() => {
                      setLevel("upper");
                      setActiveHotspot(levelData.upper[0]);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs uppercase tracking-wider transition-colors ${
                      level === "upper"
                        ? "bg-[#222326] text-[#F7F6F2]"
                        : "text-[#6E6D6B] hover:text-[#222326]"
                    }`}
                  >
                    Level 02
                  </button>
                </div>

                <button
                  onClick={onClose}
                  aria-label="Close Blueprint"
                  className="p-2 rounded-full border border-[#D8D3CA] hover:bg-[#EFECE6] transition-colors"
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Main Interactive Canvas */}
            <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto">
              {/* Floor Plan Diagram Canvas */}
              <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between relative min-h-[380px] sm:min-h-[460px] bg-[#EFECE6]/40 border-b lg:border-b-0 lg:border-r border-[#D8D3CA]">
                {/* Compass & Scale indicators */}
                <div className="flex items-center justify-between text-[#6E6D6B] text-[10px] uppercase tracking-widest">
                  <span className="flex items-center gap-1.5">
                    <Compass size={14} /> True North 18° E
                  </span>
                  <span>Scale 1:100</span>
                </div>

                {/* Vector Blueprint Drawing */}
                <div className="relative w-full aspect-[4/3] max-w-lg mx-auto flex items-center justify-center">
                  <svg
                    viewBox="0 0 600 450"
                    className="w-full h-full stroke-[#222326]/70 fill-transparent"
                    strokeWidth="1.5"
                  >
                    {/* Outer structural envelope */}
                    <rect x="50" y="40" width="500" height="360" rx="4" strokeDasharray="4 4" className="stroke-[#D8D3CA]" />
                    <rect x="70" y="60" width="460" height="320" strokeWidth="2.5" />
                    
                    {/* Architectural Room Partitions */}
                    <line x1="70" y1="200" x2="360" y2="200" />
                    <line x1="360" y1="60" x2="360" y2="380" />
                    <line x1="360" y1="260" x2="530" y2="260" />
                    
                    {/* Door swings */}
                    <path d="M 360 200 A 40 40 0 0 1 320 240" strokeWidth="1" strokeDasharray="2 2" />
                    <path d="M 360 140 A 40 40 0 0 0 320 100" strokeWidth="1" strokeDasharray="2 2" />
                    
                    {/* Dimension lines */}
                    <line x1="70" y1="415" x2="530" y2="415" strokeWidth="1" className="stroke-[#6E6D6B]/50" />
                    <text x="300" y="432" textAnchor="middle" className="text-[11px] fill-[#6E6D6B] font-mono">22.40 m</text>
                  </svg>

                  {/* Hotspots */}
                  {levelData[level].map((hotspot) => {
                    const isSelected = activeHotspot?.id === hotspot.id;
                    return (
                      <button
                        key={hotspot.id}
                        onClick={() => setActiveHotspot(hotspot)}
                        style={{ top: hotspot.top, left: hotspot.left }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-10"
                      >
                        <span
                          className={`relative flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 ${
                            isSelected
                              ? "bg-[#222326] text-[#F7F6F2] scale-110 shadow-lg ring-4 ring-[#222326]/20"
                              : "bg-[#F7F6F2] text-[#222326] border border-[#D8D3CA] hover:scale-105"
                          }`}
                        >
                          <Maximize2 size={12} />
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="text-[10px] uppercase tracking-widest text-[#6E6D6B] text-center pt-2">
                  Select pin markers to inspect spatial specifications
                </div>
              </div>

              {/* Right Detail Pane */}
              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-[#F7F6F2]">
                <AnimatePresence mode="wait">
                  {activeHotspot && (
                    <motion.div
                      key={activeHotspot.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col gap-6"
                    >
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.25em] text-[#6E6D6B] block mb-2">
                          Zone Details
                        </span>
                        <h4 className="font-serif text-2xl uppercase tracking-wider text-[#222326] leading-snug">
                          {activeHotspot.name}
                        </h4>
                      </div>

                      <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#D8D3CA]/80">
                        <div>
                          <span className="text-[9px] uppercase tracking-widest text-[#6E6D6B] block mb-1">
                            Internal Area
                          </span>
                          <span className="font-mono text-base font-medium text-[#222326]">
                            {activeHotspot.area}
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase tracking-widest text-[#6E6D6B] block mb-1">
                            Ceiling Clearance
                          </span>
                          <span className="font-mono text-base font-medium text-[#222326]">
                            {activeHotspot.ceiling}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-[#6E6D6B] leading-relaxed">
                        {activeHotspot.notes}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-8 border-t border-[#D8D3CA]/60">
                  <a
                    href="#inquiries"
                    onClick={onClose}
                    className="w-full block py-3 text-center rounded-full bg-[#222326] text-[#F7F6F2] text-xs uppercase tracking-widest hover:bg-[#6E6D6B] transition-colors"
                  >
                    Request Full CAD & Dossier
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}