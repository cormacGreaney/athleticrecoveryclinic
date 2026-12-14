import type { Metadata } from "next";
import { CorporateEnquiry } from "../../components/corporate/CorporateEnquiry";
import { CorporateErgonomics } from "../../components/corporate/CorporateErgonomics";
import { CorporateFooter } from "../../components/corporate/CorporateFooter";
import { CorporateHero } from "../../components/corporate/CorporateHero";
import { CorporateNav } from "../../components/corporate/CorporateNav";
import { CorporatePricing } from "../../components/corporate/CorporatePricing";
import { CorporateProcess } from "../../components/corporate/CorporateProcess";
import { CorporateServices } from "../../components/corporate/CorporateServices";
import { CorporateStats } from "../../components/corporate/CorporateStats";
import { corporate } from "../../config/corporate";
import { site } from "../../config/site";

const title = `${corporate.title} · ${site.name}`;

export const metadata: Metadata = {
  title: corporate.title,
  description: corporate.description,
  keywords: [
    "corporate wellness Nenagh",
    "corporate wellness Ireland",
    "employee wellness day",
    "workplace musculoskeletal treatment",
    "on-site wellness Tipperary",
    "workplace wellbeing talks",
    "ergonomic workstation assessment Ireland",
    "DSE assessment",
    site.name,
  ],
  openGraph: {
    title,
    description: corporate.description,
    url: corporate.path,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: corporate.description,
    images: ["/og.png"],
  },
};

export default function CorporatePage() {
  return (
    <>
      <CorporateNav />
      <main id="main">
        <CorporateHero />
        <CorporateStats />
        <CorporateServices />
        <CorporateProcess />
        <CorporatePricing />
        <CorporateErgonomics />
        <CorporateEnquiry />
      </main>
      <CorporateFooter />
    </>
  );
}
