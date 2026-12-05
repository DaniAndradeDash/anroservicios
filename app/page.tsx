import type { Metadata } from "next";
import { AutoCare } from "@/components/AutoCare";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { QuoteSection } from "@/components/QuoteSection";
import { Rental } from "@/components/Rental";
import { Repair } from "@/components/Repair";
import { Services } from "@/components/Services";
import { Ticker } from "@/components/Ticker";
import { UsedEquipment } from "@/components/UsedEquipment";
import { Workshop } from "@/components/Workshop";
import { buildStructuredData } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Renta, venta y reparación de equipo ligero | Monterrey",
  description:
    "Renta y venta de allanadoras, reglas láser, rompedoras, generadores y vibradores en Monterrey. Reparación especializada, mecánica rápida para tu auto y envíos a todo México.",
};

export default function HomePage() {
  const jsonLd = JSON.stringify(buildStructuredData()).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <main id="contenido">
        <Hero />
        <Ticker />
        <Services />
        <Rental />
        <UsedEquipment />
        <Repair />
        <AutoCare />
        <Workshop />
        <Faq />
        <QuoteSection />
      </main>
    </>
  );
}
