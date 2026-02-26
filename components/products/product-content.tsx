"use client"

import { useState } from "react"
import Image from "next/image"
import { Check, ShoppingCart, MessageCircle } from "lucide-react"
import { FadeIn } from "@/components/fade-in"
import { cn } from "@/lib/utils"

const productImages = [
  { src: "/images/product-main.jpg", alt: "Baby Jelly front view" },
  { src: "/images/hero-product.jpg", alt: "Baby Jelly styled shot" },
  { src: "/images/products-flat-lay.jpg", alt: "Baby Jelly flat lay" },
]

const benefits = [
  "Prevents diaper rash",
  "Protects against dryness",
  "Soothes sensitive skin",
  "Smooth, easy-to-apply texture",
]

const steps = [
  { step: "1", text: "Apply a small amount to clean, dry skin." },
  { step: "2", text: "Gently spread over the desired area." },
  { step: "3", text: "Suitable for daily use on babies and adults." },
]

export function ProductContent() {
  const [selectedImage, setSelectedImage] = useState(0)
  const [isImageHovered, setIsImageHovered] = useState(false)

  return (
    <>
      {/* Page Header */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-wider text-primary">
              Our Products
            </span>
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl">
              Premium Baby Jelly
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* Product Detail */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 lg:flex-row">
          {/* Image Gallery */}
          <FadeIn direction="left" className="flex-1">
            <div
              className="relative overflow-hidden rounded-2xl bg-secondary"
              onMouseEnter={() => setIsImageHovered(true)}
              onMouseLeave={() => setIsImageHovered(false)}
            >
              <Image
                src={productImages[selectedImage].src}
                alt={productImages[selectedImage].alt}
                width={600}
                height={600}
                className={cn(
                  "h-[400px] w-full object-cover transition-transform duration-700 md:h-[500px]",
                  isImageHovered ? "scale-110" : "scale-100"
                )}
              />
              <div
                className={cn(
                  "absolute inset-0 bg-primary/5 transition-opacity duration-500",
                  isImageHovered ? "opacity-100" : "opacity-0"
                )}
              />
            </div>
            <div className="mt-4 flex gap-3">
              {productImages.map((img, i) => (
                <button
                  key={img.src}
                  onClick={() => setSelectedImage(i)}
                  className={cn(
                    "overflow-hidden rounded-xl border-2 transition-all duration-300",
                    selectedImage === i
                      ? "border-primary shadow-lg shadow-primary/20"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={100}
                    height={100}
                    className="h-20 w-20 object-cover"
                  />
                </button>
              ))}
            </div>
          </FadeIn>

          {/* Product Info */}
          <FadeIn delay={200} className="flex-1">
            <span className="mb-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              Best Seller
            </span>
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Frankline{"'"}s Baby Jelly
            </h2>
            <p className="mt-2 font-serif text-3xl font-bold text-primary">
              $12.99
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Our Baby Jelly is formulated to create a protective barrier that
              locks in moisture and shields delicate skin from dryness and
              irritation.
            </p>

            <div className="mt-6">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
                Key Benefits
              </h3>
              <ul className="flex flex-col gap-2.5">
                {benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <Check className="h-3 w-3" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:scale-105">
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </button>
              <a
                href="https://wa.me/254700000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-8 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                <MessageCircle className="h-4 w-4" />
                Order via WhatsApp
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* How to Use */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              How to Use
            </h2>
          </FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <FadeIn key={s.step} delay={i * 150}>
                <div className="flex flex-col items-center rounded-2xl bg-card p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                    {s.step}
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {s.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
