import type { Metadata } from "next";
import { Geist, Geist_Mono, Jost } from "next/font/google";
import { BrandMark } from "@/components/brand/brand-mark";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Bytle · un reto de código al día",
    template: "%s · Bytle",
  },
  description:
    "Cuatro retos diarios de programación: adivina el lenguaje, completa el script, predice la salida y encuentra el bug.",
  applicationName: "Bytle",
  openGraph: { siteName: "Bytle", locale: "es_PE", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
          {children}
        </main>
        {/* AGPL-3.0 §13: los usuarios del servicio deben poder obtener el código fuente. */}
        <footer className="flex flex-col items-center gap-2 border-t px-4 py-6 text-center text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2 font-heading tracking-[0.2em] text-foreground uppercase">
            <BrandMark className="h-4" />
            Un proyecto de EDUVLT
          </span>
          <span>
            Tu progreso se guarda solo en este navegador. También de EDUVLT:{" "}
            <a
              className="underline underline-offset-4 hover:text-foreground"
              href="https://mallahub.vercel.app"
            >
              MallaHub
            </a>
          </span>
          <span>
            Bytle es software libre (AGPL-3.0) ·{" "}
            <a
              className="underline underline-offset-4 hover:text-foreground"
              href="https://github.com/eduvlt/Bytle"
            >
              Código fuente
            </a>
          </span>
        </footer>
      </body>
    </html>
  );
}
