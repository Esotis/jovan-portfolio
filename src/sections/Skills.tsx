"use client";
import { m } from "framer-motion";
import { FaCode } from "react-icons/fa";
import Reveal from "../components/ui/Reveal";
import SkillOrbit from "../components/ui/SkillOrbit";
import Section from "../components/ui/Section";
import { skills } from "../data/content";
import { hasIcon, TechIcon } from "../utils/techIcons";

export default function Skills() {
  const tech = skills.filter((s) => s.group !== "Core competencies");
  const core = skills.find((s) => s.group === "Core competencies");
  return (
    <Section id="skills" title="Skills" intro="Hover a tile. Grouped by what I use each tool for." kind="flip">
      <SkillOrbit />
      <div className="skill-groups">
        {tech.map((g, gi) => (
          <Reveal key={g.group} kind={gi % 2 ? "right" : "left"} delay={gi * 0.05}>
            <div className="skill-panel">
              <h3>{g.group}</h3>
              <div className="tiles">
                {g.items.map((s, i) => (
                  <m.div key={s} className="tile" whileHover={{ y: -8, rotate: i % 2 ? 3 : -3, scale: 1.06 }} initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05, type: "spring" }}>
                    {hasIcon(s) ? <TechIcon name={s} size={34} /> : <FaCode size={30} />}
                    <span>{s}</span>
                  </m.div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
        {core && (
          <Reveal kind="right" delay={0.25}>
            <div className="skill-panel">
              <h3>Core competencies</h3>
              <ul className="pills">{core.items.map((c, i) => <m.li key={c} className="pill-c" whileHover={{ scale: 1.06 }} style={{ ["--h" as string]: 190 + i * 47 }}>{c}</m.li>)}</ul>
            </div>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
