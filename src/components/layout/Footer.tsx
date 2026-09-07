"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer 
      className="relative h-[650px] w-full bg-[#222326] text-[#F7F6F2]"
      style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
    >
      <div className="fixed bottom-0 left-0 right-0 h-[650px] w-full flex flex-col justify-between p-8 md:p-16">
        {/* Top Section: Inquiry Headline */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 pt-8">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-[0.3em] text-[#D8D3CA]/60 mb-4 block">
              Direct Contact
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl uppercase tracking-wider leading-tight text-[#F7F6F2]">
              Acquire Your Sanctuary
            </h2>
          </div>

          <motion.a
            href="mailto:inquiries@aethelgard.com"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-3 px-6 py-3.5 rounded-full border border-[#D8D3CA]/30 text-xs uppercase tracking-widest text-[#F7F6F2] hover:bg-[#F7F6F2] hover:text-[#222326] transition-all duration-300"
          >
            <span>Initiate Inquiry</span>
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.a>
        </div>

        {/* Middle Section: Quick Nav & Offices */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-t border-[#D8D3CA]/15">
          <div>
            <h3 className="text-xs uppercase tracking-widest text-[#D8D3CA]/50 mb-4">Nav</h3>
            <ul className="space-y-2 text-xs uppercase tracking-wider text-[#D8D3CA]/80">
              <li><a href="#residences" className="hover:text-white transition-colors">Residences</a></li>
              <li><a href="#architecture" className="hover:text-white transition-colors">Architecture</a></li>
              <li><a href="#amenities" className="hover:text-white transition-colors">Amenities</a></li>
              <li><a href="#inquiries" className="hover:text-white transition-colors">Private Viewing</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest text-[#D8D3CA]/50 mb-4">Studios</h3>
            <p className="text-xs uppercase tracking-wider text-[#D8D3CA]/80 leading-relaxed">
              Östermalm, Stockholm<br />
              Mayfair, London
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest text-[#D8D3CA]/50 mb-4">Legal</h3>
            <ul className="space-y-2 text-xs uppercase tracking-wider text-[#D8D3CA]/80">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Living</a></li>
            </ul>
          </div>

          <div className="flex flex-col justify-end md:items-end">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D8D3CA]/40">
              Architecture & Estate © 2026
            </span>
          </div>
        </div>

        {/* Bottom Section: Monolithic Architectural Watermark */}
        <div className="w-full overflow-hidden border-t border-[#D8D3CA]/10 pt-4">
          <p className="font-serif text-[12vw] leading-none uppercase tracking-[0.18em] text-[#D8D3CA]/10 text-center select-none pointer-events-none">
            Aethelgard
          </p>
        </div>
      </div>
    </footer>
  );
}