import type { Metadata, Viewport } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import { Navbar } from "@/components/Navbar/Navbar";
import { Providers } from "./providers";
import layoutStyles from "./layout.module.css";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kts-transport.example"),
  title: {
    default: "KTS | Transport Services",
    template: "%s | KTS",
  },
  description:
    "Get where you need to be with safe, reliable, and seamless transport tailored to your schedule.",
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

const SITE_URL = "https://kts-transport.example";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "KTS",
      url: SITE_URL,
      description:
        "Transport services with safe, reliable dispatch, live tracking, and clear pricing.",
      logo: `${SITE_URL}/favicon.svg`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "KTS Transport Services",
      url: SITE_URL,
      description:
        "Get where you need to be with safe, reliable, and seamless transport tailored to your schedule.",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <body className={layoutStyles.body}>
        <a className="skipLink" href="#main">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
