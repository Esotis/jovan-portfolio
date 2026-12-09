"use client";
import { m } from "framer-motion";
import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaBookOpen, FaCode, FaCalendarAlt, FaCloud, FaDownload, FaEnvelope, FaExternalLinkAlt, FaGithub, FaGlobe, FaGraduationCap, FaHeartbeat, FaLayerGroup, FaLinkedin, FaRobot, FaTag, FaUniversity, FaUsers } from "react-icons/fa";
import ImageSlider from "../components/ui/ImageSlider";
import TechTags from "../components/ui/TechTag";
import { featured, profile, type Media } from "../data/content";
import { details } from "../data/projectDetails";
import { featureIcon } from "../utils/featureIcon";
import { slugify } from "../utils/slugify";

const warm = () => { void import("../components/ui/MediaModal"); };
const MediaModal = dynamic(() => import("../components/ui/MediaModal"), { ssr: false }); // dimuat saat gambar diperbesar
const chipIcon = (t: string) => (/capstone/i.test(t) ? FaUsers : /well-being|health/i.test(t) ? FaHeartbeat : /thesis|research/i.test(t) ? FaGraduationCap : /universit/i.test(t) ? FaUniversity : FaTag);

const KIND = { ai: [FaRobot, "AI project"], web: [FaGlobe, "Web"], app: [FaLayerGroup, "Full-stack app"], cloud: [FaCloud, "Cloud"] } as const;

export default function ProjectDetailView({ slug }: { slug: string }) {
  const [zoom, setZoom] = useState<Media | null>(null);
  const p = featured.find((x) => slugify(x.title) === slug);
  if (!p) return (<div className="container detail"><Link href="/#projects" className="back"><FaArrowLeft /> Back to projects</Link><h1>Project not found</h1></div>);
  const d = details[slugify(p.title)] ?? {};
  const [KindIcon, kindLabel] = KIND[p.kind];
  // tanpa screenshot: slide dibuat dari highlight. Isi `images` di data untuk memakai gambar asli.
  const slides = d.images?.length ? d.images.map((im, idx) => (
    <figure key={im.src} className="shot">
      <button type="button" className="shot-btn" onPointerEnter={warm} onTouchStart={warm} onClick={() => setZoom({ src: im.src, type: "image", label: im.caption })} aria-label={`Enlarge: ${im.caption}`}>
        <Image src={im.src} alt={im.alt} width={1600} height={800} priority={idx === 0} sizes="(max-width: 1100px) 100vw, 1100px" />
      </button>
      <figcaption>{im.caption}</figcaption>
    </figure>
  )) : (d.highlights ?? [p.desc]).map((h) => <div key={h} className="slide-text"><p>{h}</p></div>);
  const cards = [
    [FaLinkedin, "LinkedIn", undefined, profile.linkedin], [FaGithub, "GitHub", undefined, profile.github],
    [FaEnvelope, "Email", profile.email, `mailto:${profile.email}`], [FaDownload, "Download CV", undefined, profile.cv],
  ] as const;
  return (
    <m.div className="container detail" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
      <Link href="/#projects" className="back"><FaArrowLeft /> Back to projects</Link>
      <h1 className="shift-text">{p.title}</h1>
      <div className="meta-chips">
        <span><FaCalendarAlt /> {p.date}</span><span><KindIcon /> {kindLabel}</span>
        {d.chips?.map((c) => { const I = chipIcon(c); return <span key={c}><I /> {c}</span>; })}
        {d.apiDocs && <a className="chip-accent" href={d.apiDocs.url} target="_blank" rel="noopener noreferrer"><FaCode /> API docs</a>}
        {d.articles?.map((a) => <a key={a.url} href={a.url} target="_blank" rel="noopener noreferrer"><FaBookOpen /> {a.label}</a>)}
        {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt size={12} /> Live</a>}
        {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer"><FaGithub /> Code</a>}
        {d.repos?.map((r) => <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer"><FaGithub /> {r.label}</a>)}
      </div>
      <ImageSlider slides={slides} label={`${p.title} gallery`} />
      {d.apiDocs && (
        <a className="api-box" href={d.apiDocs.url} target="_blank" rel="noopener noreferrer">
          <span className="api-ico"><FaCode /></span>
          <span className="api-text">
            <strong>{d.apiDocs.title}</strong>
            <span>{d.apiDocs.text}</span>
            {d.apiDocs.stats && <span className="api-stats">{d.apiDocs.stats.map((x) => <i key={x}>{x}</i>)}</span>}
          </span>
          <span className="api-cta">{d.apiDocs.label} <FaExternalLinkAlt size={13} /></span>
        </a>
      )}
      <section className="box two">
        <div><h2>Overview</h2>{(d.overview ?? [p.desc]).map((t) => <p key={t}>{t}</p>)}</div>
        <div><h2>Technologies</h2><TechTags items={p.tech} big /></div>
      </section>
      <section className="box">
        <h2>Key Features</h2>
        <ul className="feat-grid">{d.features?.map((f) => { const I = featureIcon(f); return <li key={f} className="feat"><span className="feat-ico"><I /></span>{f}</li>; })}</ul>
      </section>
      <section className="box chal">
        <h2>Technical Challenges</h2>
        <ol className="chal-list">{d.challenges?.map((c, i) => (<li key={c.title}><span className="chal-num">{String(i + 1).padStart(2, "0")}</span><h3>{c.title}</h3><p>{c.text}</p></li>))}</ol>
      </section>
      <section className="cta-big">
        <div>
          <span className="eyebrow"><i /> CONTACT</span>
          <h2>Let's build something <span className="shift-text">extraordinary.</span></h2>
          <p>I'm open to junior full-stack, web and cloud roles. Let's talk about your next project.</p>
        </div>
        <div className="cta-links">
          {cards.map(([Ico, label, sub, href]) => (
            <a key={label} className="cta-card" aria-label={label} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(label === "Download CV" ? { download: true } : {})}>
              <span className="ico"><Ico /></span><span>{label}{sub && <small>{sub}</small>}</span>
            </a>
          ))}
        </div>
      </section>
      {zoom && <MediaModal media={zoom} onClose={() => setZoom(null)} />}
    </m.div>
  );
}
