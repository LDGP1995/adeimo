import Link from "next/link";
import { Phone, Mail, Instagram, Linkedin, ArrowUpRight } from "lucide-react";
import { C, ASSETS, FOOTER_LINKS } from "@/lib/content";

const SOCIAL = [
  [Instagram, "@ADEIMORD", "https://instagram.com/ADEIMORD", C.orange],
  [Linkedin, "ADEIMO", "https://linkedin.com/company/adeimo", C.sky],
  [Mail, "info@adeimo.org", "mailto:info@adeimo.org", C.lime],
  [Phone, "809-567-7005", "tel:8095677005", C.pink],
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background: C.navy }}>
      <div className="flex" aria-hidden="true">
        {[C.sky, C.lime, C.orange, C.pink].map((c, i) => (
          <span key={i} style={{ flex: 1, height: 5, background: c }} />
        ))}
      </div>
      <div className="adeimo-pattern" aria-hidden="true" style={{ backgroundImage: `url(${ASSETS.pattern2})`, opacity: 0.06 }} />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-16 pb-10">
        <div className="grid gap-12 md:gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.3fr]">
          <div>
            <img src={ASSETS.logoLightFull} alt="ADEIMO" style={{ height: 60 }} draggable="false" />
            <p className="mt-5 text-sm max-w-xs" style={{ color: "#B7B5DA", lineHeight: 1.7 }}>
              La investigación de mercados tiene poder. Normalizamos, profesionalizamos y representamos al sector en la
              República Dominicana.
            </p>
            <Link
              href="/contacto"
              className="footer-cta mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              style={{ background: C.orange, color: C.paper }}
            >
              Asóciate <ArrowUpRight size={16} />
            </Link>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-5" style={{ color: C.sky }}>
              Navegación
            </h4>
            <ul className="grid gap-1">
              {FOOTER_LINKS.map(([href, t]) => (
                <li key={href}>
                  <Link href={href} className="footer-link">
                    <span className="footer-bullet" /> {t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-5" style={{ color: C.sky }}>
              Contacto
            </h4>
            <div className="grid gap-3">
              {SOCIAL.map(([Icon, label, href, c]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="footer-social group" style={{ ["--accent"]: c }}>
                  <span className="footer-ico">
                    <Icon size={18} />
                  </span>
                  <span className="footer-social-label">{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="mt-14 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{ borderTop: `1px solid ${C.navy3}` }}
        >
          <p className="text-xs" style={{ color: "#7C7AA6" }}>
            © {new Date().getFullYear()} ADEIMO · Asociación Dominicana de Empresas de Investigación de Mercado y de Opinión.
          </p>
          <div className="flex items-center gap-2" aria-hidden="true">
            {[C.sky, C.lime, C.orange, C.pink].map((c, i) => (
              <span key={i} className="footer-dot" style={{ background: c, animationDelay: `${i * 0.3}s` }} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
