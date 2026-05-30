import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Figtree } from "next/font/google";



export const metadata: Metadata = {
  title: 'MG Celulares | Smartphones e Acessórios Premium',
  description: 'Encontre os melhores celulares, smartphones e acessórios eletrônicos na MG Celulares. Produtos originais, garantia de qualidade e atendimento especializado para todas as suas necessidades tecnológicas.',
  keywords: ["celulares, smartphones, acessórios eletrônicos, iPhone, Samsung, capinhas, películas, fones bluetooth, carregadores, smartwatches, assistência técnica, MG Celulares, MG Acessórios Eletrônicos, tecnologia, ofertas"],
  openGraph: {
    "title": "MG Celulares | Smartphones e Acessórios Premium",
    "description": "Encontre os melhores celulares, smartphones e acessórios eletrônicos na MG Celulares. Produtos originais, garantia de qualidade e atendimento especializado para todas as suas necessidades tecnológicas.",
    "url": "https://www.mgcelulares.com.br",
    "siteName": "MG Celulares",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/vivid-abstract-psychedelic-corridor-pattern-background-with-blue-purple-colors_181624-24796.jpg",
        "alt": "Smartphones e Acessórios MG Celulares"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "MG Celulares | Smartphones e Acessórios Premium",
    "description": "Encontre os melhores celulares, smartphones e acessórios eletrônicos na MG Celulares. Produtos originais, garantia de qualidade e atendimento especializado para todas as suas necessidades tecnológicas.",
    "images": [
      "http://img.b2bpic.net/free-photo/vivid-abstract-psychedelic-corridor-pattern-background-with-blue-purple-colors_181624-24796.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const figtree = Figtree({
  variable: "--font-figtree",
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
        <body className={`${figtree.variable} antialiased`}>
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
