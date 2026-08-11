import type { Metadata } from "next";
import { AboutIntro } from "@/app/components/AboutIntro";
import { FinalCta } from "@/app/components/FinalCta";
import { HeroSection } from "@/app/components/HeroSection";
import { ScrollAnimations } from "@/app/components/ScrollAnimations";
import { ServicesShowcase } from "@/app/components/ServicesShowcase";
import { SiteFooter } from "@/app/components/SiteFooter";
import { SiteHeader } from "@/app/components/SiteHeader";
import { ValuesSection } from "@/app/components/ValuesSection";

export const metadata: Metadata = {
  title: "Consult Assessoria | Soluções Contábeis e Empresariais",
  description:
    "Consultoria contábil, auditoria, planejamento tributário, recursos humanos, reorganização societária e recuperação de créditos tributários para empresas.",
};

/**
 * Compõe a home institucional com narrativa editorial e seções animadas.
 */
export default function Home() {
  return (
    <>
      <ScrollAnimations />
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutIntro />
        <ValuesSection />
        <ServicesShowcase />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
