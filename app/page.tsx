import { HeroSection } from "@/components/home/hero-section"
import { AboutPreview } from "@/components/home/about-preview"
import { FeaturesSection } from "@/components/home/features-section"
import { TestimonialsPreview } from "@/components/home/testimonials-preview"
import { CtaSection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <FeaturesSection />
      <TestimonialsPreview />
      <CtaSection />
    </>
  )
}
