"use client";
import type { ReactNode } from "react";
import { m } from "framer-motion";
import Reveal, { type RevealKind } from "./Reveal";

export default function Section({ id, title, intro, kind = "up", children }: { id: string; title: string; intro?: string; kind?: RevealKind; children: ReactNode }) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-t`}>
      <div className="container">
        <Reveal kind={kind}>
          <h2 id={`${id}-t`} className="shift-text">{title}</h2>
          <svg className="title-wave" viewBox="0 0 120 12" width="120" height="12" aria-hidden>
            <m.path d="M2 6 Q12 -1 22 6 T42 6 T62 6 T82 6 T102 6 T118 6" fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.3 }} />
          </svg>
          {intro && <p className="intro">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
