import { C } from "@/lib/content";
import PageHeader from "@/components/PageHeader";
import SectionLabel from "@/components/SectionLabel";
import CtaBand from "@/components/CtaBand";

export const metadata = {
  title: "Nosotros — ADEIMO",
  description: "Misión, visión y propósito de la Asociación Dominicana de Empresas de Investigación de Mercado y de Opinión.",
};

export default function Nosotros() {
  return (
    <>
      <PageHeader
        label="¿Quiénes somos?"
        color={C.sky}
        title="Una entidad que agrupa y representa a la industria de la investigación."
        intro="Reunimos a las empresas que se dedican y especializan en la realización de estudios de mercados y de opinión en la República Dominicana."
      />
      <section style={{ background: C.paper }}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-24 grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl p-8 md:p-10" style={{ background: C.navy }}>
            <div className="flex items-center gap-3 mb-5">
              <span style={{ width: 14, height: 14, borderRadius: 99, background: C.sky }} />
              <h3 className="text-xl font-extrabold" style={{ fontFamily: "Archivo, sans-serif", color: C.sky }}>
                Misión
              </h3>
            </div>
            <p style={{ color: "#D7D5F0", lineHeight: 1.7 }}>
              Aliar y representar a las empresas de investigación de mercado y de opinión con el propósito de
              normalizar, establecer estándares éticos y de calidad, desarrollar, profesionalizar, defender y
              difundir la actividad de investigación de mercado y de opinión.
            </p>
          </div>
          <div className="rounded-3xl p-8 md:p-10" style={{ background: C.navy2 }}>
            <div className="flex items-center gap-3 mb-5">
              <span style={{ width: 14, height: 14, borderRadius: 99, background: C.lime }} />
              <h3 className="text-xl font-extrabold" style={{ fontFamily: "Archivo, sans-serif", color: C.lime }}>
                Visión
              </h3>
            </div>
            <p style={{ color: "#D7D5F0", lineHeight: 1.7 }}>
              Ser reconocidos a nivel nacional e internacional como la institución que asocia y representa a las
              empresas dedicadas a la investigación de mercados y de opinión de la República Dominicana.
            </p>
          </div>
        </div>
      </section>
      <section style={{ background: "#fff" }}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8 pb-20 md:pb-24">
          <SectionLabel color={C.orange}>Propósito</SectionLabel>
          <h2 className="adeimo-h2 mt-3 max-w-3xl" style={{ color: C.navy }}>
            Normalizar, profesionalizar y defender la actividad.
          </h2>
          <div className="mt-10 grid sm:grid-cols-3 gap-5">
            {[
              ["Estándares éticos", "Operamos bajo el Código de Conducta Internacional ICC/ESOMAR.", C.sky],
              ["Calidad y rigor", "Promovemos buenas prácticas que elevan la confianza en los estudios.", C.lime],
              ["Voz del sector", "Representamos a la industria ante instituciones y la sociedad.", C.orange],
            ].map(([t, d, c]) => (
              <div key={t} className="rounded-2xl p-7" style={{ background: C.paper, border: "1px solid #E3E2F2" }}>
                <span style={{ width: 12, height: 12, borderRadius: 99, background: c, display: "inline-block" }} />
                <h3 className="text-lg font-bold mt-4 mb-1" style={{ color: C.navy }}>
                  {t}
                </h3>
                <p className="text-sm" style={{ color: "#5A5878", lineHeight: 1.6 }}>
                  {d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
