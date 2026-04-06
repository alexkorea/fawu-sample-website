import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { HeroSection } from "@/components/home/hero-section"
import { ServicesSection } from "@/components/home/services-section"
import { TrustSection } from "@/components/home/trust-section"
import { WorkflowSection } from "@/components/home/workflow-section"
import { WhyUsSection } from "@/components/home/why-us-section"
import { CtaSection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <TrustSection />
        <WorkflowSection />
        <WhyUsSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
