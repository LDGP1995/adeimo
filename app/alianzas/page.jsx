import { C, ALLIANCES, ASSETS } from "@/lib/content";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";

export const metadata = {
  title: "Alianzas — ADEIMO",
  description: "Acuerdos de ADEIMO con ESOMAR, ADECC y UNIBE que fortalecen al sector de investigación de mercado y de opinión.",
};

export default function Alianzas() {
  return (
    <>
      <PageHeader
        label="Alianzas y contenido"
        color={C.sky}
        title="Creemos en el poder de colaborar y educar."
        intro="Acuerdos que fortalecen al sector, a las empresas asociadas y a la población general."
      />
      <section style={{ background: C.paper }}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-24 grid gap-6">
          {ALLIANCES.map(([logo, name, tag, c, desc]) => (
            <div
              key={name}
              className="adeimo-card rounded-3xl p-6 md:p-8 grid md:grid-cols-[300px_1fr] gap-6 md:gap-10 items-center"
              style={{ background: "#fff", border: "1px solid #E3E2F2" }}
            >
              <div
                className="rounded-2xl flex items-center justify-center p-8"
                style={{ background: C.navy, minHeight: 150, borderTop: `4px solid ${c}` }}
              >
                <img src={ASSETS[logo]} alt={name} style={{ maxHeight: 72, maxWidth: "80%", objectFit: "contain" }} draggable="false" />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <span style={{ width: 12, height: 12, borderRadius: 99, background: c, display: "inline-block" }} />
                  <span className="text-2xl font-extrabold" style={{ fontFamily: "Archivo, sans-serif", color: C.navy }}>
                    {name}
                  </span>
                  <span className="text-xs uppercase tracking-widest font-semibold" style={{ color: c }}>
                    · {tag}
                  </span>
                </div>
                <p className="mt-3" style={{ color: "#4B4A6B", lineHeight: 1.75 }}>
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
