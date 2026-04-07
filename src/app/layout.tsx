import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'Belo Estética Automotiva e Residencial | DF',
  description: 'Lavagem a seco profissional em Brasília. Higienização profunda de sofás, colchões e bancos automotivos.',
  keywords: ["lavagem a seco, higienização de sofás, limpeza automotiva, DF, Brasília, Belo Estética"],
  openGraph: {
    "title": "Belo Estética - Limpeza Profissional",
    "description": "Especialistas em higienização no DF.",
    "siteName": "Belo Estética"
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
