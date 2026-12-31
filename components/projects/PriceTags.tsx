import { Rupee } from "@/components/Rupee";
import type { Fact } from "@/content/projects";
import s from "./pricetags.module.css";

/** The key numbers of a project, as price tags hanging from a string. */
export function PriceTags({ facts }: { facts: Fact[] }) {
  return (
    <ul className={`wrap ${s.tags}`}>
      {facts.map(({ value, text }) => (
        <li key={text}>
          <strong className="display">{value[0] === "₹" ? <Rupee amount={value.slice(1)} /> : value}</strong>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}
