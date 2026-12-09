// Simulasi partikel "marine snow" + gelembung klik. Dipakai bersama oleh Web Worker (OffscreenCanvas) dan fallback main thread.
// State di Float32Array; digambar per kelompok alpha (16 path) agar tidak ada alokasi per frame.
type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
const N = 55, LEVELS = 16, POOL = 36, TAU = Math.PI * 2, F = 7;

export function createParticles(ctx: Ctx, w0: number, h0: number, light0: boolean) {
  let w = w0, h = h0, lastY = 0, curY = 0, mx = -999, my = -999;
  const S = new Float32Array(N * F), B = new Float32Array(POOL * 6), level = new Uint8Array(N);
  const fills: string[] = new Array(LEVELS); let rgb = "200,240,255";
  const theme = (light: boolean) => {
    rgb = light ? "255,255,255" : "200,240,255";
    for (let i = 0; i < LEVELS; i++) fills[i] = `rgba(${rgb},${((i + 0.5) / 32).toFixed(3)})`;
  };
  const reset = (i: number, anywhere: boolean) => {
    const o = i * F;
    S[o] = Math.random() * w; S[o + 1] = anywhere ? Math.random() * h : h + 10; S[o + 2] = 0.6 + Math.random() * 2.2;
    S[o + 3] = (Math.random() - 0.5) * 0.25; S[o + 4] = -0.08 - Math.random() * 0.3; S[o + 5] = 0.12 + Math.random() * 0.33; S[o + 6] = Math.random() * 6;
  };
  theme(light0); for (let i = 0; i < N; i++) reset(i, true);
  return {
    theme,
    resize(nw: number, nh: number) { w = nw; h = nh; ctx.canvas.width = nw; ctx.canvas.height = nh; },
    pointer(x: number, y: number) { mx = x; my = y; },
    scroll(y: number) { curY = y; },
    click(x: number, y: number) {
      let made = 0;
      for (let i = 0; i < POOL && made < 9; i++) {
        const o = i * 6; if (B[o + 5] > 0) continue;
        B[o] = x + (Math.random() - 0.5) * 24; B[o + 1] = y; B[o + 2] = 3 + Math.random() * 8;
        B[o + 3] = (Math.random() - 0.5) * 1.2; B[o + 4] = -1 - Math.random() * 1.8; B[o + 5] = 1; made++;
      }
    },
    frame() {
      ctx.clearRect(0, 0, w, h);
      const dy = curY - lastY; lastY = curY;
      for (let i = 0; i < N; i++) {
        const o = i * F; let x = S[o], y = S[o + 1]; const r = S[o + 2], t = S[o + 6] + 0.02;
        x += S[o + 3] + Math.sin(t) * 0.15; y += S[o + 4] - dy * r * 0.12;
        const ex = x - mx, ey = y - my, d2 = ex * ex + ey * ey;
        if (d2 < 12100 && d2 > 0) { const d = Math.sqrt(d2), k = (110 - d) * 0.05 / d; x += ex * k; y += ey * k; }
        if (y < -10) { y = h + 10; x = Math.random() * w; } if (y > h + 10) y = -10;
        if (x < -10) x = w + 10; if (x > w + 10) x = -10;
        S[o] = x; S[o + 1] = y; S[o + 6] = t;
        const al = S[o + 5] * (0.65 + 0.35 * Math.sin(t * 2));
        level[i] = al >= 0.5 ? LEVELS - 1 : (al * 32) | 0;
      }
      for (let L = 0; L < LEVELS; L++) {
        let any = false;
        for (let i = 0; i < N; i++) if (level[i] === L) { if (!any) { ctx.beginPath(); any = true; } const o = i * F; ctx.moveTo(S[o] + S[o + 2], S[o + 1]); ctx.arc(S[o], S[o + 1], S[o + 2], 0, TAU); }
        if (any) { ctx.fillStyle = fills[L]; ctx.fill(); }
      }
      for (let i = 0; i < POOL; i++) {
        const o = i * 6; let life = B[o + 5]; if (life <= 0) continue;
        B[o] += B[o + 3] + Math.sin(B[o + 1] / 18) * 0.4; B[o + 1] += B[o + 4]; life -= 0.008; B[o + 5] = life; if (life <= 0) continue;
        const bx = B[o], by = B[o + 1], br = B[o + 2];
        ctx.beginPath(); ctx.arc(bx, by, br, 0, TAU); ctx.strokeStyle = `rgba(${rgb},${life * 0.8})`; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.beginPath(); ctx.arc(bx - br * 0.35, by - br * 0.35, br * 0.22, 0, TAU); ctx.fillStyle = `rgba(${rgb},${life * 0.7})`; ctx.fill();
      }
    },
  };
}
export type ParticleSim = ReturnType<typeof createParticles>;
