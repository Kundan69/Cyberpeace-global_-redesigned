import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CursorGlow() {
  const [isTouchDevice, setIsTouchDevice] = useState(true);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const glowX = useMotionValue(-200);
  const glowY = useMotionValue(-200);

  const springConfig = { damping: 25, stiffness: 150, mass: 1 };
  const smoothGlowX = useSpring(glowX, springConfig);
  const smoothGlowY = useSpring(glowY, springConfig);

  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Only enable on non-touch devices
    if (window.matchMedia("(pointer: fine)").matches) {
      setIsTouchDevice(false);
    }

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 4);
      cursorY.set(e.clientY - 4);
      glowX.set(e.clientX - 100);
      glowY.set(e.clientY - 100);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("button") || target.closest("a") || target.closest("[role='button']")) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY, glowX, glowY]);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Soft Glow */}
      <motion.div
        className="fixed top-0 left-0 w-[200px] h-[200px] rounded-full pointer-events-none z-[9998]"
        style={{
          x: smoothGlowX,
          y: smoothGlowY,
          background: "radial-gradient(circle, rgba(0, 212, 255, 0.15) 0%, rgba(0, 212, 255, 0) 70%)",
        }}
      />
      {/* Cyan Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999]"
        style={{
          x: cursorX,
          y: cursorY,
          background: "#00D4FF",
          boxShadow: "0 0 10px #00D4FF",
        }}
        animate={{ scale: isHovering ? 2.5 : 1, opacity: isHovering ? 0.6 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}