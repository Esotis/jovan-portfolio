"use client";
import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

// Angka naik dari 0 saat terlihat: "2,800+" -> 0..2,800 lalu "+" ; "3.93" -> 0.00..3.93 ; "85%+".
// Teks diperbarui langsung di DOM; nilai akhir ikut tampil di HTML awal (SEO).
export default function CountUp({ value }: { value: string }) {
  const m = value.match(/^([\d,.]+)(.*)$/);
  const target = m ? parseFloat(m[1].replace(/,/g, "")) : 0;
  const decimals = m && m[1].includes(".") ? m[1].split(".")[1].length : 0;
  const suffix = m ? m[2] : "";
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const fmt = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
  useEffect(() => {
    const el = ref.current;
    if (!inView || !el || !m) return;
    const c = animate(0, target, { duration: 1.8, ease: "easeOut", onUpdate: (v) => { el.textContent = fmt(v); } });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target]);
  if (!m) return <span>{value}</span>;
  return <span ref={ref}>{fmt(target)}</span>;
}
