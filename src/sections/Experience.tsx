"use client";
import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { FaBookOpen, FaChevronDown, FaDownload, FaExternalLinkAlt, FaFilePdf, FaImage } from "react-icons/fa";
import OrgLogo from "../components/ui/OrgLogo";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import TechTags from "../components/ui/TechTag";
import dynamic from "next/dynamic";
import Image from "next/image";
import { community, education, work, type Media } from "../data/content";


const warm = () => { void import("../components/ui/MediaModal"); }; // memanaskan chunk modal saat pointer/sentuhan, sebelum diklik
const MediaModal = dynamic(() => import("../components/ui/MediaModal"), { ssr: false }); // dimuat saat pertama kali dibuka

const TABS = { work: ["Work", work], community: ["Organizations & community", community], education: ["Education", education] } as const;
type Tab = keyof typeof TABS;

export default function Experience() {
  const [tab, setTab] = useState<Tab>("work");
  const [open, setOpen] = useState<Set<string>>(new Set([work[0].org]));
  const [media, setMedia] = useState<Media | null>(null);
  const jobs = TABS[tab][1];
  const toggle = (k: string) => setOpen((s) => { const n = new Set(s); n.has(k) ? n.delete(k) : n.add(k); return n; });
  const allOpen = jobs.every((j) => open.has(j.org));
  const setAll = (v: boolean) => setOpen((s) => { const n = new Set(s); jobs.forEach((j) => (v ? n.add(j.org) : n.delete(j.org))); return n; });

  return (
    <Section id="experience" title="Experience" intro="Click a role to expand or minimize its details." kind="left">
      <div className="toolbar">
        <div className="tabs" role="tablist">
          {(Object.keys(TABS) as Tab[]).map((k) => (<button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{TABS[k][0]}</button>))}
        </div>
        <button className="btn ghost small" onClick={() => setAll(!allOpen)}>{allOpen ? "Minimize all" : "Expand all"}</button>
      </div>
      <div className="accordion" role="tabpanel">
        <AnimatePresence mode="wait">
          <m.ol key={tab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>
            {jobs.map((j, idx) => {
              const isOpen = open.has(j.org);
              return (
                <Reveal as="li" key={j.org + j.period} kind="flip" delay={idx * 0.08} className={`acc-item${isOpen ? " open" : ""}`}>
                  <>
                    <button className="acc-head" aria-expanded={isOpen} onClick={() => toggle(j.org)}>
                      <OrgLogo name={j.org} src={j.logo} />
                      <span className="acc-title"><strong>{j.role}</strong><span className="acc-org">at {j.org}</span><span className="acc-meta"><time>{j.period}</time> | {j.place}</span></span>
                      <m.span animate={{ rotate: isOpen ? 180 : 0 }} className="acc-chev"><FaChevronDown /></m.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <m.div className="acc-body" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }}>
                          <div className="acc-inner">
                            <ul className="points">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                            {j.tags && <TechTags items={j.tags} />}
                            {j.links && (
                              <div className="media-row">
                                {j.links.map((l) => (
                                  <a key={l.url} className="thumb" href={l.url} target="_blank" rel="noopener noreferrer">
                                    <span className="thumb-ico link"><FaBookOpen /></span><span>{l.label}</span><FaExternalLinkAlt size={11} />
                                  </a>
                                ))}
                              </div>
                            )}
                            {j.media && (
                              <div className="media-row">
                                {j.media.map((m) => (
                                  <span key={m.src} className="thumb-group">
                                    <button className="thumb" onClick={() => setMedia(m)} onPointerEnter={warm} onTouchStart={warm} onFocus={warm}>
                                    {m.type === "pdf" ? <span className="thumb-ico"><FaFilePdf /></span> : <Image src={m.src} alt="" width={60} height={42} sizes="60px" />}
                                    <span>{m.label}</span>{m.type === "image" && <FaImage size={12} />}
                                  </button>
                                    {m.type === "pdf" && <a className="thumb-dl" href={m.src} download aria-label={`Download ${m.label}`}><FaDownload /></a>}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </>
                </Reveal>
              );
            })}
          </m.ol>
        </AnimatePresence>
      </div>
      {media && <MediaModal media={media} onClose={() => setMedia(null)} />}
    </Section>
  );
}
