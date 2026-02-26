"use client"

import Link from "next/link"
import { InteractiveImage } from "@/components/interactive-image"
import { FadeIn } from "@/components/fade-in"

export function CtaSection() {
  return (
    <section className="bg-secondary py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 md:flex-row">
        <FadeIn delay={100} className="flex-1 text-center md:text-left">
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
            Give Your Baby the Best Care
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
            Join thousands of happy families who trust Frankline{"'"}s Baby Jelly
            for everyday skin protection.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex justify-center rounded-lg bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:scale-105"
            >
              Shop Now
            </Link>
            <Link
              href="/contact"
              className="inline-flex justify-center rounded-lg border border-border px-8 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-card"
            >
              Contact Us
            </Link>
          </div>
        </FadeIn>

        <FadeIn direction="right" delay={200} className="flex-1">
          <InteractiveImage
            src="/images/family.jpg"
            alt="Happy family using Frankline's Baby Jelly"
            width={560}
            height={400}
            className="w-full"
          />
        </FadeIn>
      </div>
    </section>
  )
}
