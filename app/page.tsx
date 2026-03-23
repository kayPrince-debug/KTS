import { TrustedBy } from "@/components/TrustedBy/TrustedBy";
import { Hero } from "@/components/Hero/Hero";
import { Features } from "@/components/Features/Features";
import { HowItWorks } from "@/components/HowItWorks/HowItWorks";
import { Testimonials } from "@/components/Testimonials/Testimonials";
import { Stats } from "@/components/Stats/Stats";
import { Pricing } from "@/components/Pricing/Pricing";
import { FAQ } from "@/components/FAQ/FAQ";
import { FinalCTA } from "@/components/FinalCTA/FinalCTA";
import { Footer } from "@/components/Footer/Footer";
import { ScrollToTop } from "@/components/ScrollToTop/ScrollToTop";
import { SocialFloating } from "@/components/SocialFloating/SocialFloating";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Transport Services",
  description:
    "KTS helps anyone who struggles with transport get safe, reliable rides and freight moves with live tracking and fixed pricing.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "KTS | Transport Services",
    description:
      "Book rides and freight moves with dispatch you can trust, live tracking, and pricing that stays honest.",
    type: "website",
    url: "https://kts-transport.example",
    images: [
      {
        url: "https://picsum.photos/id/376/1200/630",
        width: 1200,
        height: 630,
        alt: "KTS transport preview imagery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KTS | Transport Services",
    description:
      "Safe, reliable transport tailored to your schedule. Book in minutes and track every mile.",
    images: ["https://picsum.photos/id/376/1200/630"],
  },
};

export default function Home() {
  return (
    <>
      <main id="main" className={styles.main}>
        <Hero />
        <TrustedBy />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Stats />
        <Pricing />
        <FAQ />
        <FinalCTA />
        <Footer />
      </main>
      <ScrollToTop />
      <SocialFloating />
    </>
  );
}
