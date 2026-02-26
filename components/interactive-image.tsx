"use client"

import Image from "next/image"
import { useState, useRef } from "react"
import { cn } from "@/lib/utils"

interface InteractiveImageProps {
  src: string
  alt: string
  width: number
  height: number
  className?: string
  caption?: string
  priority?: boolean
}

export function InteractiveImage({
  src,
  alt,
  width,
  height,
  className,
  caption,
  priority = false,
}: InteractiveImageProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20
    setMousePosition({ x, y })
  }

  return (
    <div className="group flex flex-col items-center">
      <div
        ref={containerRef}
        className={cn(
          "relative overflow-hidden rounded-2xl transition-all duration-500 ease-out",
          isHovered ? "shadow-2xl shadow-primary/20" : "shadow-lg",
          className
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false)
          setMousePosition({ x: 0, y: 0 })
        }}
        onMouseMove={handleMouseMove}
        style={{
          transform: isHovered
            ? `perspective(1000px) rotateY(${mousePosition.x * 0.5}deg) rotateX(${-mousePosition.y * 0.5}deg) scale(1.02)`
            : "perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)",
          transition: "transform 0.3s ease-out, box-shadow 0.5s ease-out",
        }}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          className={cn(
            "object-cover transition-transform duration-700 ease-out",
            isHovered ? "scale-110" : "scale-100"
          )}
        />
        <div
          className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-500",
            isHovered ? "opacity-100" : "opacity-0"
          )}
          style={{
            background: `radial-gradient(circle at ${50 + mousePosition.x * 2.5}% ${50 + mousePosition.y * 2.5}%, rgba(200,149,108,0.15) 0%, transparent 60%)`,
          }}
        />
      </div>
      {caption && (
        <p className="mt-3 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
          {caption}
        </p>
      )}
    </div>
  )
}
