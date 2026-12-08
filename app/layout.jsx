import { Anton, Inter } from "next/font/google";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const inter = Inter({ weight: ["500", "700", "800"], subsets: ["latin"], variable: "--font-inter", display: "swap" });

const description =
  "Sábado 26/12 desde las 00:00 en el Campo de Mattiassi. DJ Todone y DJ Valee2k, fogón, barra con bebidas y hielo. Preventa $10.000 hasta el domingo 13. Cupos limitados.";

export const metadata = {
  title: "Mattiassi 26.12 · Nos vemos el 26",
  description,
  openGraph: {
    title: "NOS VEMOS EL 26 · Campo de Mattiassi",
    description,
    images: [{ url: "/luna.jpg", alt: "Fogón de noche bajo la luna" }],
    locale: "es_AR",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = {
  themeColor: "#07080c",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-AR" className={`${anton.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
