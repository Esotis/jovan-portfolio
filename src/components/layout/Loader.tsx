"use client";
import { AnimatePresence, m } from "framer-motion";
import { useEffect, useState } from "react";
import { INTRO_MS } from "../../utils/intro";

// Intro: huruf "J" terisi air laut, gelembung naik, lalu tirai terbelah ke atas dan bawah
export default function Loader() {
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (document.documentElement.dataset.skip) { setDone(true); setGone(true); return; } // dilewati: tanpa animasi keluar
    const t = setTimeout(() => { setDone(true); try { sessionStorage.setItem("seen", "1"); } catch { /* abaikan */ } }, INTRO_MS);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => { document.body.style.overflow = done ? "" : "hidden"; }, [done]);
  if (gone) return null;
  return (
    <AnimatePresence>
      {!done && (
        <m.div className="loader" exit={{ transition: { duration: 0.9 } }} aria-hidden>
          <m.div className="curtain top" exit={{ y: "-100%" }} transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }} />
          <m.div className="curtain bottom" exit={{ y: "100%" }} transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }} />
          <m.div className="loader-core" exit={{ opacity: 0, scale: 1.3 }} transition={{ duration: 0.4 }}>
            <svg viewBox="0 0 120 120" width="150" height="150">
              <defs>
                <clipPath id="jclip"><text x="60" y="98" textAnchor="middle" fontSize="110" fontWeight="800" fontFamily="inherit">J</text></clipPath>
              </defs>
              <text x="60" y="98" textAnchor="middle" fontSize="110" fontWeight="800" fontFamily="inherit" fill="none" stroke="var(--accent)" strokeWidth="1.5">J</text>
              <g clipPath="url(#jclip)">
                <m.g initial={{ y: 120 }} animate={{ y: 10 }} transition={{ duration: 1.2, ease: "easeInOut" }}>
                  <m.path d="M-60 12 Q-30 0 0 12 T60 12 T120 12 T180 12 V160 H-60Z" fill="var(--accent)" animate={{ x: [0, -60] }} transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }} />
                </m.g>
              </g>
            </svg>
            <p>Diving into the portfolio…</p>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
