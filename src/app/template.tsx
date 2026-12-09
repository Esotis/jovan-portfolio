"use client";
import { m } from "framer-motion";
import { useEffect } from "react";

// Animasi masuk halaman saat berpindah rute (fade + geser, hanya opacity/transform), kecuali pada pemuatan pertama
let first = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const skip = first;
  useEffect(() => { first = false; }, []);
  return (
    <m.div initial={skip ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      {children}
    </m.div>
  );
}
