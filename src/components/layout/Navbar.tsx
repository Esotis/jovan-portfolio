"use client";
import { m } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import type { Theme } from "../../hooks/useTheme";
import { introDelay } from "../../utils/intro";

const NAV = [["about", "About"], ["experience", "Experience"], ["projects", "Projects"], ["skills", "Skills"], ["services", "Services"], ["achievements", "Achievements"], ["contact", "Contact"]] as const;

export default function Navbar({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const detail = usePathname() !== "/";
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const mq = window.matchMedia("(min-width: 861px)"), onMq = () => { if (mq.matches) setOpen(false); };
    window.addEventListener("keydown", onKey); mq.addEventListener("change", onMq);
    return () => { window.removeEventListener("keydown", onKey); mq.removeEventListener("change", onMq); };
  }, [open]); // halaman detail: tidak ada section yang disorot
  useEffect(() => {
    if (detail) { setActive(""); return; }
    // IntersectionObserver pada garis di 40% tinggi layar: tidak membaca layout saat scroll.
    // Section di bawah layar bisa dipasang belakangan (hidrasi terpisah), jadi pengamatan diulang beberapa kali.
    const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) setActive(e.target.id); }, { rootMargin: "-40% 0px -59% 0px" });
    const observeAll = () => document.querySelectorAll<HTMLElement>("main section[id]").forEach((s) => io.observe(s));
    const timers = [0, 300, 900, 2000, 4000].map((ms) => setTimeout(observeAll, ms));
    return () => { timers.forEach(clearTimeout); io.disconnect(); };
  }, [detail]);
  return (
    <m.header className="header" initial={{ y: -80 }} animate={{ y: 0 }} transition={{ delay: introDelay(), type: "spring", stiffness: 90 }}>
      <nav className="container nav" aria-label="Main">
        <Link href="/#top" className="logo shift-text">Jovan Anggata</Link>
        <ul id="nav-menu" className={open ? "open" : ""}>
          {NAV.map(([id, label], i) => (
            <li key={id} style={{ ["--i" as string]: i }}><Link className="nav-link" href={`/#${id}`} aria-current={active === id ? "true" : undefined} onClick={() => setOpen(false)}>{label}</Link></li>
          ))}
        </ul>
        <div className="nav-actions">
          <button className="icon-btn" onClick={onToggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            <m.span key={theme} initial={{ rotate: -90, scale: 0 }} animate={{ rotate: 0, scale: 1 }} style={{ display: "grid" }}>{theme === "dark" ? <FaSun /> : <FaMoon />}</m.span>
          </button>
          <button className="icon-btn menu-btn" aria-expanded={open} aria-controls="nav-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}><span className="burger" aria-hidden><i /><i /><i /></span></button>
        </div>
      </nav>
      <div className={`nav-backdrop${open ? " open" : ""}`} onClick={() => setOpen(false)} aria-hidden />
    </m.header>
  );
}
