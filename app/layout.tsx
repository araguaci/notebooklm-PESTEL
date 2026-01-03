import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "🌍 Análise PESTEL: Guia Estratégico e Aplicações no Mercado Moderno",
  description: "Essas fontes exploram o papel transformador da tecnologia e de análises estratégicas no cenário econômico atual, com foco especial no mercado brasileiro e global.",
  manifest: "/manifest.json",
  themeColor: "#FF8000",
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

