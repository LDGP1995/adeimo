export default function SectionLabel({ children, color }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase" style={{ color }}>
      <span style={{ width: 22, height: 2, background: color, display: "inline-block" }} />
      {children}
    </span>
  );
}
