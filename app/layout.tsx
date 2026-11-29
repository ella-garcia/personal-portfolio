import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ella Garcia",
  description:
    "Ex-Google. Technical product and deployment lead. Building AI and data products from discovery to live deployment. Currently completing a dual MS CS and MBA at IE University in Madrid.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-TYCQMZNT69"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-TYCQMZNT69');
          `}
        </Script>
      </head>
      <body>
        <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
          <div id="main-content">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
