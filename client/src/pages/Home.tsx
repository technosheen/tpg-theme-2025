import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProofBar from "@/components/ProofBar";
import SDRIcebergSection from "@/components/SDRIcebergSection";
import ImpactMetrics from "@/components/ImpactMetrics";
import ProblemSection from "@/components/ProblemSection";
import SolutionsSection from "@/components/SolutionsSection";
import ResultsSection from "@/components/ResultsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTAFooter from "@/components/CTAFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ProofBar />
        <SDRIcebergSection />
        <ImpactMetrics />
        <ProblemSection />
        <SolutionsSection />
        <ResultsSection />
        <TestimonialsSection />
        <CTAFooter />
      </main>
    </div>
  );
}