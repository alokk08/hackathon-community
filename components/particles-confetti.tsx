"use client"

import { useEffect } from "react"
import confetti from "canvas-confetti"

export function ParticlesConfetti() {
  useEffect(() => {
    confetti({
      particleCount: 140,
      spread: 70,
      origin: { y: 0.6 },
      scalar: 0.95,
      disableForReducedMotion: true,
    })
    const t1 = setTimeout(
      () =>
        confetti({
          particleCount: 90,
          startVelocity: 45,
          spread: 60,
          origin: { x: 0.2, y: 0.6 },
          disableForReducedMotion: true,
        }),
      600,
    )
    const t2 = setTimeout(
      () =>
        confetti({
          particleCount: 90,
          startVelocity: 45,
          spread: 60,
          origin: { x: 0.8, y: 0.6 },
          disableForReducedMotion: true,
        }),
      1100,
    )
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])
  return null
}
