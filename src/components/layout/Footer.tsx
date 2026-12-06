"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer
      className="relative h-[760px] md:h-[650px] w-full bg-[#222326] text-[#F7F6F2]"
      style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
    >
      <div className="fixed bottom-0 left-0 right-0 h-[760px] md:h-[650px] w-full flex flex-col justify-between p-8 md:p-16">
        {/* Top Section: Inquiry Headline */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 pt-8">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-[0.3em] text-[#D8D3CA]/80 mb-4 block">
              Direct Contact
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl uppercase tracking-wider leading-tight text-[#F7F6F2]">
              Acquire Your Sanctuary
            </h2>
          </div>

          <motion.a
            href="#inquiries"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-3 px-6 py-3.5 rounded-full border border-[#D8D3CA]/40 text-xs uppercase tracking-widest text-[#F7F6F2] hover:bg-[#F7F6F2] hover:text-[#222326] transition-colors duration-300"
          >
            <span>Initiate Inquiry</span>
            <ArrowUpRight size={16} aria-hidden="true" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.a>
        </div>

        {/* Middle Section: Quick Nav & Offices */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-t border-[#D8D3CA]/20">
          <nav aria-label="Footer">
            <h3 className="text-xs uppercase tracking-widest text-[#D8D3CA]/75 mb-4">Explore</h3>
            <ul className="space-y-2 text-xs uppercase tracking-wider text-[#D8D3CA]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs uppercase tracking-widest text-[#D8D3CA]/75 mb-4">Studios</h3>
            <p className="text-xs uppercase tracking-wider text-[#D8D3CA] leading-relaxed">
              {SITE.studios.map((studio) => (
                <span key={studio} className="block">
                  {studio}
                </span>
              ))}
              <a href={SITE.phoneHref} className="block mt-3 hover:text-white transition-colors">
                {SITE.phoneDisplay}
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest text-[#D8D3CA]/75 mb-4">Legal</h3>
            <ul className="space-y-2 text-xs uppercase tracking-wider text-[#D8D3CA]">
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-end gap-2 md:items-end md:text-right">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#D8D3CA]/75">
              Architecture & Estate © {new Date().getFullYear()}
            </span>
            <span className="text-[11px] tracking-wide text-[#D8D3CA]/75 max-w-[16rem]">
              Concept project. Aethelgard, its listings and contact details are fictional.
            </span>
          </div>
        </div>

        {/* Bottom Section: Monolithic Architectural Watermark */}
        <div aria-hidden="true" className="w-full overflow-hidden border-t border-[#D8D3CA]/10 pt-4">
          <p className="font-serif text-[12vw] leading-none uppercase tracking-[0.18em] text-[#D8D3CA]/10 text-center select-none pointer-events-none">
            Aethelgard
          </p>
        </div>
      </div>
    </footer>
  );
}
