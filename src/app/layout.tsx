import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const GA_ID = "G-VSZ69CT4Q0";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Madeira Medical Group",
  description: "Especialistas médicos en Versalles, Puerto Vallarta.",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            if (location.hostname === 'madeiramedicalgroup.com' || location.hostname === 'www.madeiramedicalgroup.com') {
              gtag('config', '${GA_ID}');
              document.addEventListener('click', function (e) {
                var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
                if (!a) return;
                var href = a.getAttribute('href') || '';
                if (href.indexOf('wa.me') !== -1 || href.indexOf('api.whatsapp.com') !== -1) {
                  gtag('event', 'lead_whatsapp', { link_url: href, page_path: location.pathname });
                } else if (href.indexOf('tel:') === 0) {
                  gtag('event', 'lead_call', { link_url: href, page_path: location.pathname });
                }
              }, true);
            }
          `}
        </Script>
      </body>
    </html>
  );
}
