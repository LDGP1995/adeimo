import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { C, PILLARS } from "@/lib/content";
import PatternBg from "@/components/PatternBg";
import FloatingDots from "@/components/FloatingDots";
import Bullseye from "@/components/Bullseye";
import SectionLabel from "@/components/SectionLabel";
import MembersStrip from "@/components/MembersStrip";
import AlliesStrip from "@/components/AlliesStrip";
import CtaBand from "@/components/CtaBand";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden" style={{ background: C.navy }}>
        <PatternBg opacity={0.08} />
        <FloatingDots />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-28 pb-20 md:pt-36 md:pb-28 grid md:grid-cols-2 gap-10 items-center">
          <div className="adeimo-rise">
            <span
              className="inline-block text-xs font-semibold tracking-widest uppercase rounded-full px-4 py-1.5 mb-6"
              style={{ background: C.navy2, color: C.sky, border: `1px solid ${C.navy3}` }}
            >
              República Dominicana
            </span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.02]"
              style={{ fontFamily: "Archivo, sans-serif", color: C.paper, letterSpacing: "-0.03em" }}
            >
              La investigación de <span style={{ color: C.sky }}>mercado</span> y de{" "}
              <span style={{ color: C.lime }}>opinión</span>, con un mismo objetivo.
            </h1>
            <p className="mt-6 text-base sm:text-lg max-w-xl" style={{ color: "#C9C7E8" }}>
              Agrupamos y representamos a las empresas que se dedican y especializan en la realización de estudios de
              mercados y de opinión en el país.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contacto"
                className="rounded-full px-7 py-3.5 font-semibold transition-transform hover:scale-105"
                style={{ background: C.orange, color: C.paper }}
              >
                Quiero asociarme
              </Link>
              <Link
                href="/nosotros"
                className="rounded-full px-7 py-3.5 font-semibold adeimo-ghost"
                style={{ color: C.paper, border: `1.5px solid ${C.navy3}` }}
              >
                Conócenos
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md aspect-square">
            <Bullseye />
          </div>
        </div>

        <div className="relative" style={{ borderTop: `1px solid ${C.navy3}` }}>
          <div className="mx-auto max-w-7xl px-5 sm:px-8 py-7 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              ["16+", "Agencias asociadas", C.sky],
              ["3", "Alianzas estratégicas", C.lime],
              ["2025–27", "Junta directiva", C.orange],
              ["ICC/ESOMAR", "Código de conducta", C.pink],
            ].map(([n, l, c]) => (
              <div key={l}>
                <div className="text-2xl md:text-3xl font-extrabold" style={{ fontFamily: "Archivo, sans-serif", color: c }}>
                  {n}
                </div>
                <div className="text-sm mt-1" style={{ color: "#B7B5DA" }}>
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: C.paper }}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionLabel color={C.orange}>Nuestros pilares</SectionLabel>
              <h2 className="adeimo-h2 mt-3" style={{ color: C.navy }}>
                Cuatro ejes nos mueven.
              </h2>
            </div>
            <Link href="/pilares" className="inline-flex items-center gap-2 font-semibold" style={{ color: C.navy }}>
              Ver los pilares <ArrowRight size={18} />
            </Link>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PILLARS.map(([t, d, c, Icon]) => (
              <Link
                key={t}
                href="/pilares"
                className="adeimo-card text-left rounded-2xl p-7 block"
                style={{ background: "#fff", border: "1px solid #E3E2F2" }}
              >
                <div className="flex items-center justify-center rounded-full mb-5" style={{ width: 46, height: 46, background: c }}>
                  <Icon size={22} color={C.navy} />
                </div>
                <h3 className="text-lg font-bold mb-1" style={{ color: C.navy }}>
                  {t}
                </h3>
                <p className="text-sm" style={{ color: "#5A5878", lineHeight: 1.6 }}>
                  {d}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <MembersStrip />
      <AlliesStrip />
      <CtaBand />
    </>
  );
}
