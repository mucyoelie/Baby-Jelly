"use client"

import { Droplets, ShieldCheck, Heart, Users } from "lucide-react"
import { FadeIn } from "@/components/fade-in"

const features = [
  {
    icon: ShieldCheck,
    title: "Gentle Formula",
    description:
      "Designed specifically for delicate and sensitive skin. Safe and gentle for everyday use.",
  },
  {
    icon: Droplets,
    title: "Deep Moisture Protection",
    description:
      "Locks in moisture to keep skin soft and hydrated all day long.",
  },
  {
    icon: Users,
    title: "Family Safe",
    description:
      "Suitable for babies, children, and adults. The whole family can benefit.",
  },
  {
    icon: Heart,
    title: "Trusted by Parents",
    description:
      "Parents rely on our Baby Jelly for everyday skin protection and care.",
  },
]

export function FeaturesSection() {
  return (
    <section className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn className="text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-wider text-primary">
            Why Frankline{"'"}s
          </span>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
            Why Choose Our Baby Jelly?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Every ingredient is chosen with your baby{"'"}s comfort in mind.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <FadeIn key={feature.title} delay={i * 100}>
              <div className="group flex h-full flex-col rounded-2xl bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-serif text-lg font-bold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
