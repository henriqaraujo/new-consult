import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://consultassessoria.com.br"),
  title: {
    default: "Consult Assessoria | Soluções Contábeis e Empresariais",
    template: "%s | Consult Assessoria",
  },
  description:
    "Consultoria contábil, auditoria, planejamento tributário, recursos humanos, reorganização societária e recuperação de créditos tributários para empresas.",
  openGraph: {
    title: "Consult Assessoria | Soluções Contábeis e Empresariais",
    description:
      "Serviços corporativos de contabilidade, auditoria, planejamento tributário, recursos humanos e gestão societária.",
    url: "https://consultassessoria.com.br",
    siteName: "Consult Assessoria",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/logos/logo_pequeno.png?v=2" type="image/png" sizes="447x447" />
        <link rel="shortcut icon" href="/logos/logo_pequeno.png?v=2" type="image/png" />
        <link rel="apple-touch-icon" href="/logos/logo_pequeno.png?v=2" sizes="447x447" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
