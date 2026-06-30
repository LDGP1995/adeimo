import { Phone, Mail, Instagram, Linkedin } from "lucide-react";
import { C } from "@/lib/content";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contacto — ADEIMO",
  description: "Contacta a la Asociación Dominicana de Empresas de Investigación de Mercado y de Opinión.",
};

const CONTACTS = [
  [Phone, "Teléfono", "809-567-7005", "tel:8095677005"],
  [Mail, "Correo", "info@adeimo.org", "mailto:info@adeimo.org"],
  [Instagram, "Instagram", "@ADEIMORD", "https://instagram.com/ADEIMORD"],
  [Linkedin, "LinkedIn", "ADEIMO", "https://linkedin.com/company/adeimo"],
];

export default function Contacto() {
  return (
    <>
      <PageHeader label="Contacto" color={C.orange} title="Hablemos sobre tu agencia." />
      <section style={{ background: C.paper }}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-24 grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-xl font-bold mb-6" style={{ color: C.navy, fontFamily: "Archivo, sans-serif" }}>
              Canales
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {CONTACTS.map(([Icon, label, value, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="adeimo-card flex items-center gap-4 rounded-2xl p-5"
                  style={{ background: "#fff", border: "1px solid #E3E2F2" }}
                >
                  <span className="flex items-center justify-center rounded-xl" style={{ width: 44, height: 44, background: C.navy }}>
                    <Icon size={20} color={C.sky} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wide" style={{ color: "#8C8AA6" }}>
                      {label}
                    </span>
                    <span className="block font-semibold" style={{ color: C.navy }}>
                      {value}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
