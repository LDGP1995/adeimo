import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { C, ASSETS } from "@/lib/content";
import SectionLabel from "./SectionLabel";

const ALLIES = [
  ["esomar", C.sky],
  ["adecc", C.orange],
  ["unibe", C.lime],
];

export default function AlliesStrip() {
  return (
    <section style={{ background: C.paper }}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionLabel color={C.sky}>Aliados estratégicos</SectionLabel>
            <h2 className="adeimo-h2 mt-3" style={{ color: C.navy }}>
              Colaboramos para fortalecer el sector.
            </h2>
          </div>
          <Link href="/alianzas" className="inline-flex items-center gap-2 font-semibold" style={{ color: C.navy }}>
            Ver alianzas <ArrowRight size={18} />
          </Link>
        </div>
        <div className="mt-12 grid sm:grid-cols-3 gap-5">
          {ALLIES.map(([logo, c]) => (
            <Link
              key={logo}
              href="/alianzas"
              className="adeimo-card rounded-2xl flex items-center justify-center p-10"
              style={{ background: C.navy, minHeight: 150, borderBottom: `4px solid ${c}` }}
            >
              <img src={ASSETS[logo]} alt={logo} style={{ maxHeight: 64, maxWidth: "75%", objectFit: "contain" }} draggable="false" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
