"use client";
import type { CSSProperties } from "react";
import { TechIcon } from "../../utils/techIcons";

const RINGS = [
  { r: 82, d: 22, items: ["React", "TypeScript", "Node.js"] },
  { r: 138, d: 34, items: ["Next.js", "Tailwind CSS", "MongoDB", "Express", "Firebase", "Framer Motion"] },
  { r: 194, d: 48, items: ["n8n", "Google Gemini", "Python", "Supabase", "Git", "Vercel", "Figma", "Three.js", "GSAP"] },
];

// Logo teknologi mengorbit di sekeliling pusat; setiap cincin berputar dengan kecepatan berbeda
export default function SkillOrbit() {
  return (
    <div className="orbit-wrap" aria-hidden>
      <div className="orbit">
        <div className="orbit-core shift-pill">Jovan</div>
        {RINGS.map((ring) => (
          <div key={ring.r} className="orbit-ring" style={{ "--r": `${ring.r}px`, "--d": `${ring.d}s` } as CSSProperties}>
            {ring.items.map((n, i) => (
              <span key={n} className="orb" style={{ "--a": `${(i * 360) / ring.items.length}deg` } as CSSProperties}>
                <span className="orb-fix"><span className="orb-in" title={n}><TechIcon name={n} size={22} /></span></span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
