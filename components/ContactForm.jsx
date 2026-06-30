"use client";

import { useState } from "react";
import { C } from "@/lib/content";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <div className="rounded-3xl p-8" style={{ background: C.navy }}>
      <h3 className="text-xl font-bold mb-5" style={{ color: C.paper, fontFamily: "Archivo, sans-serif" }}>
        Escríbenos
      </h3>
      {sent ? (
        <div className="rounded-2xl p-6 text-center" style={{ background: C.navy2, color: C.lime }}>
          ¡Gracias! Te contactaremos pronto.
        </div>
      ) : (
        <div className="grid gap-4">
          {[
            ["Nombre", "text"],
            ["Empresa", "text"],
            ["Correo", "email"],
          ].map(([ph, type]) => (
            <input
              key={ph}
              type={type}
              placeholder={ph}
              className="rounded-xl px-4 py-3 outline-none"
              style={{ background: C.navy2, border: `1px solid ${C.navy3}`, color: C.paper }}
            />
          ))}
          <textarea
            placeholder="Mensaje"
            rows={4}
            className="rounded-xl px-4 py-3 outline-none"
            style={{ background: C.navy2, border: `1px solid ${C.navy3}`, color: C.paper }}
          />
          <button
            onClick={() => setSent(true)}
            className="rounded-full px-7 py-3.5 font-semibold transition-transform hover:scale-105"
            style={{ background: C.orange, color: C.paper }}
          >
            Enviar mensaje
          </button>
        </div>
      )}
    </div>
  );
}
