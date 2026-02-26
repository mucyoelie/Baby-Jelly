"use client"

import Link from "next/link"
import { Star } from "lucide-react"
import { FadeIn } from "@/components/fade-in"

const testimonials = [
  {
    quote: "Very effective for diaper rash. It works fast and keeps my baby comfortable.",
    author: "Maria T.",
  },
  {
    quote: "Keeps my baby's skin soft all day. I love it!",
    author: "Kevin N.",
  },
  {
    quote: "Affordable and high quality. I recommend it to every parent.",
    author: "Linda A.",
  },
]

export function TestimonialsPreview() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn className="text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-wider text-primary">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
            What Parents Are Saying
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <FadeIn key={t.author} delay={i * 150}>
              <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10">
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground italic">
                  {`"${t.quote}"`}
                </p>
                <p className="mt-4 text-sm font-semibold text-foreground">
                  {"— "}{t.author}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={400} className="mt-10 text-center">
          <Link
            href="/reviews"
            className="inline-flex rounded-lg border border-primary px-6 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground"
          >
            Read All Reviews
          </Link>
        </FadeIn>
      </div>
    </section>
  )
}
