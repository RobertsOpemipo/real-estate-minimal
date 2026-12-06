"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent, type Variants } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { useScrollLock } from "@/components/animations/SmoothScroll";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  // Lock page scroll while the mobile menu is open
  useScrollLock(isOpen);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const menuVariants: Variants = {
    closed: {
      opacity: 0,
      clipPath: "inset(0% 0% 100% 0%)",
      transition: {
        duration: 0.5,
        ease: [0.76, 0, 0.24, 1],
        when: "afterChildren",
      },
    },
    open: {
      opacity: 1,
      clipPath: "inset(0% 0% 0% 0%)",
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        when: "beforeChildren",
        staggerChildren: 0.08,
      },
    },
  };

  const linkVariants: Variants = {
    closed: { y: 30, opacity: 0 },
    open: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <>
      {/* Floating Header */}
      <header className="fixed top-0 left-0 right-0 z-40 flex justify-center px-4 py-6 transition-all duration-300 pointer-events-none">
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`pointer-events-auto flex items-center justify-between w-full max-w-5xl px-6 py-3 rounded-full transition-all duration-500 ${
            isScrolled
              ? "bg-[#EFECE6]/35 backdrop-blur-xl border border-[#D8D3CA]/40 shadow-[0_4px_24px_rgba(0,0,0,0.03)] py-2.5"
              : "bg-transparent border border-transparent"
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#"
            className="font-serif text-lg tracking-[0.2em] font-medium text-[#222326] uppercase"
          >
            Aethelgard
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-widest text-[#6E6D6B] hover:text-[#222326] transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Action Button */}
          <div className="hidden md:block">
            <a
              href="#inquiries"
              className="text-xs uppercase tracking-widest px-4 py-2 rounded-full border border-[#222326]/60 text-[#222326] hover:bg-[#222326] hover:text-[#F7F6F2] transition-all duration-300"
            >
              Book Viewing
            </a>
          </div>

          {/* Mobile Menu Trigger Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Open menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="md:hidden p-1.5 text-[#222326] hover:opacity-70 transition-opacity"
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </motion.nav>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#F7F6F2]/95 backdrop-blur-2xl p-8 md:hidden"
          >
            {/* Top Bar inside Overlay */}
            <div className="flex items-center justify-between">
              <span className="font-serif text-lg tracking-[0.2em] uppercase text-[#222326]">
                Aethelgard
              </span>
              <button
                type="button"
                autoFocus
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
                className="p-2 text-[#222326] hover:opacity-70 transition-opacity"
              >
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            {/* Staggered Navigation Links */}
            <div className="flex flex-col gap-6 my-auto">
              {NAV_LINKS.map((link, idx) => (
                <div key={link.name} className="overflow-hidden">
                  <motion.div variants={linkVariants}>
                    <a
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="group flex items-baseline gap-4 font-serif text-3xl sm:text-4xl uppercase tracking-wider text-[#222326]"
                    >
                      <span aria-hidden="true" className="text-xs font-sans text-[#6E6D6B] tracking-normal">
                        0{idx + 1}
                      </span>
                      <span className="group-hover:translate-x-2 transition-transform duration-300">
                        {link.name}
                      </span>
                    </a>
                  </motion.div>
                </div>
              ))}
            </div>

            {/* Mobile Drawer Footer Info */}
            <motion.div
              variants={linkVariants}
              className="pt-6 border-t border-[#D8D3CA]/60 flex flex-col gap-4 text-xs tracking-wider uppercase text-[#6E6D6B]"
            >
              <div className="flex justify-between items-center">
                <span>Direct Line</span>
                <a href={SITE.phoneHref} className="text-[#222326]">{SITE.phoneDisplay}</a>
              </div>
              <div className="flex justify-between items-center">
                <span>Location</span>
                <span className="text-[#222326]">Stockholm / London</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}