import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

const raleway = Raleway({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gov-al.vercel.app"),
  title: {
    default: "gov.al — Portal do Governo da República de Altávia",
    template: "%s | gov.al",
  },
  description:
    "Portal oficial do Governo da República de Altávia: notícias, Diário Oficial, serviços ao cidadão e informações institucionais.",
  keywords: [
    "República de Altávia",
    "gov.al",
    "governo",
    "portal oficial",
    "Diário Oficial",
    "serviços públicos",
  ],
  authors: [{ name: "Governo da República de Altávia" }],
  openGraph: {
    title: "gov.al — Portal do Governo da República de Altávia",
    description:
      "Portal oficial do Governo da República de Altávia: notícias, Diário Oficial, serviços ao cidadão e informações institucionais.",
    siteName: "gov.al",
    type: "website",
    locale: "pt_BR",
    images: ["/images/bandeira.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${raleway.variable} antialiased bg-background text-foreground flex min-h-screen flex-col`}
      >
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-gov-blue focus:px-4 focus:py-2 focus:text-white"
        >
          Ir para o conteúdo
        </a>
        <SiteHeader />
        <main id="conteudo" className="flex-1 w-full">
          {children}
        </main>
        <SiteFooter />
        <Toaster />
      </body>
    </html>
  );
}
