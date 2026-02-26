"use client"

import Link from "next/link"
import { Check } from "lucide-react"
import { InteractiveImage } from "@/components/interactive-image"
import { FadeIn } from "@/components/fade-in"

const benefits = [
  "Gentle & safe for babies",
  "Helps prevent dryness",
  "Protects against diaper rash",
  "Suitable for daily use",
]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-secondary">
      <div className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-10 px-6 py-16 md:flex-row md:py-24 lg:py-32">
        <FadeIn direction="left" className="flex-1">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            Premium Baby Care
          </span>
          <h1 className="font-serif text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl text-balance">
            Pure Protection for Your Baby{"'"}s Delicate Skin
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
            Our premium Baby Jelly is specially formulated to protect, soothe,
            and lock in moisture, keeping your baby{"'"}s skin soft, smooth, and
            healthy every day.
          </p>
          <ul className="mt-6 flex flex-col gap-2.5">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-2.5 text-sm text-foreground">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="h-3 w-3" />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <Link
            href="/products"
            className="mt-8 inline-flex rounded-lg bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/30"
          >
            Shop Now
          </Link>
        </FadeIn>

        <FadeIn direction="right" delay={200} className="flex-1">
          <InteractiveImage
            src="/images/hero-product.jpg"
            alt="Frankline's Premium Baby Jelly product"
            width={600}
            height={600}
            priority
            className="w-full max-w-lg"
          />
        </FadeIn>
      </div>

      {/* Decorative curved divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full text-background">
          <path
            d="M0 60V30C240 5 480 0 720 10C960 20 1200 50 1440 30V60H0Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  )
}
