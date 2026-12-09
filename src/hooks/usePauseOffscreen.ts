import { useEffect } from "react";

// Menjeda animasi CSS pada section yang tidak terlihat supaya CPU/GPU lebih ringan; tampilan tidak berubah
export function usePauseOffscreen() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.toggleAttribute("data-paused", !e.isIntersecting)), { rootMargin: "120px" });
    const t = setTimeout(() => document.querySelectorAll("main section").forEach((s) => io.observe(s)), 500);
    return () => { clearTimeout(t); io.disconnect(); };
  }, []);
}
