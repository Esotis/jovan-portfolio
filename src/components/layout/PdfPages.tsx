"use client";
import { useEffect, useRef, useState } from "react";

// Penampil PDF berbasis pdf.js: halaman digambar ke <canvas> sehingga bisa di-scroll dan di-zoom di HP.
// (Viewer PDF bawaan di dalam <iframe> tidak ditampilkan/di-scroll di banyak browser mobile.)
export default function PdfPages({ src }: { src: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ok" | "error">("loading");
  useEffect(() => {
    let cancelled = false;
    let doc: { numPages: number; getPage: (n: number) => Promise<any>; destroy?: () => void } | undefined; // eslint-disable-line @typescript-eslint/no-explicit-any
    (async () => {
      try {
        // @ts-ignore: build legacy pdf.js agar jalan juga di browser mobile yang lebih lama
        const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/legacy/build/pdf.worker.min.mjs", import.meta.url).toString();
        doc = await pdfjs.getDocument({ url: src }).promise;
        const el = host.current!;
        const width = el.clientWidth || 320, dpr = Math.min(window.devicePixelRatio || 1, 1.5); // dibatasi agar aman di RAM kecil
        for (let i = 1; i <= doc!.numPages; i++) {
          if (cancelled) return;
          const page = await doc!.getPage(i);
          const base = page.getViewport({ scale: 1 });
          const vp = page.getViewport({ scale: Math.min((width / base.width) * dpr, 1600 / base.width) }); // lebar raster maks 1600 px
          const canvas = document.createElement("canvas");
          canvas.width = vp.width; canvas.height = vp.height; canvas.className = "pdf-page";
          el.appendChild(canvas);
          await page.render({ canvasContext: canvas.getContext("2d")!, viewport: vp }).promise; page.cleanup?.();
          if (i === 1) setState("ok");
        }
      } catch { if (!cancelled) setState("error"); }
    })();
    const el = host.current;
    return () => { cancelled = true; doc?.destroy?.(); el?.querySelectorAll("canvas").forEach((cv) => { cv.width = 0; cv.height = 0; }); }; // lepas memori kanvas
  }, [src]);
  return (
    <>
      {state === "loading" && <p className="pdf-status">Loading PDF…</p>}
      {state === "error" && <p className="pdf-status">The PDF could not be displayed here. <a href={src} target="_blank" rel="noopener noreferrer">Open it in a new tab</a>.</p>}
      <div ref={host} className="pdf-pages" />
    </>
  );
}
