import Image from "next/image";
// Logo tempat Experience: tampil sebagai kotak kecil tetap (CSS: ukuran tetap + object-fit: contain),
// sehingga gambar sebesar apa pun terlihat kecil dan rapi. Tanpa file logo, dipakai huruf inisial.
const SKIP = new Set(["of", "the", "and", "powered", "by", "pt", "for", "team"]);

function initials(name: string) {
  const words = name.replace(/\(.*?\)/g, "").split(/\s+/).filter((w) => /^[A-Za-z]/.test(w) && !SKIP.has(w.toLowerCase()));
  return (words[0]?.[0] ?? "?") + (words[1]?.[0] ?? "");
}
const hue = (name: string) => [...name].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;

export default function OrgLogo({ name, src }: { name: string; src?: string }) {
  return src ? (
    <span className="org-logo"><Image src={src} alt={`${name} logo`} width={72} height={72} sizes="72px" /></span>
  ) : (
    <span className="org-logo initials" style={{ ["--h" as string]: hue(name) }} aria-hidden>{initials(name).toUpperCase()}</span>
  );
}
