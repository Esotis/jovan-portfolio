import CountUp from "../components/ui/CountUp";
import Marquee from "../components/ui/Marquee";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import TiltImage from "../components/ui/TiltImage";
import { profile } from "../data/content";

const ROW1 = ["React", "Next.js", "Redux", "TypeScript", "Tailwind CSS", "Vite", "React Router", "Framer Motion", "GSAP", "Three.js", "Material UI", "Bootstrap", "Axios", "Node.js", "Express", "JavaScript", "HTML", "CSS"];
const ROW2 = ["n8n", "Google Gemini", "Streamlit", "Python", "Supabase", "MongoDB", "Mongoose", "MySQL", "Firebase", "WebSocket", "RabbitMQ", "JWT", "Cypress", "Vitest", "Git", "Vercel", "Figma"];

export default function About() {
  return (
    <Section id="about" title="About Me" kind="blur">
      <div className="about-grid">
        <Reveal kind="left"><TiltImage src="/img/profile.webp" alt="Jovan Kirsten Anggata" /></Reveal>
        <Reveal kind="right">
          <div className="about">
            {profile.about.map((p) => <p key={p}>{p}</p>)}
            <dl className="stats">
              {profile.facts.map((f) => (<div key={f.label}><dt><CountUp value={f.value} /></dt><dd>{f.label}</dd></div>))}
            </dl>
            <p>Technologies I build with:</p>
          </div>
        </Reveal>
      </div>
      <Reveal kind="up"><div className="marquees"><Marquee items={ROW1} /><Marquee items={ROW2} reverse /></div></Reveal>
    </Section>
  );
}
