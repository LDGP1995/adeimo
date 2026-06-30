import { ASSETS } from "@/lib/content";

export default function PatternBg({ opacity = 0.1, image = "pattern" }) {
  return (
    <div
      className="adeimo-pattern"
      aria-hidden="true"
      style={{ backgroundImage: `url(${ASSETS[image]})`, opacity }}
    />
  );
}
