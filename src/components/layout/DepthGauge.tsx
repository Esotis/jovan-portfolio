"use client";
import { m, useMotionValue, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

// Pengukur kedalaman di sisi kanan: makin jauh di-scroll, makin dalam "menyelam".
// Titik digerakkan dengan transform (compositor), tinggi lintasan diukur sekali lewat ResizeObserver.
export default function DepthGauge() {
  const { scrollYProgress } = useScroll();
  const line = useRef<HTMLDivElement>(null);
  const h = useMotionValue(0);
  useEffect(() => {
    const el = line.current; if (!el) return;
    const ro = new ResizeObserver(() => h.set(el.clientHeight)); ro.observe(el); h.set(el.clientHeight);
    return () => ro.disconnect();
  }, [h]);
  const label = useTransform(scrollYProgress, (v) => `${Math.round(v * 200)} m`);
  const y = useTransform([scrollYProgress, h], ([p, hh]: number[]) => p * hh);
  return (
    <div className="gauge" aria-hidden>
      <span className="gauge-top">0 m</span>
      <div className="gauge-line" ref={line}><m.span className="gauge-dot" style={{ y }}><m.b>{label}</m.b></m.span></div>
      <span className="gauge-top">200 m</span>
    </div>
  );
}
