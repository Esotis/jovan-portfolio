"use client";
import { useEffect, useRef } from "react";
import { createParticles, type ParticleSim } from "../../utils/particleSim";

// Partikel "marine snow". Digambar di Web Worker lewat OffscreenCanvas; bila browser tidak mendukung,
// simulasi yang sama berjalan di main thread. Kanvas dibuat di dalam effect (transferControlToOffscreen hanya boleh sekali).
export default function Particles() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current!;
    const light = () => document.documentElement.dataset.theme === "light";
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let canvas: HTMLCanvasElement | null = null, worker: Worker | null = null, sim: ParticleSim | null = null, raf = 0, scrollQueued = 0;

    const send = (m: { t: string; [k: string]: unknown }) => {
      if (worker) worker.postMessage(m);
      else if (sim) {
        if (m.t === "size") sim.resize(m.w as number, m.h as number); else if (m.t === "ptr") sim.pointer(m.x as number, m.y as number);
        else if (m.t === "scroll") sim.scroll(m.y as number); else if (m.t === "click") sim.click(m.x as number, m.y as number); else if (m.t === "theme") sim.theme(m.light as boolean);
      }
    };
    const newCanvas = () => { canvas?.remove(); canvas = document.createElement("canvas"); canvas.className = "particles"; canvas.setAttribute("aria-hidden", "true"); el.appendChild(canvas); return canvas; };
    const startMain = () => {
      worker?.terminate(); worker = null;
      const c = newCanvas(); c.width = innerWidth; c.height = innerHeight;
      sim = createParticles(c.getContext("2d")!, innerWidth, innerHeight, light()); sim.scroll(scrollY);
      const loop = () => { sim!.frame(); raf = requestAnimationFrame(loop); };
      if (still) sim.frame(); else loop();
    };
    const c0 = newCanvas();
    if ("transferControlToOffscreen" in c0 && typeof Worker !== "undefined") {
      try {
        worker = new Worker(new URL("../../workers/particles.worker.ts", import.meta.url));
        worker.onerror = () => startMain(); // worker gagal dimuat: pakai main thread
        const off = c0.transferControlToOffscreen();
        worker.postMessage({ t: "init", canvas: off, w: innerWidth, h: innerHeight, light: light(), still, y: scrollY }, [off]);
      } catch { startMain(); }
    } else startMain();

    const onMove = (e: MouseEvent) => send({ t: "ptr", x: e.clientX, y: e.clientY });
    const onClick = (e: MouseEvent) => send({ t: "click", x: e.clientX, y: e.clientY });
    const onResize = () => send({ t: "size", w: innerWidth, h: innerHeight });
    const onScroll = () => { if (!scrollQueued) scrollQueued = requestAnimationFrame(() => { scrollQueued = 0; send({ t: "scroll", y: scrollY }); }); };
    const mo = new MutationObserver(() => send({ t: "theme", light: light() }));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("mousemove", onMove, { passive: true }); window.addEventListener("click", onClick, { passive: true });
    window.addEventListener("resize", onResize); window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf); cancelAnimationFrame(scrollQueued); mo.disconnect(); worker?.terminate(); canvas?.remove();
      window.removeEventListener("mousemove", onMove); window.removeEventListener("click", onClick); window.removeEventListener("resize", onResize); window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return <div ref={host} aria-hidden />;
}
