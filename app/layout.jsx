import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata = {
  title: {
    default: "ADEIMO — Asociación Dominicana de Empresas de Investigación de Mercado y de Opinión",
    template: "%s",
  },
  description:
    "Agrupamos y representamos a las empresas que se dedican y especializan en la realización de estudios de mercados y de opinión en República Dominicana.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Inter:wght@400;500;600&display=swap"
        />
      </head>
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
