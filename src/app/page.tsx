import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { HeroSection } from "@/components/home/hero-section";
import { HowItWorksSection } from "@/components/home/how-it-works";
import { VerifiedSection } from "@/components/home/verified-section";
import { ZeroBrokerageSection } from "@/components/home/zero-brokerage-section";
import { CribLivCareSection } from "@/components/home/cribliv-care-section";
import { FeaturedPropertiesSection } from "@/components/home/featured-properties";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturedPropertiesSection />
      <HowItWorksSection />
      <VerifiedSection />
      <ZeroBrokerageSection />
      <CribLivCareSection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
