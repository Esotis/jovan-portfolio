import { TechIcon } from "../../utils/techIcons";

// Baris logo teknologi yang bergeser horizontal terus-menerus (dua salinan agar mulus)
export default function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = (k: string) => (
    <ul className="marquee-row" key={k} aria-hidden={k === "b"}>
      {items.map((t) => (<li key={t} title={t}><TechIcon name={t} size={34} /><span>{t}</span></li>))}
    </ul>
  );
  // durasi proporsional dengan jumlah item agar kecepatan geser tetap sama walau daftar bertambah
  return <div className={`marquee${reverse ? " reverse" : ""}`} style={{ animationDuration: `${items.length * 3.1}s` }}>{row("a")}{row("b")}</div>;
}
