import { DOTS } from "@/lib/content";

const DOT_COUNT = 12;
const dots = Array.from({ length: DOT_COUNT }).map((_, i) => ({
  left: `${(i * 41) % 100}%`,
  top: `${(i * 59) % 100}%`,
  size: 8 + ((i * 7) % 24),
  color: DOTS[i % DOTS.length],
  dur: 7 + (i % 6),
  delay: (i % 5) * 0.7,
}));

export default function FloatingDots() {
  return (
    <div className="adeimo-dots" aria-hidden="true">
      {dots.map((d, i) => (
        <span
          key={i}
          className="fdot"
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            background: d.color,
            animationDuration: `${d.dur}s`,
            animationDelay: `${d.delay}s`,
            opacity: 0.5,
          }}
        />
      ))}
    </div>
  );
}
