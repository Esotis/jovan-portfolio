"use client";
import { useRef, useState, type FormEvent } from "react";
import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import { profile } from "../data/content";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "fail">("idle");
  const send = async (e: FormEvent) => {
    e.preventDefault(); setStatus("sending");
    try {
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.sendForm("service_9gipejk", "template_rut71yn", form.current!, { publicKey: "dYwBogtDgMXjRsOCT" });
      form.current?.reset(); setStatus("ok");
    } catch { setStatus("fail"); }
  };
  const links = [[FaEnvelope, profile.email, `mailto:${profile.email}`], [FaWhatsapp, `${profile.phone} (WhatsApp)`, profile.whatsapp], [FaLinkedin, "LinkedIn", profile.linkedin], [FaGithub, "GitHub", profile.github]] as const;
  return (
    <Section id="contact" title="Contact" intro="Open to junior full-stack, web and cloud roles. Email or WhatsApp is fastest." kind="blur">
      <div className="contact">
        <Reveal kind="left"><ul className="contact-list">{links.map(([Ico, t, h]) => (<li key={t}><Ico /><a href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{t}</a></li>))}</ul></Reveal>
        <Reveal kind="right">
          <form ref={form} onSubmit={send} className="form">
            <label>Name<span className="field"><input name="user_name" required autoComplete="name" /></span></label>
            <label>Email<span className="field"><input name="user_email" type="email" required autoComplete="email" /></span></label>
            <label>Message<span className="field"><textarea name="message" rows={5} required /></span></label>
            <button className="btn" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
            <p role="status" className={`status ${status}`}>{status === "ok" && "Message sent. I will reply by email."}{status === "fail" && `Could not send. Please email ${profile.email} directly.`}</p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
