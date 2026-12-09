"use client";
import { useEffect, useRef } from "react";

// Efek mengetik: ketik -> tahan -> hapus -> teks berikutnya (berulang). Hanya satu text node yang diubah.
export default function TypedText({ words, className, speed = 70, hold = 1400 }: { words: string[]; className?: string; speed?: number; hold?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let i = 0, n = 0, del = false, t = 0;
    const step = () => {
      const chars = [...words[i % words.length]];
      t = window.setTimeout(() => {
        if (!del && n < chars.length) n++;
        else if (!del) del = true;
        else if (n > 0) n--;
        else { del = false; i++; }
        if (ref.current) ref.current.textContent = [...words[i % words.length]].slice(0, n).join("");
        step();
      }, !del && n === chars.length ? hold : del ? speed / 2 : speed);
    };
    step();
    return () => clearTimeout(t);
  }, [words, speed, hold]);
  return <span ref={ref} className={className} />;
}
