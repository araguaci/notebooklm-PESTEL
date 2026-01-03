import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = "https://pestel-chi.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "🌍 Análise PESTEL: Guia Estratégico e Aplicações no Mercado Moderno",
  description: "Essas fontes exploram o papel transformador da tecnologia e de análises estratégicas no cenário econômico atual, com foco especial no mercado brasileiro e global.",
  manifest: "/manifest.json",
  themeColor: "#FF8000",
  keywords: ["PESTEL", "Análise Estratégica", "Mercado Brasileiro", "Setor Bancário", "Energia Solar", "Estratégia", "NotebookLM"],
  authors: [{ name: "Araguaci", url: "https://github.com/araguaci" }],
  creator: "Araguaci",
  publisher: "Artes do Sul",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Análise PESTEL",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Análise PESTEL",
    title: "🌍 Análise PESTEL: Guia Estratégico e Aplicações no Mercado Moderno",
    description: "Essas fontes exploram o papel transformador da tecnologia e de análises estratégicas no cenário econômico atual, com foco especial no mercado brasileiro e global.",
    images: [
      {
        url: `${siteUrl}/icon-512x512.png`,
        width: 512,
        height: 512,
        alt: "Análise PESTEL - Guia Estratégico",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "🌍 Análise PESTEL: Guia Estratégico e Aplicações no Mercado Moderno",
    description: "Essas fontes exploram o papel transformador da tecnologia e de análises estratégicas no cenário econômico atual, com foco especial no mercado brasileiro e global.",
    images: [`${siteUrl}/icon-512x512.png`],
    creator: "@artesdosul",
    site: "@artesdosul",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <Script
          id="sw-register"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .then(function(registration) {
                      console.log('Service Worker registrado com sucesso:', registration);
                    })
                    .catch(function(error) {
                      console.log('Erro ao registrar Service Worker:', error);
                    });
                });
              }
            `,
          }}
        />
        {children}
      </body>
    </html>
  );
}

