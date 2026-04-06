import { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { AboutHero } from "@/components/about/about-hero"
import { PhilosophySection } from "@/components/about/philosophy-section"
import { RepresentativeSection } from "@/components/about/representative-section"
import { ExpertiseSection } from "@/components/about/expertise-section"
import { TimelineSection } from "@/components/about/timeline-section"
import { OfficeSection } from "@/components/about/office-section"

export const metadata: Metadata = {
  title: "사무소 소개 | 정현 법무사 사무소",
  description: "20년 이상의 경력과 전문성을 갖춘 정현 법무사 사무소를 소개합니다. 신뢰와 전문성으로 고객의 권리를 보호합니다.",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <AboutHero />
        <PhilosophySection />
        <RepresentativeSection />
        <ExpertiseSection />
        <TimelineSection />
        <OfficeSection />
      </main>
      <Footer />
    </div>
  )
}
