import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Megy AI",
  description: "The physical manifestation of the digital cosmos.",
};

import { ClaimProvider } from "@/contexts/ClaimContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { ClaimModal } from "@/components/modals/ClaimModal";

import { SmoothScroll } from "@/components/layout/SmoothScroll";
import Script from "next/script";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="0l0yaC7eYbfo6lxXY5yHP7NgfIkhj8eNI4ewsXicSo4"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${playfair.variable} ${jakarta.variable} celestial-bg text-slate-300 font-sans selection:bg-primary/30 tracking-tight leading-relaxed overflow-x-hidden`}
      >
        {/* Google Analytics */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-X43WPN1GVN"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-X43WPN1GVN');
          `}
        </Script>
        <SmoothScroll>
          <AuthProvider>
            <ClaimProvider>
              {children}
              <ClaimModal />
            </ClaimProvider>
          </AuthProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
