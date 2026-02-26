import type { Metadata } from "next"
import { AboutContent } from "@/components/about/about-content"

export const metadata: Metadata = {
  title: "About Us | Frankline's",
  description: "Learn about Frankline's mission to provide reliable skin protection for babies and families.",
}

export default function AboutPage() {
  return <AboutContent />
}
