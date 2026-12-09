"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { INTRO_MS, skipIntro } from "../../utils/intro";
import BackToTop from "./BackToTop";
import ScrollProgress from "./ScrollProgress";

// Lapisan dekoratif dimuat setelah intro selesai; tidak ikut memblokir muatan awal
const Particles = dynamic(() => import("./Particles"), { ssr: false });
const CursorGlow = dynamic(() => import("./CursorGlow"), { ssr: false });
const DepthGauge = dynamic(() => import("./DepthGauge"), { ssr: false });

export default function Decor() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    // setelah intro, dan hanya saat main thread idle (fallback timeout bila requestIdleCallback tidak ada)
    let idle = 0;
    const t = window.setTimeout(() => {
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(() => setReady(true), { timeout: 1200 });
      else setReady(true);
    }, skipIntro() ? 300 : INTRO_MS);
    return () => { clearTimeout(t); if (idle) window.cancelIdleCallback(idle); };
  }, []);
  const lite = typeof document !== "undefined" && !!document.documentElement.dataset.lite; // perangkat lemah / Data Saver: tanpa partikel & cahaya kursor
  if (!ready) return null;
  const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches; // layar sentuh: CursorGlow tidak diunduh
  return (
    <>
      <ScrollProgress /><BackToTop /><DepthGauge />
      {!lite && <Particles />}
      {!lite && mouse && <CursorGlow />}
    </>
  );
}
