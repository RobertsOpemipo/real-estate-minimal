"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Compass, Maximize2 } from "lucide-react";
import type { Listing } from "@/lib/listings";
import { useScrollLock } from "@/components/animations/SmoothScroll";

interface FloorPlanProps {
  listing: Listing | null;
  onClose: () => void;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

export default function FloorPlanModal({ listing, onClose }: FloorPlanProps) {
  const isOpen = listing !== null;
  useScrollLock(isOpen);

  return (
    <AnimatePresence>
      {listing && (
        // Keyed by listing so the selected level and room reset for each residence
        <FloorPlanDialog key={listing.id} listing={listing} onClose={onClose} />
      )}
    </AnimatePresence>
  );
}

function FloorPlanDialog({ listing, onClose }: { listing: Listing; onClose: () => void }) {
  const { floorPlan } = listing;
  const [levelId, setLevelId] = useState(floorPlan.levels[0].id);
  const level = floorPlan.levels.find((l) => l.id === levelId) ?? floorPlan.levels[0];
  const [activeRoomId, setActiveRoomId] = useState(level.rooms[0]?.id);
  const activeRoom = level.rooms.find((r) => r.id === activeRoomId) ?? level.rooms[0];

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = `floorplan-title-${listing.id}`;

  // Keep the latest onClose without re-running the focus effect when it changes
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Focus management: move focus in, trap Tab, close on Escape, restore focus on close
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, []);

  const selectLevel = (id: string) => {
    const next = floorPlan.levels.find((l) => l.id === id);
    if (!next) return;
    setLevelId(next.id);
    setActiveRoomId(next.rooms[0]?.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-[#222326]/70 backdrop-blur-md"
      />

      {/* Modal Card */}
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-5xl bg-[#F7F6F2] rounded-2xl border border-[#D8D3CA] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 sm:px-8 py-5 border-b border-[#D8D3CA]">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#6E6D6B] block mb-1">
              Architectural Blueprint
            </span>
            <h3
              id={titleId}
              className="font-serif text-xl sm:text-2xl uppercase tracking-wider text-[#222326]"
            >
              {listing.title}
            </h3>
          </div>

          {/* Level Switcher & Close */}
          <div className="flex items-center gap-4">
            {floorPlan.levels.length > 1 && (
              <div
                role="group"
                aria-label="Floor level"
                className="flex bg-[#EFECE6] p-1 rounded-full border border-[#D8D3CA]/80"
              >
                {floorPlan.levels.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => selectLevel(l.id)}
                    aria-pressed={l.id === level.id}
                    className={`px-3.5 py-1.5 rounded-full text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                      l.id === level.id
                        ? "bg-[#222326] text-[#F7F6F2]"
                        : "text-[#6E6D6B] hover:text-[#222326]"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close floor plan"
              className="p-2 rounded-full border border-[#D8D3CA] hover:bg-[#EFECE6] transition-colors cursor-pointer"
            >
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Main Interactive Canvas (data-lenis-prevent lets this area scroll natively) */}
        <div
          data-lenis-prevent
          className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto overscroll-contain"
        >
          {/* Floor Plan Diagram Canvas */}
          <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between relative min-h-[380px] sm:min-h-[460px] bg-[#EFECE6]/40 border-b lg:border-b-0 lg:border-r border-[#D8D3CA]">
            {/* Compass & Scale indicators */}
            <div className="flex items-center justify-between text-[#6E6D6B] text-[11px] uppercase tracking-widest">
              <span className="flex items-center gap-1.5">
                <Compass size={14} aria-hidden="true" /> True North {floorPlan.trueNorth}
              </span>
              <span>Scale 1:100</span>
            </div>

            {/* Vector Blueprint Drawing */}
            <div className="relative w-full aspect-[4/3] max-w-lg mx-auto flex items-center justify-center">
              <svg
                viewBox="0 0 600 450"
                className="w-full h-full stroke-[#222326]/70 fill-transparent"
                strokeWidth="1.5"
                role="img"
                aria-label={`${listing.title}, ${level.label} floor plan`}
              >
                {/* Outer structural envelope */}
                <rect x="50" y="40" width="500" height="360" rx="4" strokeDasharray="4 4" className="stroke-[#D8D3CA]" />
                <rect x="70" y="60" width="460" height="320" strokeWidth="2.5" />

                {/* Room partitions */}
                {level.walls.map(([x1, y1, x2, y2]) => (
                  <line key={`${x1}-${y1}-${x2}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} />
                ))}

                {/* Dimension line */}
                <line x1="70" y1="415" x2="530" y2="415" strokeWidth="1" className="stroke-[#6E6D6B]/50" />
                <text
                  x="300"
                  y="436"
                  textAnchor="middle"
                  className="text-[13px] fill-[#6E6D6B] stroke-none font-mono"
                >
                  {floorPlan.width}
                </text>
              </svg>

              {/* Hotspots */}
              {level.rooms.map((room) => {
                const isSelected = activeRoom?.id === room.id;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setActiveRoomId(room.id)}
                    aria-pressed={isSelected}
                    aria-label={room.name}
                    style={{ top: room.top, left: room.left }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-10 rounded-full"
                  >
                    <span
                      className={`relative flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 ${
                        isSelected
                          ? "bg-[#222326] text-[#F7F6F2] scale-110 shadow-lg ring-4 ring-[#222326]/20"
                          : "bg-[#F7F6F2] text-[#222326] border border-[#D8D3CA] hover:scale-105"
                      }`}
                    >
                      <Maximize2 size={12} aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-[11px] uppercase tracking-widest text-[#6E6D6B] text-center pt-2">
              Select pin markers to inspect spatial specifications
            </p>
          </div>

          {/* Right Detail Pane */}
          <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-[#F7F6F2]">
            <AnimatePresence mode="wait">
              {activeRoom && (
                <motion.div
                  key={`${level.id}-${activeRoom.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-6"
                  aria-live="polite"
                >
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.25em] text-[#6E6D6B] block mb-2">
                      Zone Details
                    </span>
                    <h4 className="font-serif text-2xl uppercase tracking-wider text-[#222326] leading-snug">
                      {activeRoom.name}
                    </h4>
                  </div>

                  <dl className="grid grid-cols-2 gap-4 py-4 border-y border-[#D8D3CA]/80">
                    <div>
                      <dt className="text-[11px] uppercase tracking-widest text-[#6E6D6B] mb-1">
                        Internal Area
                      </dt>
                      <dd className="font-mono text-base font-medium text-[#222326]">
                        {activeRoom.area}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-widest text-[#6E6D6B] mb-1">
                        Ceiling Clearance
                      </dt>
                      <dd className="font-mono text-base font-medium text-[#222326]">
                        {activeRoom.ceiling}
                      </dd>
                    </div>
                  </dl>

                  <p className="text-sm text-[#6E6D6B] leading-relaxed">{activeRoom.notes}</p>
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
  );
}
