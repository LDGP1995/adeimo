"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { C, NAV_LINKS, FOOTER_LINKS } from "@/lib/content";
import LogoImg from "./LogoImg";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{ background: "rgba(24,22,75,0.9)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${C.navy3}` }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="shrink-0" aria-label="Inicio">
          <LogoImg variant="light" style={{ height: 26 }} />
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(([href, t]) => (
            <Link
              key={href}
              href={href}
              className="text-sm font-medium adeimo-navlink"
              style={{ color: pathname === href ? C.sky : C.paper }}
            >
              {t}
            </Link>
          ))}
          <Link
            href="/contacto"
            className="text-sm font-semibold rounded-full px-5 py-2 transition-transform hover:scale-105"
            style={{ background: C.orange, color: C.paper }}
          >
            Asóciate
          </Link>
        </nav>

        <button className="md:hidden p-2 rounded-lg" style={{ color: C.paper }} onClick={() => setOpen((v) => !v)} aria-label="Menú">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden px-5 pb-5 pt-2" style={{ background: "rgba(24,22,75,0.98)" }}>
          {FOOTER_LINKS.map(([href, t]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block w-full text-left py-3 text-base font-medium border-b"
              style={{ color: pathname === href ? C.sky : C.paper, borderColor: C.navy3 }}
            >
              {t}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
