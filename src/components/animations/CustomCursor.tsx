"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "motion/react";

export default function CustomCursor() {
  const [cursorText, setCursorText] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Smooth springs for high refresh rates without lag
  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const cursorX = useSpring(-100, springConfig);
  const cursorY = useSpring(-100, springConfig);

  useEffect(() => {
    // Only on devices with a precise pointer, and not for people who prefer reduced motion
    const supported =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!supported) return;

    // Hide the native cursor while the custom one is active (see globals.css)
    document.documentElement.classList.add("has-custom-cursor");

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const interactiveEl = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      setIsHovered(Boolean(interactiveEl));
      setCursorText(interactiveEl?.dataset.cursor ?? "");
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: isHovered ? (cursorText ? 84 : 40) : 10,
        height: isHovered ? (cursorText ? 34 : 40) : 10,
        backgroundColor: isHovered ? "rgba(34, 35, 38, 0.9)" : "#222326",
      }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full flex items-center justify-center backdrop-blur-xs shadow-sm overflow-hidden"
    >
      {cursorText && isHovered && (
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-[9px] uppercase tracking-[0.2em] font-sans font-medium text-[#F7F6F2] select-none"
        >
          {cursorText}
        </motion.span>
      )}
    </motion.div>
  );
}
