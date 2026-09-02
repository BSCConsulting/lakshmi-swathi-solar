import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Pipeline } from "@/components/Pipeline";
import { TrustSeal } from "@/components/TrustSeal";
import { SubsidyMatrix } from "@/components/SubsidyMatrix";
import { FinancialAndGenerationMetrics } from "@/components/FinancialAndGenerationMetrics";
import { DocumentUpload } from "@/components/DocumentUpload";
import { CommercialSolar } from "@/components/CommercialSolar";
import { DiscomCoverage } from "@/components/DiscomCoverage";
import { PartnerCarousel } from "@/components/PartnerCarousel";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { Footer } from "@/components/Footer";
import { FaqChatbot } from "@/components/FaqChatbot";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content" className="pb-20 md:pb-0">
        <Hero />
        <Pipeline />
        <TrustSeal />
        <SubsidyMatrix />
        <FinancialAndGenerationMetrics />
        <DocumentUpload />
        <CommercialSolar />
        <DiscomCoverage />
        <PartnerCarousel />
      </main>
      <Footer />
      <MobileStickyBar />
      <FaqChatbot />
    </>
  );
}
