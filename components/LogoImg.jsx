import { ASSETS } from "@/lib/content";

export default function LogoImg({ variant = "light", className = "", style = {} }) {
  const src = variant === "light" ? ASSETS.logoLightMark : ASSETS.logoDarkMark;
  return <img src={src} alt="ADEIMO" className={className} style={style} draggable="false" />;
}
