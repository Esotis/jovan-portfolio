"use client";
import { m } from "framer-motion";
import { useState } from "react";
import { FaAward, FaCertificate, FaDownload, FaFilePdf, FaTrophy } from "react-icons/fa";
import Section from "../components/ui/Section";
import dynamic from "next/dynamic";
import Image from "next/image";
import { recognition, type Media } from "../data/content";


const warm = () => { void import("../components/ui/MediaModal"); }; // memanaskan chunk modal saat pointer/sentuhan, sebelum diklik
const MediaModal = dynamic(() => import("../components/ui/MediaModal"), { ssr: false }); // dimuat saat pertama kali dibuka

type K = "All" | "Achievement" | "Certification";

export default function Achievements() {
  const [k, setK] = useState<K>("All");
  const [media, setMedia] = useState<Media | null>(null);
  return (
    <Section id="achievements" title="Achievements & certifications" intro="Open a card's document to preview the image or PDF." kind="zoom">
      <div className="tabs" role="group" aria-label="Filter">
        {(["All", "Achievement", "Certification"] as K[]).map((x) => (<button key={x} aria-pressed={k === x} onClick={() => setK(x)}>{x === "All" ? x : x + "s"}</button>))}
      </div>
      <m.div layout className="grid">
        {recognition.filter((r) => k === "All" || r.kind === k).map((r, i) => {
          const ach = r.kind === "Achievement";
          return (
            <m.article layout key={r.title} className={`award ${ach ? "gold" : "blue"}`} initial={{ opacity: 0, y: 40, rotateX: -20 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.1 }} whileHover={{ y: -8 }}>
              <div className="award-top">
                {r.media?.type === "image" ? <Image src={r.media.src} alt="" width={1400} height={990} sizes="(max-width: 700px) 100vw, 360px" /> : r.media?.type === "pdf" ? <FaFilePdf size={44} /> : ach ? <FaTrophy size={44} /> : <FaCertificate size={44} />}
                <span className="badge"><FaAward /> {r.kind}</span>
              </div>
              <div className="card-body">
                <p className="meta">{r.date ?? r.issuer}</p>
                <h3>{r.title}</h3>
                <p className="org">{r.issuer}</p>
                <p>{r.desc}</p>
                {r.media && (
                  <div className="award-actions">
                    <button className="btn ghost small" onClick={() => setMedia(r.media!)} onPointerEnter={warm} onTouchStart={warm} onFocus={warm}>{r.media.type === "pdf" ? <FaFilePdf size={13} /> : <FaCertificate size={13} />} {r.media.type === "pdf" ? "View PDF" : "View certificate"}</button>
                    {r.media.type === "pdf" && <a className="btn ghost small" href={r.media.src} download><FaDownload size={13} /> Download</a>}
                  </div>
                )}
              </div>
            </m.article>
          );
        })}
      </m.div>
      {media && <MediaModal media={media} onClose={() => setMedia(null)} />}
    </Section>
  );
}
