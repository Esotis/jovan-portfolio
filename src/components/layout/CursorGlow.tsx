"use client";
import { m, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

// Cahaya lembut yang mengikuti kursor. Hanya dipasang pada perangkat dengan mouse sungguhan (hover + pointer fine);
// di layar sentuh komponen ini tidak dimuat sama sekali (lihat Decor) dan tidak ada listener yang dipasang.
export default function CursorGlow() {
  const x = useMotionValue(-300), y = useMotionValue(-300);
  const sx = useSpring(x, { stiffness: 120, damping: 20 }), sy = useSpring(y, { stiffness: 120, damping: 20 });
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const on = (e: MouseEvent) => { x.set(e.clientX - 160); y.set(e.clientY - 160); };
    window.addEventListener("mousemove", on, { passive: true });
    return () => window.removeEventListener("mousemove", on);
  }, [x, y]);
  return <m.div className="cursor-glow" style={{ x: sx, y: sy }} aria-hidden />;
}
