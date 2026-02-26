import type { Metadata } from "next"
import { ProductContent } from "@/components/products/product-content"

export const metadata: Metadata = {
  title: "Products | Frankline's",
  description: "Explore Frankline's premium Baby Jelly - formulated to protect, soothe, and lock in moisture.",
}

export default function ProductsPage() {
  return <ProductContent />
}
