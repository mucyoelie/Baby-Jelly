"use client"

import Link from "next/link"
import { InteractiveImage } from "@/components/interactive-image"
import { FadeIn } from "@/components/fade-in"

export function AboutPreview() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 md:flex-row">
        <FadeIn className="flex-1">
          <InteractiveImage
            src="/images/baby-skin.jpg"
            alt="Soft and protected baby skin"
            width={560}
            height={400}
            className="w-full"
            caption="Gentle care for delicate skin"
          />
        </FadeIn>
        <FadeIn delay={200} className="flex-1">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-wider text-primary">
            About the Product
          </span>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
            A Protective Barrier Your Baby Deserves
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Our Baby Jelly creates a protective moisture barrier on the skin to
            prevent dryness and irritation. It is ideal for babies{"'"} sensitive
            skin and can also be used by adults for dry areas.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-3">
            {[
              "Preventing diaper rash",
              "Protecting against dry skin",
              "Soothing minor irritation",
              "Daily skin protection",
            ].map((item) => (
              <li
                key={item}
                className="rounded-lg bg-secondary px-3 py-2 text-sm text-secondary-foreground"
              >
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="mt-8 inline-flex text-sm font-semibold text-primary underline underline-offset-4 transition-colors hover:text-accent"
          >
            Learn More About Us
          </Link>
        </FadeIn>
      </div>
    </section>
  )
}
