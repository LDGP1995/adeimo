import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { C, PILLARS, ASSETS } from "@/lib/content";
import PageHeader from "@/components/PageHeader";
import SectionLabel from "@/components/SectionLabel";
import CtaBand from "@/components/CtaBand";

export const metadata = {
  title: "Pilares — ADEIMO",
  description: "Visibilidad, captación, alianza y contenido: los cuatro ejes que guían el trabajo de ADEIMO.",
};

const SUPPORTING_ALLIES = [
  ["esomar", "ESOMAR", "World Research", C.sky],
  ["adecc", "ADECC", "Comunicación Comercial", C.orange],
  ["unibe", "UNIBE", "Universidad Iberoamericana", C.lime],
];

export default function Pilares() {
  return (
    <>
      <PageHeader
        label="Nuestros pilares"
        color={C.lime}
        title="Cuatro ejes que guían todo lo que hacemos."
        intro="Visibilidad, captación, alianza y contenido: la estrategia con la que ADEIMO trabaja por el sector."
      />
      <section style={{ background: C.paper }}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-24 grid gap-5">
          {PILLARS.map(([t, d, c, Icon], i) => (
            <div
              key={t}
              className="adeimo-card rounded-3xl p-8 md:p-10 grid md:grid-cols-[auto_1fr] gap-6 md:gap-10 items-center"
              style={{ background: "#fff", border: "1px solid #E3E2F2" }}
            >
              <div className="flex items-center gap-5">
                <span className="text-4xl md:text-5xl font-extrabold" style={{ fontFamily: "Archivo, sans-serif", color: c }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex items-center justify-center rounded-2xl" style={{ width: 64, height: 64, background: c }}>
                  <Icon size={30} color={C.navy} />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-extrabold mb-2" style={{ fontFamily: "Archivo, sans-serif", color: C.navy }}>
                  {t}
                </h3>
                <p style={{ color: "#5A5878", lineHeight: 1.7, maxWidth: 640 }}>{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: C.navy }}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionLabel color={C.orange}>Aliados estratégicos</SectionLabel>
              <h2 className="adeimo-h2 mt-3" style={{ color: C.paper }}>
                Quienes respaldan estos pilares.
              </h2>
            </div>
            <Link href="/alianzas" className="inline-flex items-center gap-2 font-semibold" style={{ color: C.sky }}>
              Ver alianzas <ArrowRight size={18} />
            </Link>
          </div>
          <div className="mt-12 grid sm:grid-cols-3 gap-5">
            {SUPPORTING_ALLIES.map(([logo, name, tag, c]) => (
              <Link key={name} href="/alianzas" className="ally-plate text-left rounded-3xl p-7 block" style={{ ["--accent"]: c }}>
                <div className="flex items-center justify-center rounded-2xl mb-5" style={{ background: C.navy3, height: 120 }}>
                  <img src={ASSETS[logo]} alt={name} style={{ maxHeight: 56, maxWidth: "78%", objectFit: "contain" }} draggable="false" />
                </div>
                <div className="font-extrabold" style={{ fontFamily: "Archivo, sans-serif", color: C.paper }}>
                  {name}
                </div>
                <div className="text-xs uppercase tracking-widest font-semibold mt-1" style={{ color: c }}>
                  {tag}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
