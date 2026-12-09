"use client";
import { m, type Variants } from "framer-motion";
import type { ReactNode } from "react";

// Setiap section memakai gaya masuk yang berbeda
const V: Record<string, Variants> = {
  up: { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -70 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 70 }, show: { opacity: 1, x: 0 } },
  zoom: { hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1 } },
  flip: { hidden: { opacity: 0, rotateX: -50, y: 30 }, show: { opacity: 1, rotateX: 0, y: 0 } },
  blur: { hidden: { opacity: 0, scale: 0.96, y: 14 }, show: { opacity: 1, scale: 1, y: 0 } }, // dulu blur(14px): animasi filter tidak di-compositor
};
export type RevealKind = keyof typeof V;

export default function Reveal({ kind = "up", delay = 0, className, as = "div", children }: { kind?: RevealKind; delay?: number; className?: string; as?: "div" | "li"; children: ReactNode }) {
  const Tag = as === "li" ? m.li : m.div;
  return (
    <Tag className={className} variants={V[kind]} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </Tag>
  );
}
