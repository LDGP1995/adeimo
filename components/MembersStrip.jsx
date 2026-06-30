import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { C, DOTS, MEMBERS } from "@/lib/content";
import SectionLabel from "./SectionLabel";
import Chip from "./Chip";

export default function MembersStrip({ showLink = true }) {
  const row1 = [...MEMBERS, ...MEMBERS];
  const row2 = [...MEMBERS.slice().reverse(), ...MEMBERS.slice().reverse()];
  return (
    <section style={{ background: C.navy }}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-20 md:pt-24 pb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <SectionLabel color={C.lime}>Miembros actuales</SectionLabel>
          <h2 className="adeimo-h2 mt-3" style={{ color: C.paper }}>
            Las agencias del sector.
          </h2>
        </div>
        {showLink && (
          <Link href="/miembros" className="inline-flex items-center gap-2 font-semibold" style={{ color: C.sky }}>
            Ver miembros <ArrowRight size={18} />
          </Link>
        )}
      </div>
      <div className="adeimo-marquee-mask py-6">
        <div className="adeimo-track" style={{ animationDuration: "40s" }}>
          {row1.map((m, i) => (
            <Chip key={`a${i}`} label={m} accent={DOTS[i % DOTS.length]} dark />
          ))}
        </div>
        <div className="adeimo-track adeimo-track-rev mt-4" style={{ animationDuration: "48s" }}>
          {row2.map((m, i) => (
            <Chip key={`b${i}`} label={m} accent={DOTS[(i + 2) % DOTS.length]} dark />
          ))}
        </div>
      </div>
      <div className="h-16" />
    </section>
  );
}
