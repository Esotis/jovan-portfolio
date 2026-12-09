import { createParticles, type ParticleSim } from "../utils/particleSim";

// Seluruh simulasi dan penggambaran partikel berjalan di worker (OffscreenCanvas), main thread bebas.
let sim: ParticleSim | null = null;
let still = false;
const g = self as unknown as { requestAnimationFrame?: (cb: () => void) => number; onmessage: (e: MessageEvent) => void };
const raf = (cb: () => void) => (g.requestAnimationFrame ? g.requestAnimationFrame(cb) : setTimeout(cb, 16));
const loop = () => { if (!sim) return; sim.frame(); if (!still) raf(loop); };

g.onmessage = (e: MessageEvent) => {
  const m = e.data;
  switch (m.t) {
    case "init": {
      const c = m.canvas as OffscreenCanvas; c.width = m.w; c.height = m.h;
      sim = createParticles(c.getContext("2d")! as OffscreenCanvasRenderingContext2D, m.w, m.h, m.light); sim.scroll(m.y); still = m.still; raf(loop); break;
    }
    case "size": sim?.resize(m.w, m.h); break;
    case "ptr": sim?.pointer(m.x, m.y); break;
    case "scroll": sim?.scroll(m.y); break;
    case "click": sim?.click(m.x, m.y); break;
    case "theme": sim?.theme(m.light); break;
  }
};
