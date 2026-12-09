"use client";
import { m } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaCode, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import TechTags from "../components/ui/TechTag";
import { featured, projects, type Project } from "../data/content";
import { slugify } from "../utils/slugify";

export const detailHref = (p: Project) => `/project/${slugify(p.title)}`;

function Featured({ p, i }: { p: Project; i: number }) {
  const href = p.live ?? p.code;
  return (
    <Reveal kind={i % 2 ? "right" : "left"}>
      <article className="flag">
        <div className={`flag-media${p.imageFit === "contain" ? " contain" : ""}`}>
          {p.image ? <Image src={p.image} alt={`${p.title} preview`} width={720} height={405} sizes="(max-width: 800px) 100vw, 640px" /> : (
            <div className="flag-art"><FaCode size={46} /><strong>{p.highlights?.[1]?.match(/\d+%\+?/)?.[0] ?? p.date}</strong><span>{p.kind === "ai" ? "AI project" : "Project"}</span></div>
          )}
        </div>
        <div className="flag-info">
          <p className="meta">{p.date}</p>
          <h3>{p.title}</h3>
          <p className="flag-desc">{p.desc.split(". ")[0]}.</p>
          <TechTags items={p.tech} />
          <div className="cta">
            {href ? <a className="btn" href={href} target="_blank" rel="noopener noreferrer">{p.live ? <>View project <FaExternalLinkAlt size={12} /></> : <>View on GitHub <FaGithub size={14} /></>}</a> : <button className="btn" disabled>Demo coming soon</button>}
            <Link className="btn alt" href={detailHref(p)}>Full details</Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

const FILTERS = [["all", "All"], ["ai", "AI"], ["web", "Web"], ["app", "Full-stack apps"], ["cloud", "Cloud"]] as const;

export default function Projects() {
  const [f, setF] = useState<(typeof FILTERS)[number][0]>("all");
  const [more, setMore] = useState(false);
  const list = projects.filter((p) => f === "all" || p.kind === f);
  const shown = more || f !== "all" ? list : list.slice(0, 9);
  return (
    <Section id="projects" title="Projects" intro="Flagship projects first, then everything else I have shipped since 2022." kind="zoom">
      <div className="flags">{featured.map((p, i) => <Featured key={p.title} p={p} i={i} />)}</div>
      <div className="tabs" role="group" aria-label="Filter projects">
        {FILTERS.map(([k, l]) => (<button key={k} aria-pressed={f === k} onClick={() => setF(k)}>{l}</button>))}
      </div>
      <m.div layout className="grid">
        {shown.map((p, i) => (
          <m.article layout key={p.title} className="card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.08 }} whileHover={{ y: -6 }}>
            {p.image && <Image src={p.image} alt={`${p.title} preview`} width={360} height={200} sizes="(max-width: 700px) 100vw, 360px" />}
            <div className="card-body">
              <h3>{p.title}</h3><p>{p.desc}</p>
              <TechTags items={p.tech} />
              <div className="links">
                {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">Live site <FaExternalLinkAlt size={11} /></a>}
                {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer">Source code <FaGithub size={13} /></a>}
              </div>
            </div>
          </m.article>
        ))}
      </m.div>
      {f === "all" && list.length > 9 && <button className="btn ghost center" onClick={() => setMore(!more)}>{more ? "Show fewer" : `Show all ${list.length} projects`}</button>}
    </Section>
  );
}
