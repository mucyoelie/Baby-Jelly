import type { Metadata } from "next"
import { ReviewsContent } from "@/components/reviews/reviews-content"

export const metadata: Metadata = {
  title: "Reviews | Frankline's",
  description: "See what parents are saying about Frankline's Baby Jelly. Real reviews from real families.",
}

export default function ReviewsPage() {
  return <ReviewsContent />
}
