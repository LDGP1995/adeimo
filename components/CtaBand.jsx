import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { C } from "@/lib/content";
import FloatingDots from "./FloatingDots";

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden" style={{ background: C.navy }}>
      <FloatingDots />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-24">
        <div className="rounded-3xl p-8 md:p-14 text-center" style={{ background: C.navy2, border: `1px solid ${C.navy3}` }}>
          <h2
            className="text-3xl md:text-5xl font-extrabold"
            style={{ fontFamily: "Archivo, sans-serif", color: C.paper, letterSpacing: "-0.02em" }}
          >
            ¿Tu agencia investiga el mercado?
          </h2>
          <p className="mt-4 max-w-xl mx-auto" style={{ color: "#C9C7E8" }}>
            Súmate a la asociación que normaliza, profesionaliza y representa al sector en República Dominicana.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 mt-8 rounded-full px-8 py-4 font-semibold transition-transform hover:scale-105"
            style={{ background: C.orange, color: C.paper }}
          >
            Escríbenos <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
