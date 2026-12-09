"use client";
import { m } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Slider otomatis (5 detik), bisa Next/Prev dan klik titik; berhenti saat di-hover.
// Hanya slide aktif + tetangganya yang dipasang (gambar berikutnya sudah termuat saat slide berganti, tanpa 6-9 permintaan sekaligus).
export default function ImageSlider({ slides, label }: { slides: ReactNode[]; label: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0, 1]));
  const go = (d: number) => setI((v) => (v + d + slides.length) % slides.length);
  useEffect(() => {
    setSeen((prev) => { const n = new Set(prev); n.add(i); n.add((i + 1) % slides.length); if (i > 0) n.add(i - 1); return n.size === prev.size ? prev : n; });
  }, [i, slides.length]);
  useEffect(() => {
    if (paused || slides.length < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [paused, slides.length]);
  return (
    <div className="slider" role="group" aria-roledescription="carousel" aria-label={label} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {slides.map((slide, k) => (
        <m.div key={k} className="slide" aria-hidden={k !== i} initial={false} animate={{ opacity: k === i ? 1 : 0, x: k === i ? 0 : k < i ? -60 : 60 }} transition={{ duration: 0.4 }} style={{ pointerEvents: k === i ? "auto" : "none" }}>{seen.has(k) ? slide : null}</m.div>
      ))}
      {slides.length > 1 && (
        <>
          <button className="slider-btn prev" onClick={() => go(-1)} aria-label="Previous slide"><FaChevronLeft /></button>
          <button className="slider-btn next" onClick={() => go(1)} aria-label="Next slide"><FaChevronRight /></button>
          <div className="dots">{slides.map((_, k) => <button key={k} aria-label={`Slide ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} />)}</div>
        </>
      )}
    </div>
  );
}
