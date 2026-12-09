"use client";
import { m } from "framer-motion";
import { FaCode, FaHeadset, FaRobot, FaUsers } from "react-icons/fa";
import Section from "../components/ui/Section";

const ITEMS = [
  { title: "Full-stack web development", Icon: FaCode, hue: 200 },
  { title: "AI chatbots & automation", Icon: FaRobot, hue: 280 },
  { title: "Contact-center setup", Icon: FaHeadset, hue: 20 },
  { title: "Project coordination & training", Icon: FaUsers, hue: 150 },
];

export default function Services() {
  return (
    <Section id="services" title="Services" kind="up">
      <div className="services">
        {ITEMS.map(({ title, Icon, hue }, i) => (
          <m.div key={title} className="service" style={{ ["--h" as string]: hue }} initial={{ opacity: 0, y: 60, rotate: i % 2 ? 6 : -6 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, type: "spring", stiffness: 80 }} whileHover={{ y: -10, scale: 1.04 }}>
            <m.span className="service-ico" animate={{ y: [0, -8, 0] }} transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}><Icon size={54} /></m.span>
            <h3>{title}</h3>
          </m.div>
        ))}
      </div>
    </Section>
  );
}
