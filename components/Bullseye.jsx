import { C, DOTS } from "@/lib/content";

export default function Bullseye() {
  return (
    <div className="adeimo-bullseye" aria-hidden="true">
      <svg viewBox="0 0 400 400" width="100%" height="100%">
        {[190, 150, 110, 70].map((r, i) => (
          <circle
            key={r}
            cx="200"
            cy="200"
            r={r}
            fill="none"
            stroke={DOTS[i % DOTS.length]}
            strokeWidth="6"
            opacity="0.85"
            className={`ring ring-${i}`}
            style={{ transformOrigin: "200px 200px" }}
          />
        ))}
        <circle cx="200" cy="200" r="34" fill={C.orange} className="core" style={{ transformOrigin: "200px 200px" }} />
      </svg>
    </div>
  );
}
