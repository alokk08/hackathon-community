"use client"

import { useEffect, useRef } from "react"

export function CodeRainBackground({
  opacity = 0.15,
  className = "",
}: {
  opacity?: number
  className?: string
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    const reduced = mq?.matches
    const chars = "01<>[]{}:=+-*/#$_&^%|"
    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)
    const fontSize = 16
    let columns = Math.floor(w / fontSize)
    let drops = Array(columns).fill(1)
    let raf = 0

    const onResize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
      columns = Math.floor(w / fontSize)
      drops = Array(columns).fill(1)
    }
    window.addEventListener("resize", onResize)

    const draw = () => {
      if (!ctx) return
      ctx.fillStyle = `rgba(0,0,0,${opacity})`
      ctx.fillRect(0, 0, w, h)

      ctx.fillStyle = "rgba(34,197,94,0.8)" // emerald-400
      ctx.font = fontSize + "px monospace"

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)]
        const x = i * fontSize
        const y = drops[i] * fontSize
        ctx.fillText(char, x, y)
        if (y > h && Math.random() > 0.975) drops[i] = 0
        drops[i]++
      }
      raf = requestAnimationFrame(draw)
    }

    if (!reduced) {
      draw()
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", onResize)
    }
  }, [opacity])

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 z-0 opacity-60 mix-blend-screen ${className}`}
      aria-hidden="true"
    />
  )
}
