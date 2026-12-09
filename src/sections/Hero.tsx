"use client";
import { m } from "framer-motion";
import Image from "next/image";
import { FaDownload, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/content";
import { introDelay } from "../utils/intro";
import { TechIcon } from "../utils/techIcons";
import TypedText from "../components/ui/TypedText";

const FLOAT = [["React", "6%", "8%"], ["TypeScript", "4%", "78%"], ["Node.js", "80%", "2%"], ["n8n", "88%", "84%"], ["Google Gemini", "46%", "-6%"]] as const;

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-text">
          <h1>
            <m.span className="hi shift-text" animate={{ rotate: [0, -4, 4, 0], scale: [1, 1.06, 1] }} transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.2 }} style={{ display: "inline-block" }}>Hi I'm</m.span>{" "}
            <TypedText className="typed" words={profile.typing} /><span className="caret" />
          </h1>
          <p className="hero-role">{profile.name}</p>
          <p className="hero-sum">{profile.summary}</p>
          <div className="cta">
            <a className="btn" href="#projects">See my projects</a>
            <a className="btn ghost" href={profile.cv} download>Download CV <FaDownload size={14} /></a>
          </div>
          <ul className="socials">
            <li><a href={profile.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer"><FaGithub /></a></li>
            <li><a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a></li>
            <li><a href={profile.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer"><FaInstagram /></a></li>
          </ul>
        </div>
        <m.div className="ring-wrap" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: introDelay(0.1), type: "spring", stiffness: 70 }}>
          <div className="ring"><span className="ring-photo"><Image src={profile.photo} alt="Portrait of Jovan Kirsten Anggata" width={420} height={420} priority sizes="(max-width: 800px) 250px, 400px" /></span></div>
          {FLOAT.map(([n, t, l], i) => (
            <span key={n} className="float-ico" style={{ top: t, left: l, animationDelay: `${i * -1.1}s` }}><TechIcon name={n} size={26} /></span>
          ))}
        </m.div>
      </div>
      <a href="#about" className="scroll-cue" aria-label="Scroll down"><span /></a>
    </section>
  );
}
