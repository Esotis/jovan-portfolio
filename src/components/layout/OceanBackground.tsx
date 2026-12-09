"use client";
import { m, useScroll, useTransform } from "framer-motion";

// Laut dalam yang gelap: hanya secercah sinar matahari dari permukaan yang bergoyang pelan
export default function OceanBackground() {
  const { scrollYProgress } = useScroll();
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]); // makin dalam, makin redup
  return (
    <div className="ocean" aria-hidden>
      <m.div className="sea-light" style={{ opacity: fade }}>
        <div className="sea-glow" />
        <div className="sea-shafts">
          <div className="shaft shaft-a" />
          <div className="shaft shaft-b" />
        </div>
      </m.div>
    </div>
  );
}
