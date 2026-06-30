import { C } from "@/lib/content";
import PatternBg from "./PatternBg";
import SectionLabel from "./SectionLabel";

export default function PageHeader({ label, title, intro, color }) {
  return (
    <section className="relative overflow-hidden" style={{ background: C.navy }}>
      <PatternBg opacity={0.07} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-32 pb-16 md:pt-40 md:pb-20">
        <SectionLabel color={color}>{label}</SectionLabel>
        <h1
          className="mt-4 text-4xl md:text-6xl font-extrabold max-w-4xl"
          style={{ fontFamily: "Archivo, sans-serif", color: C.paper, letterSpacing: "-0.03em", lineHeight: 1.04 }}
        >
          {title}
        </h1>
        {intro && (
          <p className="mt-6 max-w-2xl text-lg" style={{ color: "#C9C7E8" }}>
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
