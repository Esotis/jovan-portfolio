"use client";
import { m, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";

// Foto dengan efek 3D mengikuti kursor, plus dua kartu bertumpuk di belakang.
// Dimensi elemen di-cache (tidak ada getBoundingClientRect di tiap gerakan), update disinkronkan ke rAF, hanya untuk mouse.
export default function TiltImage({ src, alt }: { src: string; alt: string }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 15 }), sy = useSpring(y, { stiffness: 150, damping: 15 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [16, -16]);
  const el = useRef<HTMLDivElement>(null), rect = useRef<DOMRect | null>(null), pt = useRef({ x: 0, y: 0 }), raf = useRef(0), hover = useRef(false);
  const invalidate = () => { rect.current = null; };
  useEffect(() => () => { cancelAnimationFrame(raf.current); window.removeEventListener("scroll", invalidate); window.removeEventListener("resize", invalidate); }, []);
  const enter = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || hover.current) return;
    hover.current = true; rect.current = null;
    window.addEventListener("scroll", invalidate, { passive: true }); window.addEventListener("resize", invalidate);
  };
  const move = (e: PointerEvent) => {
    if (!hover.current) return;
    pt.current.x = e.clientX; pt.current.y = e.clientY;
    if (raf.current) return;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0; const r = (rect.current ??= el.current!.getBoundingClientRect());
      x.set((pt.current.x - r.left) / r.width - 0.5); y.set((pt.current.y - r.top) / r.height - 0.5);
    });
  };
  const leave = () => {
    hover.current = false; cancelAnimationFrame(raf.current); raf.current = 0; x.set(0); y.set(0);
    window.removeEventListener("scroll", invalidate); window.removeEventListener("resize", invalidate);
  };
  return (
    <div className="tilt-wrap" ref={el} onPointerEnter={enter} onPointerMove={move} onPointerLeave={leave}>
      <m.div className="tilt" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        <div className="tilt-back b2" /><div className="tilt-back b1" />
        <Image src={src} alt={alt} width={380} height={475} sizes="(max-width: 800px) 90vw, 380px" style={{ transform: "translateZ(40px)" }} />
      </m.div>
    </div>
  );
}
