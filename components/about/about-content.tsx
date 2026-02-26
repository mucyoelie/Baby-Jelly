"use client"

import { Check, Target, Award, Heart } from "lucide-react"
import { InteractiveImage } from "@/components/interactive-image"
import { FadeIn } from "@/components/fade-in"

const promises = [
  { icon: Award, text: "Quality you can trust" },
  { icon: Check, text: "Safe production standards" },
  { icon: Heart, text: "Customer satisfaction" },
  { icon: Target, text: "Affordable care for families" },
]

export function AboutContent() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-wider text-primary">
              About Us
            </span>
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl text-balance">
              Our Story
            </h1>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              We created our Baby Jelly with a simple mission — to provide
              reliable skin protection for babies and families.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 md:flex-row">
          <FadeIn direction="left" className="flex-1">
            <InteractiveImage
              src="/images/about-story.jpg"
              alt="Mother caring for her baby with Frankline's products"
              width={560}
              height={400}
              className="w-full"
            />
          </FadeIn>
          <FadeIn delay={200} className="flex-1">
            <h2 className="font-serif text-3xl font-bold text-foreground text-balance">
              Built on Love & Care
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We understand how sensitive baby skin can be, and we are committed
              to producing safe and effective skincare products. Every batch is
              crafted with the same care you would give your own child.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              At Frankline{"'"}s, we believe that every baby deserves the gentlest
              care. That{"'"}s why we use only the finest ingredients, tested and
              trusted by families worldwide.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="text-center">
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-wider text-primary">
              Our Mission
            </span>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
              High-Quality Skincare for All Ages
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              To offer high-quality skincare products that protect, soothe, and
              maintain healthy skin for all ages.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Our Promise */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              Our Promise
            </h2>
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p, i) => (
              <FadeIn key={p.text} delay={i * 100}>
                <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <p.icon className="h-7 w-7" />
                  </div>
                  <p className="text-sm font-medium text-foreground">{p.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
