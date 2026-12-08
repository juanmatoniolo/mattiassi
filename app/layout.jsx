import { Anton, Inter } from "next/font/google";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const inter = Inter({ weight: ["500", "700", "800"], subsets: ["latin"], variable: "--font-inter", display: "swap" });

// URL pública para que las vistas previas usen links absolutos.
// En Vercel se toma sola del dominio de producción; NEXT_PUBLIC_SITE_URL permite forzar un dominio propio.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const title = "NOS VEMOS EL 26 · Campo de Mattiassi";
const description =
  "Sábado 26/12 desde las 00:00. DJ Todone y DJ Valee2k, fogón, barra con bebidas y hielo. Preventa $10.000 hasta el domingo 13. Cupos limitados.";

// Las imágenes de vista previa (opengraph-image.jpg / twitter-image.jpg) y los íconos
// (favicon.ico, icon.svg, apple-icon.png) están en /app y Next.js genera sus etiquetas solo.
export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Mattiassi 26.12",
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Campo de Mattiassi",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  formatDetection: { telephone: false },
};

export const viewport = {
  themeColor: "#07080c",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-AR" className={`${anton.variable} ${inter.variable}`}>
      {/* suppressHydrationWarning: algunas extensiones (p. ej. ColorZilla) agregan atributos al <body> */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
