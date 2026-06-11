import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Coopstar Express — Serviços de Moto Frete em São Paulo",
  description:
    "Há mais de 9 anos oferecendo serviços de moto frete, delivery e entregas rápidas em São Paulo e Grande São Paulo. 24 horas, agendamento com hora marcada.",
  keywords: [
    "moto frete",
    "entrega rápida",
    "delivery",
    "São Paulo",
    "Coopstar Express",
    "Moema",
  ],
  openGraph: {
    title: "Coopstar Express — Moto Frete",
    description:
      "Entregas rápidas e seguras em São Paulo e Grande São Paulo. 24 horas.",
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
    <html lang="pt-BR" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
