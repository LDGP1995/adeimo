import { C, BOARD, ASSETS } from "@/lib/content";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";

export const metadata = {
  title: "Junta directiva — ADEIMO",
  description: "Junta directiva 2025–2027 de la Asociación Dominicana de Empresas de Investigación de Mercado y de Opinión.",
};

export default function Junta() {
  return (
    <>
      <PageHeader
        label="Junta directiva 2025 – 2027"
        color={C.pink}
        title="Quienes lideran el gremio."
        intro="La junta directiva que representa a ADEIMO durante el período 2025–2027."
      />
      <section style={{ background: C.paper }}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-24">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {BOARD.map(([name, role, org, key, c]) => (
              <div key={name} className="adeimo-card rounded-2xl p-5 text-center" style={{ background: "#fff", border: "1px solid #E3E2F2" }}>
                <div className="mx-auto rounded-full overflow-hidden mb-4" style={{ width: 96, height: 96, border: `3px solid ${c}` }}>
                  <img src={ASSETS[key]} alt={name} className="w-full h-full" style={{ objectFit: "cover" }} draggable="false" />
                </div>
                <div className="font-bold leading-tight" style={{ color: C.navy, fontFamily: "Archivo, sans-serif" }}>
                  {name}
                </div>
                <div className="text-sm mt-1 font-semibold" style={{ color: C.navy }}>
                  {role}
                </div>
                <div className="inline-block text-xs mt-2 rounded-full px-3 py-1" style={{ background: C.paper, color: "#5A5878" }}>
                  {org}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
