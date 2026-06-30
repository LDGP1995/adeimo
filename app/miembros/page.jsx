import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { C, DOTS, MEMBERS } from "@/lib/content";
import PageHeader from "@/components/PageHeader";

export const metadata = {
  title: "Miembros — ADEIMO",
  description: "Las agencias asociadas a ADEIMO que construyen el sector de investigación de mercado y de opinión en República Dominicana.",
};

export default function Miembros() {
  return (
    <>
      <PageHeader
        label="Miembros actuales"
        color={C.orange}
        title="Las agencias que construyen el sector."
        intro="Empresas asociadas que se especializan en estudios de mercado y de opinión en la República Dominicana."
      />
      <section style={{ background: C.paper }}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-24">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {MEMBERS.map((m, i) => (
              <div
                key={m}
                className="adeimo-card rounded-2xl p-6 flex items-center gap-3"
                style={{ background: "#fff", border: "1px solid #E3E2F2", minHeight: 88 }}
              >
                <span
                  style={{ width: 12, height: 12, borderRadius: 99, background: DOTS[i % DOTS.length], display: "inline-block", flexShrink: 0 }}
                />
                <span className="font-bold" style={{ color: C.navy, fontFamily: "Archivo, sans-serif" }}>
                  {m}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-12 rounded-3xl p-8 md:p-10 text-center" style={{ background: C.navy }}>
            <h3 className="text-2xl font-extrabold" style={{ fontFamily: "Archivo, sans-serif", color: C.paper }}>
              ¿Tu agencia investiga el mercado?
            </h3>
            <p className="mt-3 max-w-xl mx-auto" style={{ color: "#C9C7E8" }}>
              Súmate al gremio que representa, profesionaliza y defiende al sector.
            </p>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 mt-7 rounded-full px-7 py-3.5 font-semibold transition-transform hover:scale-105"
              style={{ background: C.orange, color: C.paper }}
            >
              Asóciate <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
