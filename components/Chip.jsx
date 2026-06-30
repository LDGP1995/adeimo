import { C } from "@/lib/content";

export default function Chip({ label, accent, dark }) {
  return (
    <div
      className="shrink-0 flex items-center gap-3 rounded-full px-6 py-3.5 mx-2"
      style={{ background: dark ? C.navy2 : "#fff", border: `1px solid ${dark ? C.navy3 : "#E3E2F2"}` }}
    >
      <span style={{ width: 11, height: 11, borderRadius: 99, background: accent, display: "inline-block" }} />
      <span className="font-semibold whitespace-nowrap" style={{ color: dark ? C.paper : C.navy, fontFamily: "Archivo, sans-serif" }}>
        {label}
      </span>
    </div>
  );
}
