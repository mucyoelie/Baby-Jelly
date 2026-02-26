"use client"

import { Star, Quote } from "lucide-react"
import { FadeIn } from "@/components/fade-in"

const reviews = [
  {
    rating: 5,
    quote: "Very effective for diaper rash. It works fast and keeps my baby comfortable.",
    author: "Maria T.",
    role: "Mother of 2",
  },
  {
    rating: 5,
    quote: "Keeps my baby's skin soft all day. I love it!",
    author: "Kevin N.",
    role: "First-time Dad",
  },
  {
    rating: 5,
    quote: "Affordable and high quality. I recommend it to every parent.",
    author: "Linda A.",
    role: "Mother of 3",
  },
  {
    rating: 5,
    quote: "My baby had terrible dryness until we started using Frankline's. Now her skin is so smooth!",
    author: "Sarah M.",
    role: "Mother of 1",
  },
  {
    rating: 5,
    quote: "I use it for the whole family. It's gentle enough for my newborn and effective for me too.",
    author: "David K.",
    role: "Father of 2",
  },
  {
    rating: 4,
    quote: "Great product with a pleasant texture. It doesn't feel greasy at all.",
    author: "Grace O.",
    role: "Nanny",
  },
]

export function ReviewsContent() {
  const avgRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)

  return (
    <>
      {/* Page Header */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-wider text-primary">
              Reviews
            </span>
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl text-balance">
              What Parents Are Saying
            </h1>
            <div className="mt-6 flex items-center justify-center gap-2">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-lg font-bold text-foreground">{avgRating}</span>
              <span className="text-sm text-muted-foreground">
                ({reviews.length} reviews)
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review, i) => (
              <FadeIn key={review.author} delay={i * 100}>
                <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex gap-0.5">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-primary text-primary"
                        />
                      ))}
                      {Array.from({ length: 5 - review.rating }).map((_, idx) => (
                        <Star
                          key={`empty-${idx}`}
                          className="h-4 w-4 text-border"
                        />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-primary/30 transition-colors group-hover:text-primary/60" />
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground italic">
                    {`"${review.quote}"`}
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                      {review.author
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {review.author}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {review.role}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
