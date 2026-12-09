"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { FaDownload, FaExternalLinkAlt, FaTimes } from "react-icons/fa";
import type { Media } from "../../data/content";

const PdfPages = dynamic(() => import("../layout/PdfPages"), { ssr: false });

// Gambar: <img>. PDF: viewer bawaan (iframe) di desktop; di HP/layar sentuh dipakai pdf.js (canvas) agar bisa di-scroll.
export default function MediaModal({ media, onClose }: { media: Media | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [native, setNative] = useState(false);
  useEffect(() => { setNative(window.matchMedia("(hover: hover) and (pointer: fine)").matches && window.innerWidth >= 900); }, []);
  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (media && !d.open) d.showModal();
    if (!media && d.open) d.close();
  }, [media]);
  return (
    <dialog ref={ref} className="lightbox" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      {media && (
        <>
          <div className="lightbox-bar">
            <strong>{media.label}</strong>
            <span>
              {media.type === "pdf" && (
                <>
                  <a href={media.src} download><FaDownload size={13} /> <i>Download</i></a>
                  <a href={media.src} target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt size={12} /> <i>Open</i></a>
                </>
              )}
              <button className="icon-btn" onClick={onClose} aria-label="Close preview"><FaTimes /></button>
            </span>
          </div>
          <div className="lightbox-body">
            {media.type === "image" ? <img src={media.src} alt={media.label} decoding="async" /> : native ? <iframe src={media.src} title={media.label} /> : <PdfPages src={media.src} />}
          </div>
        </>
      )}
    </dialog>
  );
}
