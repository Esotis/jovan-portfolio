import { TechIcon } from "../../utils/techIcons";

export default function TechTags({ items, big = false }: { items: string[]; big?: boolean }) {
  return (
    <ul className={`tags${big ? " big" : ""}`}>
      {items.map((t) => (<li key={t}><TechIcon name={t} /> {t}</li>))}
    </ul>
  );
}
