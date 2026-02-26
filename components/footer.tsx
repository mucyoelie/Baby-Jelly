import Link from "next/link"
import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="font-serif text-xl font-bold text-foreground">
              Frankline{"'"}s
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Pure protection for your baby{"'"}s delicate skin. Trusted by families everywhere.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Navigation</h4>
            <ul className="flex flex-col gap-2">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/products", label: "Products" },
                { href: "/reviews", label: "Reviews" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Support</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/contact" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                  Contact Us
                </Link>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">info@franklines.com</span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">+254 700 000 000</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Stay Connected</h4>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Follow us for tips on baby skincare and exclusive offers.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-2 border-t border-border pt-8 text-center">
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            Made with <Heart className="h-4 w-4 fill-primary text-primary" /> by Frankline{"'"}s
          </p>
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Frankline{"'"}s. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
